#!/usr/bin/env node
/**
 * Generate `registry/index.json` from plugin manifests and published GitHub
 * Releases.
 *
 * Local use:
 *   node scripts/generate-registry.mjs --validate-only
 *   node scripts/generate-registry.mjs
 *   node scripts/generate-registry.mjs --check
 *
 * CI use (after the release asset exists):
 *   node scripts/generate-registry.mjs \
 *     --repository owner/repo \
 *     --previous registry/index.json \
 *     --verify-asset <plugin-dir>=<local-zip>
 *
 * The script never invents release data: if the GitHub Release for a
 * manifest version is missing, the plugin is either kept at its previously
 * published version or the generation fails.
 */

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

import {
  DEFAULT_REGISTRY_PATH,
  RegistryError,
  buildRegistry,
  createGitHubReleaseProvider,
  discoverPlugins,
  parseRepository,
  renderRegistryIndex,
  resolveGeneratedAt,
} from './registry-lib.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(HERE, '..')
const DEFAULT_INDEX_PATH = path.join(PROJECT_ROOT, DEFAULT_REGISTRY_PATH)

const VALUE_OPTIONS = new Set([
  '--repository',
  '--token',
  '--previous',
  '--output',
  '--generated-at',
  '--verify-asset',
])

function printUsage() {
  process.stdout.write(
    [
      'Usage: node scripts/generate-registry.mjs [options]',
      '',
      'Options:',
      '  --validate-only          Validate plugin manifests and exit (no network).',
      '  --check                  Fail if registry/index.json is not reproducible.',
      '  --repository <slug|url>  GitHub repository (default: GITHUB_REPOSITORY or git origin).',
      '  --token <token>          GitHub token (default: GITHUB_TOKEN).',
      '  --previous <path>        Previously published index (default: registry/index.json).',
      '  --output <path>          Output file (default: registry/index.json).',
      '  --generated-at <iso>     Fixed generation timestamp (for reproducible output).',
      '  --verify-asset <plugin>=<zip>',
      '                           Require the release digest/size to match this local ZIP.',
      '  --help                   Show this help.',
      '',
    ].join('\n'),
  )
}

function parseArgs(argv) {
  const options = {
    repository: null,
    token: null,
    previous: null,
    previousExplicit: false,
    output: null,
    generatedAt: null,
    verifyAssets: [],
    check: false,
    validateOnly: false,
    help: false,
  }

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index]

    if (argument === '--help' || argument === '-h') {
      options.help = true
      continue
    }
    if (argument === '--check') {
      options.check = true
      continue
    }
    if (argument === '--validate-only') {
      options.validateOnly = true
      continue
    }
    if (!argument.startsWith('--')) {
      throw new RegistryError(`unexpected argument: ${argument}`)
    }

    const equalsAt = argument.indexOf('=')
    const name = equalsAt === -1 ? argument : argument.slice(0, equalsAt)
    if (!VALUE_OPTIONS.has(name)) {
      throw new RegistryError(`unknown option: ${name}`)
    }

    let value = equalsAt === -1 ? undefined : argument.slice(equalsAt + 1)
    if (value === undefined) {
      value = argv[index + 1]
      index += 1
      if (value === undefined || value.startsWith('--')) {
        throw new RegistryError(`${name} requires a value`)
      }
    }

    switch (name) {
      case '--repository':
        options.repository = value
        break
      case '--token':
        options.token = value
        break
      case '--previous':
        options.previous = value
        options.previousExplicit = true
        break
      case '--output':
        options.output = value
        break
      case '--generated-at':
        options.generatedAt = value
        break
      case '--verify-asset':
        options.verifyAssets.push(value)
        break
      default:
        throw new RegistryError(`unknown option: ${name}`)
    }
  }

  return options
}

function gitOriginRepository(rootDir) {
  try {
    const value = execFileSync('git', ['config', '--get', 'remote.origin.url'], {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return value === '' ? null : value
  } catch {
    return null
  }
}

async function readJsonFile(filePath, label) {
  let text
  try {
    text = await readFile(filePath, 'utf8')
  } catch (error) {
    throw new RegistryError(`cannot read ${label}: ${filePath}`, { cause: error })
  }
  try {
    return JSON.parse(text)
  } catch (error) {
    throw new RegistryError(`cannot parse ${label}: ${filePath}: ${error.message}`, {
      cause: error,
    })
  }
}

async function readLocalAsset(filePath) {
  let data
  try {
    data = await readFile(filePath)
  } catch (error) {
    throw new RegistryError(`cannot read local asset: ${filePath}`, { cause: error })
  }
  return {
    sha256: createHash('sha256').update(data).digest('hex'),
    sizeBytes: data.length,
  }
}

function parseVerifyAsset(value) {
  const equalsAt = value.indexOf('=')
  if (equalsAt === -1) {
    throw new RegistryError('--verify-asset must be <plugin-dir>=<path-to-zip>')
  }
  const plugin = value.slice(0, equalsAt).trim()
  const assetPath = value.slice(equalsAt + 1).trim()
  if (plugin === '' || assetPath === '') {
    throw new RegistryError('--verify-asset must be <plugin-dir>=<path-to-zip>')
  }
  return { plugin, assetPath: path.resolve(PROJECT_ROOT, assetPath) }
}

function summarize(index) {
  return index.plugins
    .map(plugin => `${plugin.id}@${plugin.versions[0].version}`)
    .join(', ')
}

async function main() {
  const options = parseArgs(process.argv.slice(2))
  if (options.help) {
    printUsage()
    return
  }

  const plugins = await discoverPlugins(PROJECT_ROOT)

  if (options.validateOnly) {
    process.stdout.write(
      `validated ${plugins.length} plugin manifest(s): ${plugins.map(plugin => plugin.dirName).join(', ')}\n`,
    )
    return
  }
  if (plugins.length === 0) {
    throw new RegistryError('no plugin directories with plugin.json were found')
  }

  const outputPath = options.output === null ? DEFAULT_INDEX_PATH : path.resolve(PROJECT_ROOT, options.output)
  const previousPath =
    options.previous === null ? DEFAULT_INDEX_PATH : path.resolve(PROJECT_ROOT, options.previous)

  if (options.previousExplicit && !existsSync(previousPath)) {
    throw new RegistryError(`previous registry index not found: ${previousPath}`)
  }
  if (options.check && !existsSync(outputPath)) {
    throw new RegistryError(`cannot --check without an existing index: ${outputPath}`)
  }

  const previousIndex = existsSync(previousPath)
    ? await readJsonFile(previousPath, 'previous registry index')
    : null

  let generatedAt = options.generatedAt
  if (generatedAt === null && options.check && previousIndex !== null) {
    generatedAt = previousIndex.generatedAt
  }
  const resolvedGeneratedAt = resolveGeneratedAt(generatedAt)

  const repositoryValue =
    options.repository ?? process.env.GITHUB_REPOSITORY ?? gitOriginRepository(PROJECT_ROOT)
  const repository = parseRepository(repositoryValue)
  const token = options.token ?? process.env.GITHUB_TOKEN ?? null

  const localAssets = new Map()
  for (const value of options.verifyAssets) {
    const { plugin, assetPath } = parseVerifyAsset(value)
    if (!plugins.some(candidate => candidate.dirName === plugin)) {
      throw new RegistryError(`--verify-asset refers to an unknown plugin directory: ${plugin}`)
    }
    if (localAssets.has(plugin)) {
      throw new RegistryError(`--verify-asset was given twice for ${plugin}`)
    }
    localAssets.set(plugin, await readLocalAsset(assetPath))
  }

  const provider = createGitHubReleaseProvider({
    owner: repository.owner,
    repo: repository.repo,
    token,
  })

  const index = await buildRegistry({
    plugins,
    repository: repository.url,
    generatedAt: resolvedGeneratedAt,
    getReleaseInfo: provider.getReleaseInfo,
    previousIndex,
    localAssets,
    onWarning: message => process.stderr.write(`warning: ${message}\n`),
  })

  const rendered = renderRegistryIndex(index)

  if (options.check) {
    const existing = await readFile(outputPath, 'utf8')
    if (existing !== rendered) {
      process.stderr.write(
        `registry index is out of date: ${path.relative(PROJECT_ROOT, outputPath)}\n` +
          'regenerate it with `node scripts/generate-registry.mjs`\n',
      )
      process.exitCode = 1
      return
    }
    process.stdout.write(`registry index is up to date (${summarize(index)})\n`)
    return
  }

  let existing = null
  try {
    existing = await readFile(outputPath, 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw new RegistryError(`cannot read ${outputPath}`, { cause: error })
    }
  }

  if (existing === rendered) {
    process.stdout.write(`registry index unchanged (${summarize(index)})\n`)
    return
  }

  await mkdir(path.dirname(outputPath), { recursive: true })
  const temporaryPath = `${outputPath}.tmp`
  await writeFile(temporaryPath, rendered, 'utf8')
  await rename(temporaryPath, outputPath)

  process.stdout.write(
    `wrote ${path.relative(PROJECT_ROOT, outputPath)} (${summarize(index)})\n`,
  )
}

try {
  await main()
} catch (error) {
  if (error instanceof RegistryError) {
    process.stderr.write(`error: ${error.message}\n`)
  } else {
    process.stderr.write(`error: ${error.stack ?? error.message}\n`)
  }
  process.exitCode = 1
}

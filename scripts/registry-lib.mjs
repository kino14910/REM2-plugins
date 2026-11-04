/**
 * Registry index generation library for the official REM2 plugin repository.
 *
 * The index is a projection of two sources of truth:
 *   1. each plugin's `plugin.json` (identity, compatibility, capabilities), and
 *   2. the GitHub Release that matches `<plugin-dir>-v<manifest.version>`.
 *
 * No plugin metadata is duplicated by hand: display fields come from the
 * manifest, install fields come from GitHub's release metadata.
 *
 * The module is dependency-free (Node built-ins only) so it can run in CI
 * before any `pnpm install`, and it is importable from tests without
 * executing the CLI.
 */

import { existsSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

export const REGISTRY_SCHEMA_VERSION = 1
export const MANIFEST_FILE = 'plugin.json'
export const DEFAULT_REGISTRY_PATH = 'registry/index.json'

const ID_RE = /^[a-z0-9]+([._-][a-z0-9]+)*$/
const CAPABILITY_RE = /^[a-z][a-z0-9-]*(\.[a-z0-9-]+)*$/
const VERSION_RE =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/
const ENTRY_RE = /\.(js|mjs)$/
const SHA256_RE = /^[0-9a-f]{64}$/
const HOME_RE = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/

/** Root directories that can never be plugins, even if they contain plugin.json. */
const IGNORED_ROOT_DIRECTORIES = new Set([
  'node_modules',
  'scripts',
  'registry',
  'tests',
  'docs',
  'dist',
  'dist-packages',
  'coverage',
  'out',
  'build',
])

/** Fields accepted by the kernel manifest validator (unknown fields are rejected). */
const MANIFEST_FIELDS = new Set([
  'id',
  'name',
  'version',
  'entry',
  'dependencies',
  'optionalDependencies',
  'contributes',
  'requires',
  'compatibility',
  'author',
  'description',
  'icon',
  'tags',
  'homepage',
  'isolation',
  'configSchema',
])

const REGISTRY_INDEX_FIELDS = new Set([
  'schemaVersion',
  'generatedAt',
  'repository',
  'plugins',
])

const REGISTRY_PLUGIN_FIELDS = new Set([
  'id',
  'name',
  'description',
  'author',
  'tags',
  'homepage',
  'icon',
  'versions',
])

const REGISTRY_VERSION_FIELDS = new Set([
  'version',
  'tag',
  'publishedAt',
  'assetName',
  'downloadUrl',
  'sha256',
  'sizeBytes',
  'compatibility',
  'requires',
])

const REGISTRY_COMPATIBILITY_FIELDS = new Set([
  'minKernel',
  'maxKernel',
  'contractVersion',
])

const GITHUB_DOWNLOAD_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
])

export class RegistryError extends Error {
  constructor(message, options = {}) {
    super(message)
    this.name = 'RegistryError'
    if (options.cause !== undefined) this.cause = options.cause
  }
}

function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    (Object.getPrototypeOf(value) === Object.prototype ||
      Object.getPrototypeOf(value) === null)
  )
}

function compareStrings(a, b) {
  if (a === b) return 0
  return a < b ? -1 : 1
}

function unknownFieldIssues(value, allowed, basePath) {
  const issues = []
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) {
      issues.push({
        path: `${basePath}.${key}`,
        message: 'unknown field',
      })
    }
  }
  return issues
}

function issue(pathValue, message) {
  return { path: pathValue, message }
}

function formatIssues(source, issues) {
  return [
    `invalid ${source}:`,
    ...issues.map(item => `  ${item.path}: ${item.message}`),
  ].join('\n')
}

export function parseSemver(value) {
  if (typeof value !== 'string') {
    throw new RegistryError(`version must be a string: ${String(value)}`)
  }
  const match = VERSION_RE.exec(value)
  if (!match) {
    throw new RegistryError(`invalid semver version: ${value}`)
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    prerelease: match[4],
  }
}

export function isValidSemver(value) {
  try {
    parseSemver(value)
    return true
  } catch {
    return false
  }
}

function comparePrerelease(a, b) {
  if (a === undefined && b === undefined) return 0
  if (a === undefined) return 1
  if (b === undefined) return -1
  if (a === b) return 0

  const left = a.split('.')
  const right = b.split('.')
  const length = Math.max(left.length, right.length)
  for (let index = 0; index < length; index += 1) {
    const l = left[index]
    const r = right[index]
    if (l === undefined) return -1
    if (r === undefined) return 1
    const lNumeric = /^\d+$/.test(l)
    const rNumeric = /^\d+$/.test(r)
    if (lNumeric && rNumeric) {
      const diff = Number(l) - Number(r)
      if (diff !== 0) return diff < 0 ? -1 : 1
    } else if (lNumeric) {
      return -1
    } else if (rNumeric) {
      return 1
    } else if (l !== r) {
      return l < r ? -1 : 1
    }
  }
  return 0
}

/** Compare two semver strings; returns -1, 0 or 1. */
export function compareVersions(a, b) {
  const left = parseSemver(a)
  const right = parseSemver(b)
  if (left.major !== right.major) return left.major < right.major ? -1 : 1
  if (left.minor !== right.minor) return left.minor < right.minor ? -1 : 1
  if (left.patch !== right.patch) return left.patch < right.patch ? -1 : 1
  return comparePrerelease(left.prerelease, right.prerelease)
}

function isHttpUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

function validateDependencyMap(value, pathValue, issues) {
  if (value === undefined) return
  if (!isPlainObject(value)) {
    issues.push(issue(pathValue, 'must be an object mapping plugin id to a semver range'))
    return
  }
  for (const [dependencyId, range] of Object.entries(value)) {
    if (!ID_RE.test(dependencyId)) {
      issues.push(issue(`${pathValue}.${dependencyId}`, `invalid dependency id: ${dependencyId}`))
    }
    if (typeof range !== 'string' || range.trim() === '') {
      issues.push(issue(`${pathValue}.${dependencyId}`, 'dependency range must be a non-empty string'))
    }
  }
}

function validateContributes(value, issues) {
  if (value === undefined) return
  if (!Array.isArray(value)) {
    issues.push(issue('$.contributes', 'contributes must be an array'))
    return
  }
  const seen = new Set()
  value.forEach((contribution, index) => {
    if (!isPlainObject(contribution)) {
      issues.push(issue(`$.contributes[${index}]`, 'contributes entries must be objects'))
      return
    }
    const base = `$.contributes[${index}]`
    if (typeof contribution.point !== 'string' || contribution.point.trim() === '') {
      issues.push(issue(`${base}.point`, 'point must be a non-empty string'))
    }
    if (typeof contribution.id !== 'string' || contribution.id.trim() === '') {
      issues.push(issue(`${base}.id`, 'id must be a non-empty string'))
    }
    if (
      contribution.capability !== undefined &&
      typeof contribution.capability !== 'string'
    ) {
      issues.push(issue(`${base}.capability`, 'capability must be a string'))
    }
    const key = `${String(contribution.point)}#${String(contribution.id)}`
    if (seen.has(key)) {
      issues.push(issue(base, `duplicate contribution slot: ${key}`))
    } else {
      seen.add(key)
    }
  })
}

/**
 * Validate a parsed `plugin.json` against the kernel manifest rules plus the
 * extra fields the official registry must be able to display.
 *
 * Returns an empty array for a publishable manifest.
 */
export function validatePluginManifest(raw) {
  if (!isPlainObject(raw)) {
    return [issue('$', 'manifest must be a JSON object')]
  }

  const issues = unknownFieldIssues(raw, MANIFEST_FIELDS, '$')

  if (
    typeof raw.id !== 'string' ||
    raw.id.length < 3 ||
    raw.id.length > 128 ||
    !ID_RE.test(raw.id)
  ) {
    issues.push(
      issue('$.id', `invalid plugin id: ${String(raw.id)} (use reverse-DNS lowercase segments)`),
    )
  }

  if (typeof raw.name !== 'string' || raw.name.trim() === '') {
    issues.push(issue('$.name', 'name must be a non-empty string'))
  } else if (raw.name.length > 64) {
    issues.push(issue('$.name', 'name must be at most 64 characters'))
  }

  if (typeof raw.version !== 'string' || !VERSION_RE.test(raw.version)) {
    issues.push(issue('$.version', `invalid semver version: ${String(raw.version)}`))
  }

  if (typeof raw.entry !== 'string' || raw.entry.trim() === '') {
    issues.push(issue('$.entry', 'entry must be a non-empty string'))
  } else if (!ENTRY_RE.test(raw.entry)) {
    issues.push(issue('$.entry', `entry must be a build artifact ending in .js or .mjs: ${raw.entry}`))
  } else {
    const normalized = raw.entry.replace(/\\/g, '/')
    if (normalized.startsWith('/') || normalized.split('/').includes('..')) {
      issues.push(issue('$.entry', `entry must be a relative path inside the plugin: ${raw.entry}`))
    }
  }

  if (!isPlainObject(raw.compatibility)) {
    issues.push(issue('$.compatibility', 'compatibility must be present and be an object'))
  } else {
    const compatibility = raw.compatibility
    issues.push(
      ...unknownFieldIssues(compatibility, REGISTRY_COMPATIBILITY_FIELDS, '$.compatibility'),
    )
    if (
      typeof compatibility.minKernel !== 'string' ||
      compatibility.minKernel.trim() === ''
    ) {
      issues.push(issue('$.compatibility.minKernel', 'minKernel must be a non-empty semver range'))
    }
    if (compatibility.maxKernel !== undefined && !isValidSemver(compatibility.maxKernel)) {
      issues.push(
        issue('$.compatibility.maxKernel', `maxKernel must be an exact semver version: ${String(compatibility.maxKernel)}`),
      )
    }
    if (
      typeof compatibility.contractVersion !== 'string' ||
      compatibility.contractVersion.trim() === ''
    ) {
      issues.push(issue('$.compatibility.contractVersion', 'contractVersion must be a non-empty string'))
    }
  }

  validateDependencyMap(raw.dependencies, '$.dependencies', issues)
  validateDependencyMap(raw.optionalDependencies, '$.optionalDependencies', issues)

  if (raw.requires !== undefined) {
    if (!Array.isArray(raw.requires)) {
      issues.push(issue('$.requires', 'requires must be an array'))
    } else {
      const seen = new Set()
      raw.requires.forEach((capability, index) => {
        if (typeof capability !== 'string' || !CAPABILITY_RE.test(capability)) {
          issues.push(
            issue(`$.requires[${index}]`, `invalid capability name: ${String(capability)}`),
          )
        } else if (seen.has(capability)) {
          issues.push(issue(`$.requires[${index}]`, `duplicate capability: ${capability}`))
        } else {
          seen.add(capability)
        }
      })
    }
  }

  validateContributes(raw.contributes, issues)

  // `capabilities` is the outdated name of requires/contributes; refusing it
  // avoids silently producing an index the kernel cannot load.
  if (raw.capabilities !== undefined) {
    issues.push(
      issue('$.capabilities', 'outdated field: use contributes to provide and requires to declare needs'),
    )
  }

  for (const field of ['author', 'description', 'icon', 'homepage']) {
    if (raw[field] !== undefined && typeof raw[field] !== 'string') {
      issues.push(issue(`$.${field}`, `${field} must be a string`))
    }
  }

  // Market policy: the official registry must always be able to render an
  // author and a description, so these are required here even though the
  // kernel treats them as optional.
  if (typeof raw.author !== 'string' || raw.author.trim() === '') {
    issues.push(issue('$.author', 'author is required in the official registry'))
  }
  if (typeof raw.description !== 'string' || raw.description.trim() === '') {
    issues.push(issue('$.description', 'description is required in the official registry'))
  } else if (raw.description.length > 512) {
    issues.push(issue('$.description', 'description must be at most 512 characters'))
  }

  if (raw.homepage !== undefined && !isHttpUrl(raw.homepage)) {
    issues.push(issue('$.homepage', 'homepage must be an absolute http(s) URL'))
  }

  if (raw.tags !== undefined) {
    if (!Array.isArray(raw.tags)) {
      issues.push(issue('$.tags', 'tags must be an array of strings'))
    } else {
      const seen = new Set()
      raw.tags.forEach((tag, index) => {
        if (typeof tag !== 'string' || tag.trim() === '') {
          issues.push(issue(`$.tags[${index}]`, 'tags must be non-empty strings'))
        } else if (seen.has(tag)) {
          issues.push(issue(`$.tags[${index}]`, `duplicate tag: ${tag}`))
        } else {
          seen.add(tag)
        }
      })
    }
  }

  if (
    raw.isolation !== undefined &&
    raw.isolation !== 'in-process' &&
    raw.isolation !== 'worker'
  ) {
    issues.push(
      issue('$.isolation', `invalid isolation: ${String(raw.isolation)} (allowed: in-process, worker)`),
    )
  }

  if (raw.configSchema !== undefined && !isPlainObject(raw.configSchema)) {
    issues.push(issue('$.configSchema', 'configSchema must be an object'))
  }

  return issues
}

async function readJsonFile(filePath) {
  let text
  try {
    text = await readFile(filePath, 'utf8')
  } catch (error) {
    throw new RegistryError(`cannot read ${filePath}`, { cause: error })
  }
  try {
    return JSON.parse(text)
  } catch (error) {
    throw new RegistryError(`cannot parse ${filePath}: ${error.message}`, {
      cause: error,
    })
  }
}

/**
 * Discover top-level plugin directories.
 *
 * A directory is a plugin only when it sits at the repository root (not in a
 * dot directory or a known build/tooling directory) and contains
 * `plugin.json`. Any such directory that fails validation is an error, never
 * skipped.
 */
export async function discoverPlugins(rootDir) {
  let entries
  try {
    entries = await readdir(rootDir, { withFileTypes: true })
  } catch (error) {
    throw new RegistryError(`cannot read repository root ${rootDir}`, { cause: error })
  }

  const directoryNames = entries
    .filter(
      entry =>
        entry.isDirectory() &&
        !entry.name.startsWith('.') &&
        !IGNORED_ROOT_DIRECTORIES.has(entry.name),
    )
    .map(entry => entry.name)
    .sort(compareStrings)

  const plugins = []
  for (const dirName of directoryNames) {
    const manifestPath = path.join(rootDir, dirName, MANIFEST_FILE)
    if (!existsSync(manifestPath)) continue

    const raw = await readJsonFile(manifestPath)
    const issues = validatePluginManifest(raw)
    if (issues.length > 0) {
      throw new RegistryError(formatIssues(manifestPath, issues))
    }
    plugins.push({ dirName, manifest: raw, manifestPath })
  }

  const byId = new Map()
  for (const plugin of plugins) {
    const existing = byId.get(plugin.manifest.id)
    if (existing) {
      throw new RegistryError(
        `duplicate plugin id "${plugin.manifest.id}" in ${existing.dirName}/${MANIFEST_FILE} and ${plugin.dirName}/${MANIFEST_FILE}`,
      )
    }
    byId.set(plugin.manifest.id, plugin)
  }

  return plugins
}

export function expectedReleaseTag(dirName, version) {
  return `${dirName}-v${version}`
}

export function expectedAssetName(dirName, version) {
  return `${dirName}-${version}.zip`
}

function buildPluginEntry(manifest, release) {
  const compatibility = {
    minKernel: manifest.compatibility.minKernel,
    ...(manifest.compatibility.maxKernel === undefined
      ? {}
      : { maxKernel: manifest.compatibility.maxKernel }),
    contractVersion: manifest.compatibility.contractVersion,
  }

  return {
    id: manifest.id,
    name: manifest.name,
    description: manifest.description,
    author: manifest.author,
    tags: [...(manifest.tags ?? [])],
    ...(manifest.homepage === undefined ? {} : { homepage: manifest.homepage }),
    ...(manifest.icon === undefined ? {} : { icon: manifest.icon }),
    versions: [
      {
        version: manifest.version,
        tag: release.tag,
        publishedAt: release.publishedAt,
        assetName: release.assetName,
        downloadUrl: release.downloadUrl,
        sha256: release.sha256,
        sizeBytes: release.sizeBytes,
        compatibility,
        requires: [...(manifest.requires ?? [])],
      },
    ],
  }
}

function validatePreviousIndex(previousIndex) {
  if (previousIndex === null || previousIndex === undefined) return null

  const issues = validateRegistryIndex(previousIndex)
  if (issues.length > 0) {
    throw new RegistryError(
      `${formatIssues('previous registry index', issues)}\n` +
        'regenerate the index without --previous if the schema changed',
    )
  }
  const byId = new Map()
  for (const entry of previousIndex.plugins) {
    byId.set(entry.id, entry)
  }
  return byId
}

/**
 * Build a registry index.
 *
 * @param {object} options
 * @param {Array} options.plugins discovered plugins
 * @param {string} options.repository `https://github.com/<owner>/<repo>`
 * @param {string} options.generatedAt ISO timestamp
 * @param {(request: {tag: string, assetName: string}) => Promise<object>} options.getReleaseInfo
 * @param {object|null} options.previousIndex previously published index
 * @param {Map<string, {sha256: string, sizeBytes: number}>} options.localAssets
 * @param {(message: string) => void} options.onWarning
 */
export async function buildRegistry(options) {
  const {
    plugins,
    repository,
    generatedAt,
    getReleaseInfo,
    previousIndex = null,
    localAssets = new Map(),
    onWarning = () => {},
  } = options

  if (!isHttpUrl(repository)) {
    throw new RegistryError(`invalid repository URL: ${String(repository)}`)
  }
  if (typeof generatedAt !== 'string' || Number.isNaN(Date.parse(generatedAt))) {
    throw new RegistryError(`invalid generatedAt timestamp: ${String(generatedAt)}`)
  }
  if (typeof getReleaseInfo !== 'function') {
    throw new RegistryError('getReleaseInfo must be a function')
  }

  const previousById = validatePreviousIndex(previousIndex)
  const entries = []

  for (const plugin of plugins) {
    const { dirName, manifest } = plugin
    const tag = expectedReleaseTag(dirName, manifest.version)
    const assetName = expectedAssetName(dirName, manifest.version)
    const lookup = await getReleaseInfo({ tag, assetName, plugin })
    const localAsset = localAssets.get(dirName)

    if (!isPlainObject(lookup) || typeof lookup.available !== 'boolean') {
      throw new RegistryError(
        `release lookup for ${tag} returned an invalid result; expected { available: boolean }`,
      )
    }

    if (lookup.available) {
      const release = lookup.release
      if (!isPlainObject(release)) {
        throw new RegistryError(`release lookup for ${tag} did not return release metadata`)
      }
      if (release.tag !== tag || release.assetName !== assetName) {
        throw new RegistryError(
          `release lookup for ${tag} returned mismatched metadata: ` +
            `tag=${String(release.tag)} asset=${String(release.assetName)}`,
        )
      }
      if (localAsset) {
        if (release.sha256 !== localAsset.sha256) {
          throw new RegistryError(
            `SHA-256 mismatch for ${tag}: release metadata has ${release.sha256}, ` +
              `local asset has ${localAsset.sha256}`,
          )
        }
        if (release.sizeBytes !== localAsset.sizeBytes) {
          throw new RegistryError(
            `size mismatch for ${tag}: release metadata has ${release.sizeBytes} bytes, ` +
              `local asset has ${localAsset.sizeBytes} bytes`,
          )
        }
      }
      entries.push(buildPluginEntry(manifest, release))
      continue
    }

    const reason = typeof lookup.reason === 'string' ? lookup.reason : 'release is unavailable'
    if (localAsset) {
      throw new RegistryError(
        `cannot verify local asset for ${manifest.id} ${manifest.version}: ${reason}`,
      )
    }

    const previous = previousById?.get(manifest.id)
    if (!previous) {
      throw new RegistryError(
        `plugin ${dirName} (${manifest.id} ${manifest.version}) is not installable: ${reason}`,
      )
    }

    const publishedVersion = previous.versions[0].version
    onWarning(
      `plugin ${dirName} (${manifest.id}) declares ${manifest.version} but ${reason}; ` +
        `keeping previously published ${publishedVersion}`,
    )
    entries.push(previous)
  }

  // Entries are derived exclusively from current plugin directories, so
  // removing a plugin directory removes its market entry. Previous entries
  // for plugins that still exist were already reused above when needed.
  entries.sort((a, b) => compareStrings(a.id, b.id))
  for (const entry of entries) {
    entry.versions.sort((a, b) => compareVersions(b.version, a.version))
  }

  const index = {
    schemaVersion: REGISTRY_SCHEMA_VERSION,
    generatedAt,
    repository,
    plugins: entries,
  }

  const issues = validateRegistryIndex(index)
  if (issues.length > 0) {
    throw new RegistryError(
      `generated registry index does not match the schema:\n` +
        issues.map(item => `  ${item.path}: ${item.message}`).join('\n'),
    )
  }

  return index
}

function validateCompatibility(value, basePath, issues) {
  if (!isPlainObject(value)) {
    issues.push(issue(basePath, 'compatibility must be an object'))
    return
  }
  issues.push(...unknownFieldIssues(value, REGISTRY_COMPATIBILITY_FIELDS, basePath))
  if (typeof value.minKernel !== 'string' || value.minKernel.trim() === '') {
    issues.push(issue(`${basePath}.minKernel`, 'minKernel must be a non-empty semver range'))
  }
  if (value.maxKernel !== undefined && !isValidSemver(value.maxKernel)) {
    issues.push(issue(`${basePath}.maxKernel`, 'maxKernel must be an exact semver version'))
  }
  if (typeof value.contractVersion !== 'string' || value.contractVersion.trim() === '') {
    issues.push(issue(`${basePath}.contractVersion`, 'contractVersion must be a non-empty string'))
  }
}

function validateDownloadUrl(value, assetName, basePath, issues) {
  let url
  try {
    url = new URL(value)
  } catch {
    issues.push(issue(basePath, 'downloadUrl must be an absolute URL'))
    return
  }
  if (url.protocol !== 'https:' || url.hostname !== 'github.com') {
    issues.push(issue(basePath, `downloadUrl must be an https://github.com asset URL: ${value}`))
    return
  }
  if (!url.pathname.includes('/releases/download/')) {
    issues.push(issue(basePath, `downloadUrl must point at a GitHub release asset: ${value}`))
  }
  if (!url.pathname.endsWith(`/${encodeURIComponent(assetName)}`)) {
    issues.push(issue(basePath, `downloadUrl must end with the asset name ${assetName}`))
  }
}

function validateRegistryVersion(entry, basePath, issues) {
  if (!isPlainObject(entry)) {
    issues.push(issue(basePath, 'version entries must be objects'))
    return
  }
  issues.push(...unknownFieldIssues(entry, REGISTRY_VERSION_FIELDS, basePath))

  if (typeof entry.version !== 'string' || !VERSION_RE.test(entry.version)) {
    issues.push(issue(`${basePath}.version`, `invalid semver version: ${String(entry.version)}`))
  }
  if (
    typeof entry.tag !== 'string' ||
    entry.tag.trim() === '' ||
    (typeof entry.version === 'string' && !entry.tag.endsWith(`-v${entry.version}`))
  ) {
    issues.push(issue(`${basePath}.tag`, 'tag must be `<plugin-dir>-v<version>`'))
  }
  if (
    typeof entry.publishedAt !== 'string' ||
    Number.isNaN(Date.parse(entry.publishedAt))
  ) {
    issues.push(issue(`${basePath}.publishedAt`, 'publishedAt must be an ISO-8601 timestamp'))
  }
  if (
    typeof entry.assetName !== 'string' ||
    entry.assetName.trim() === '' ||
    !entry.assetName.toLowerCase().endsWith('.zip')
  ) {
    issues.push(issue(`${basePath}.assetName`, 'assetName must be the release .zip asset name'))
  }
  if (typeof entry.downloadUrl !== 'string') {
    issues.push(issue(`${basePath}.downloadUrl`, 'downloadUrl must be a string'))
  } else if (typeof entry.assetName === 'string') {
    validateDownloadUrl(entry.downloadUrl, entry.assetName, `${basePath}.downloadUrl`, issues)
  }
  if (typeof entry.sha256 !== 'string' || !SHA256_RE.test(entry.sha256)) {
    issues.push(issue(`${basePath}.sha256`, 'sha256 must be 64 lowercase hexadecimal characters'))
  }
  if (
    !Number.isSafeInteger(entry.sizeBytes) ||
    entry.sizeBytes <= 0
  ) {
    issues.push(issue(`${basePath}.sizeBytes`, 'sizeBytes must be a positive integer'))
  }

  validateCompatibility(entry.compatibility, `${basePath}.compatibility`, issues)

  if (!Array.isArray(entry.requires)) {
    issues.push(issue(`${basePath}.requires`, 'requires must be an array of capability names'))
  } else {
    const seen = new Set()
    entry.requires.forEach((capability, index) => {
      if (typeof capability !== 'string' || !CAPABILITY_RE.test(capability)) {
        issues.push(
          issue(`${basePath}.requires[${index}]`, `invalid capability name: ${String(capability)}`),
        )
      } else if (seen.has(capability)) {
        issues.push(issue(`${basePath}.requires[${index}]`, `duplicate capability: ${capability}`))
      } else {
        seen.add(capability)
      }
    })
  }
}

/**
 * Validate a complete registry index (used for both freshly generated output
 * and the previously published index).
 */
export function validateRegistryIndex(index) {
  if (!isPlainObject(index)) {
    return [issue('$', 'registry index must be a JSON object')]
  }

  const issues = unknownFieldIssues(index, REGISTRY_INDEX_FIELDS, '$')

  if (index.schemaVersion !== REGISTRY_SCHEMA_VERSION) {
    issues.push(
      issue('$.schemaVersion', `unsupported schemaVersion: ${String(index.schemaVersion)}`),
    )
  }
  if (
    typeof index.generatedAt !== 'string' ||
    Number.isNaN(Date.parse(index.generatedAt))
  ) {
    issues.push(issue('$.generatedAt', 'generatedAt must be an ISO-8601 timestamp'))
  }
  if (
    typeof index.repository !== 'string' ||
    !HOME_RE.test(index.repository)
  ) {
    issues.push(
      issue('$.repository', 'repository must be https://github.com/<owner>/<repo>'),
    )
  }
  if (!Array.isArray(index.plugins)) {
    issues.push(issue('$.plugins', 'plugins must be an array'))
    return issues
  }

  const seenIds = new Set()
  index.plugins.forEach((plugin, pluginIndex) => {
    const base = `$.plugins[${pluginIndex}]`
    if (!isPlainObject(plugin)) {
      issues.push(issue(base, 'plugin entries must be objects'))
      return
    }
    issues.push(...unknownFieldIssues(plugin, REGISTRY_PLUGIN_FIELDS, base))

    if (typeof plugin.id !== 'string' || !ID_RE.test(plugin.id)) {
      issues.push(issue(`${base}.id`, `invalid plugin id: ${String(plugin.id)}`))
    } else if (seenIds.has(plugin.id)) {
      issues.push(issue(`${base}.id`, `duplicate plugin id: ${plugin.id}`))
    } else {
      seenIds.add(plugin.id)
    }
    if (typeof plugin.name !== 'string' || plugin.name.trim() === '') {
      issues.push(issue(`${base}.name`, 'name must be a non-empty string'))
    }
    if (typeof plugin.description !== 'string' || plugin.description.trim() === '') {
      issues.push(issue(`${base}.description`, 'description must be a non-empty string'))
    }
    if (typeof plugin.author !== 'string' || plugin.author.trim() === '') {
      issues.push(issue(`${base}.author`, 'author must be a non-empty string'))
    }
    if (
      !Array.isArray(plugin.tags) ||
      plugin.tags.some(tag => typeof tag !== 'string' || tag.trim() === '')
    ) {
      issues.push(issue(`${base}.tags`, 'tags must be an array of non-empty strings'))
    } else if (new Set(plugin.tags).size !== plugin.tags.length) {
      issues.push(issue(`${base}.tags`, 'tags must be unique'))
    }
    if (plugin.homepage !== undefined && !isHttpUrl(plugin.homepage)) {
      issues.push(issue(`${base}.homepage`, 'homepage must be an absolute http(s) URL'))
    }
    if (plugin.icon !== undefined && typeof plugin.icon !== 'string') {
      issues.push(issue(`${base}.icon`, 'icon must be a string'))
    }

    if (!Array.isArray(plugin.versions) || plugin.versions.length === 0) {
      issues.push(issue(`${base}.versions`, 'versions must contain at least one release'))
      return
    }
    plugin.versions.forEach((version, versionIndex) => {
      validateRegistryVersion(version, `${base}.versions[${versionIndex}]`, issues)
      if (versionIndex === 0) return
      const newer = plugin.versions[versionIndex - 1]
      if (
        isPlainObject(newer) &&
        typeof newer.version === 'string' &&
        typeof version.version === 'string' &&
        isValidSemver(newer.version) &&
        isValidSemver(version.version) &&
        compareVersions(newer.version, version.version) <= 0
      ) {
        issues.push(
          issue(`${base}.versions[${versionIndex}]`, 'versions must be sorted by version descending'),
        )
      }
    })

    if (pluginIndex > 0) {
      const previousPlugin = index.plugins[pluginIndex - 1]
      if (
        isPlainObject(previousPlugin) &&
        typeof previousPlugin.id === 'string' &&
        typeof plugin.id === 'string' &&
        previousPlugin.id >= plugin.id
      ) {
        issues.push(issue(base, 'plugins must be sorted by id ascending'))
      }
    }
  })

  return issues
}

/** Serialize an index with stable key order and a trailing newline. */
export function renderRegistryIndex(index) {
  return `${JSON.stringify(index, null, 2)}\n`
}

/**
 * Normalize a caller-supplied timestamp to the canonical UTC ISO form used in
 * the index. A fixed `--generated-at` makes generation reproducible.
 */
export function resolveGeneratedAt(value) {
  const candidate = value === null || value === undefined ? new Date() : new Date(value)
  if (Number.isNaN(candidate.getTime())) {
    throw new RegistryError(`invalid generatedAt timestamp: ${String(value)}`)
  }
  return candidate.toISOString()
}

export function parseRepository(value) {
  const text = String(value ?? '').trim()
  if (text === '') {
    throw new RegistryError(
      'repository is required: pass --repository owner/repo or set GITHUB_REPOSITORY',
    )
  }

  let match = /^https?:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/.exec(
    text,
  )
  if (!match) {
    match = /^git@github\.com:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?$/.exec(text)
  }
  if (!match) {
    match = /^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/.exec(text)
  }
  if (!match) {
    throw new RegistryError(
      `unsupported repository "${text}" (expected owner/repo or a github.com URL)`,
    )
  }

  const owner = match[1]
  const repo = match[2]
  if (owner === '.' || owner === '..' || repo === '.' || repo === '..') {
    throw new RegistryError(`invalid repository "${text}"`)
  }

  return {
    owner,
    repo,
    url: `https://github.com/${owner}/${repo}`,
  }
}

function assertGithubDownloadUrl(value, { owner, repo, tag, assetName }) {
  let url
  try {
    url = new URL(value)
  } catch (error) {
    throw new RegistryError(`invalid release asset URL: ${String(value)}`, { cause: error })
  }
  if (url.protocol !== 'https:' || url.hostname !== 'github.com') {
    throw new RegistryError(
      `release asset URL must be an https://github.com URL: ${url.href}`,
    )
  }
  const prefix = `/${owner}/${repo}/releases/download/${encodeURIComponent(tag)}/`
  if (
    !url.pathname.startsWith(prefix) ||
    !url.pathname.endsWith(`/${encodeURIComponent(assetName)}`)
  ) {
    throw new RegistryError(
      `release asset URL does not point at ${tag}/${assetName}: ${url.href}`,
    )
  }
  return url.href
}

/**
 * GitHub Releases provider.
 *
 * The SHA-256 always comes from GitHub's own release metadata: the per-asset
 * `digest` when present, otherwise the release's `.sha256` sidecar. Nothing is
 * invented locally.
 */
export function createGitHubReleaseProvider(options) {
  const {
    owner,
    repo,
    token = null,
    fetchImpl = globalThis.fetch,
    timeoutMs = 15_000,
  } = options

  if (typeof fetchImpl !== 'function') {
    throw new RegistryError('fetch is not available; Node.js 20 or newer is required')
  }

  async function request(url, accept = 'application/vnd.github+json') {
    const headers = {
      Accept: accept,
      'User-Agent': 'rem2-registry',
    }
    if (token) headers.Authorization = `Bearer ${token}`

    let response
    try {
      response = await fetchImpl(url, {
        headers,
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
      })
    } catch (error) {
      throw new RegistryError(`GitHub request failed: ${url}`, { cause: error })
    }
    return response
  }

  async function readSidecarSha256(assetName, assets) {
    const sidecar = assets.find(
      item => isPlainObject(item) && item.name === `${assetName}.sha256`,
    )
    if (!sidecar) {
      throw new RegistryError(
        `cannot verify SHA-256 for ${assetName}: asset has no GitHub digest and no .sha256 sidecar`,
      )
    }
    if (typeof sidecar.browser_download_url !== 'string') {
      throw new RegistryError(
        `cannot verify SHA-256 for ${assetName}: sidecar has no download URL`,
      )
    }

    let sidecarUrl
    try {
      sidecarUrl = new URL(sidecar.browser_download_url)
    } catch (error) {
      throw new RegistryError(`invalid sidecar URL for ${assetName}`, { cause: error })
    }
    if (sidecarUrl.protocol !== 'https:' || !GITHUB_DOWNLOAD_HOSTS.has(sidecarUrl.hostname)) {
      throw new RegistryError(`sidecar URL uses an unsupported host: ${sidecarUrl.href}`)
    }

    const response = await request(sidecarUrl.href, 'text/plain')
    if (!response.ok) {
      throw new RegistryError(
        `sidecar request failed with HTTP ${response.status}: ${sidecarUrl.href}`,
      )
    }
    if (typeof response.url === 'string' && response.url !== '') {
      let finalUrl
      try {
        finalUrl = new URL(response.url)
      } catch {
        finalUrl = null
      }
      if (finalUrl && !GITHUB_DOWNLOAD_HOSTS.has(finalUrl.hostname)) {
        throw new RegistryError(`sidecar response left the GitHub allowlist: ${finalUrl.href}`)
      }
    }

    const text = await response.text()
    if (text.length > 16 * 1024) {
      throw new RegistryError(`sidecar response is too large: ${sidecarUrl.href}`)
    }
    const digest = text.trim().split(/\s+/)[0]?.toLowerCase()
    if (digest === undefined || !SHA256_RE.test(digest)) {
      throw new RegistryError(`sidecar does not contain a valid SHA-256 digest: ${sidecarUrl.href}`)
    }
    return digest
  }

  async function getReleaseInfo({ tag, assetName }) {
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/releases/tags/${encodeURIComponent(tag)}`
    const response = await request(apiUrl)

    if (response.status === 404) {
      return { available: false, reason: `no GitHub release found for tag ${tag}` }
    }
    if (!response.ok) {
      throw new RegistryError(`GitHub release request failed with HTTP ${response.status}: ${tag}`)
    }

    let data
    try {
      data = await response.json()
    } catch (error) {
      throw new RegistryError(`GitHub returned invalid JSON for release ${tag}`, {
        cause: error,
      })
    }
    if (!isPlainObject(data)) {
      throw new RegistryError(`GitHub returned invalid release metadata for ${tag}`)
    }
    if (data.tag_name !== tag) {
      throw new RegistryError(
        `GitHub release tag mismatch: requested ${tag}, received ${String(data.tag_name)}`,
      )
    }

    if (data.draft === true) {
      return { available: false, reason: `release ${tag} is a draft` }
    }
    if (data.prerelease === true) {
      return { available: false, reason: `release ${tag} is a prerelease` }
    }

    if (typeof data.published_at !== 'string' || Number.isNaN(Date.parse(data.published_at))) {
      throw new RegistryError(`release ${tag} has no valid published_at timestamp`)
    }
    if (!Array.isArray(data.assets)) {
      throw new RegistryError(`release ${tag} has no asset list`)
    }

    const zipAssets = data.assets.filter(
      item => isPlainObject(item) && typeof item.name === 'string' && item.name.toLowerCase().endsWith('.zip'),
    )
    if (zipAssets.length !== 1) {
      throw new RegistryError(
        `release ${tag} must contain exactly one .zip asset; found ${zipAssets.length}`,
      )
    }
    const asset = zipAssets[0]
    if (asset.name !== assetName) {
      throw new RegistryError(
        `release ${tag} has unexpected asset ${asset.name}; expected ${assetName}`,
      )
    }
    if (
      !Number.isSafeInteger(asset.size) ||
      asset.size <= 0
    ) {
      throw new RegistryError(`release asset ${asset.name} has an invalid size`)
    }
    if (typeof asset.browser_download_url !== 'string') {
      throw new RegistryError(`release asset ${asset.name} has no download URL`)
    }

    const downloadUrl = assertGithubDownloadUrl(asset.browser_download_url, {
      owner,
      repo,
      tag,
      assetName,
    })

    let sha256
    if (
      typeof asset.digest === 'string' &&
      asset.digest.toLowerCase().startsWith('sha256:')
    ) {
      sha256 = asset.digest.slice('sha256:'.length).toLowerCase()
      if (!SHA256_RE.test(sha256)) {
        throw new RegistryError(`release asset ${asset.name} has an invalid SHA-256 digest`)
      }
    } else {
      sha256 = await readSidecarSha256(asset.name, data.assets)
    }

    return {
      available: true,
      release: {
        tag,
        publishedAt: new Date(data.published_at).toISOString(),
        assetName: asset.name,
        downloadUrl,
        sha256,
        sizeBytes: asset.size,
      },
    }
  }

  return { getReleaseInfo }
}

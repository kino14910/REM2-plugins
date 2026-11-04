import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import {
  buildRegistry,
  createGitHubReleaseProvider,
  discoverPlugins,
  parseRepository,
  renderRegistryIndex,
  validatePluginManifest,
  validateRegistryIndex,
} from '../scripts/registry-lib.mjs'

const REPOSITORY = 'https://github.com/acme/plugins'
const GENERATED_AT = '2026-01-02T00:00:00.000Z'
const DEFAULT_SHA = 'a'.repeat(64)

function manifest(overrides = {}) {
  return {
    id: 'com.acme.alpha',
    name: 'Alpha',
    version: '1.0.0',
    entry: 'dist/index.js',
    contributes: [{ point: 'ui.panel', id: 'alpha' }],
    requires: ['ui.panel'],
    compatibility: { minKernel: '^1.0.0', contractVersion: '1' },
    author: 'acme',
    description: 'Alpha plugin for tests',
    tags: ['test'],
    ...overrides,
  }
}

async function withTempDir(fn) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'rem2-registry-'))
  try {
    return await fn(root)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
}

async function writePlugin(root, dirName, overrides = {}) {
  await mkdir(path.join(root, dirName), { recursive: true })
  await writeFile(
    path.join(root, dirName, 'plugin.json'),
    `${JSON.stringify(manifest(overrides), null, 2)}\n`,
    'utf8',
  )
}

function releaseLookup({ published = [], unavailable = [] } = {}) {
  const publishedByTag = new Map(published.map(item => [item.tag, item]))
  const unavailableByTag = new Set(unavailable)

  return async ({ tag, assetName }) => {
    const item = publishedByTag.get(tag)
    if (item) {
      return {
        available: true,
        release: {
          tag,
          publishedAt: item.publishedAt ?? '2026-01-01T00:00:00.000Z',
          assetName,
          downloadUrl: `${REPOSITORY}/releases/download/${tag}/${assetName}`,
          sha256: item.sha256 ?? DEFAULT_SHA,
          sizeBytes: item.sizeBytes ?? 1024,
        },
      }
    }
    if (unavailableByTag.has(tag)) {
      return { available: false, reason: `release ${tag} is a prerelease` }
    }
    return { available: false, reason: `no GitHub release found for tag ${tag}` }
  }
}

function build(plugins, getReleaseInfo, extra = {}) {
  return buildRegistry({
    plugins,
    repository: REPOSITORY,
    generatedAt: GENERATED_AT,
    getReleaseInfo,
    ...extra,
  })
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  })
}

test('discovers only root plugin directories and ignores build/tooling dirs', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha', { id: 'com.acme.alpha' })
    await writePlugin(root, 'beta', { id: 'com.acme.beta' })

    for (const dirName of ['node_modules', 'scripts', 'registry', 'docs', 'dist-packages', 'out']) {
      await mkdir(path.join(root, dirName), { recursive: true })
      await writeFile(path.join(root, dirName, 'plugin.json'), '{}\n', 'utf8')
    }
    await mkdir(path.join(root, '.hidden'), { recursive: true })
    await writeFile(path.join(root, '.hidden', 'plugin.json'), '{}\n', 'utf8')

    const plugins = await discoverPlugins(root)
    assert.deepEqual(
      plugins.map(plugin => plugin.dirName),
      ['alpha', 'beta'],
    )
    assert.deepEqual(
      plugins.map(plugin => plugin.manifest.id),
      ['com.acme.alpha', 'com.acme.beta'],
    )
  })
})

test('rejects a manifest with missing or malformed required fields', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'broken', { version: undefined })

    await assert.rejects(discoverPlugins(root), error => {
      assert.match(error.message, /\$\.version/)
      assert.match(error.message, /plugin\.json/)
      return true
    })
  })

  const issues = validatePluginManifest({
    ...manifest(),
    version: '1.0',
    entry: 'dist/index.ts',
    compatibility: { minKernel: '', contractVersion: '' },
  })
  assert.ok(issues.some(item => item.path === '$.version'))
  assert.ok(issues.some(item => item.path === '$.entry'))
  assert.ok(issues.some(item => item.path === '$.compatibility.minKernel'))
  assert.ok(issues.some(item => item.path === '$.compatibility.contractVersion'))
})

test('rejects unknown manifest fields and registry-required metadata', () => {
  const unknown = validatePluginManifest({ ...manifest(), unexpected: true })
  assert.ok(unknown.some(item => item.path === '$.unexpected'))

  const missingAuthor = validatePluginManifest({ ...manifest(), author: undefined })
  assert.ok(missingAuthor.some(item => item.path === '$.author'))

  const missingDescription = validatePluginManifest({
    ...manifest(),
    description: undefined,
  })
  assert.ok(missingDescription.some(item => item.path === '$.description'))
})

test('rejects duplicate plugin ids across directories', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha', { id: 'com.acme.same' })
    await writePlugin(root, 'beta', { id: 'com.acme.same' })

    await assert.rejects(discoverPlugins(root), error => {
      assert.match(error.message, /duplicate plugin id "com\.acme\.same"/)
      assert.match(error.message, /alpha\/plugin\.json/)
      assert.match(error.message, /beta\/plugin\.json/)
      return true
    })
  })
})

test('builds a schema-valid, deterministic index from manifests and releases', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha', { id: 'com.acme.alpha', tags: ['alpha', 'test'] })
    await writePlugin(root, 'beta', {
      id: 'com.acme.beta',
      name: 'Beta',
      requires: undefined,
      tags: undefined,
      homepage: 'https://example.com/beta',
    })

    const plugins = await discoverPlugins(root)
    const lookup = releaseLookup({
      published: [
        { tag: 'alpha-v1.0.0', sha256: 'b'.repeat(64), sizeBytes: 2048 },
        { tag: 'beta-v1.0.0' },
      ],
    })

    const index = await build(plugins, lookup)

    assert.equal(index.schemaVersion, 1)
    assert.equal(index.generatedAt, GENERATED_AT)
    assert.equal(index.repository, REPOSITORY)
    assert.deepEqual(index.plugins.map(plugin => plugin.id), [
      'com.acme.alpha',
      'com.acme.beta',
    ])

    const alpha = index.plugins[0]
    assert.deepEqual(alpha.tags, ['alpha', 'test'])
    assert.equal(alpha.versions.length, 1)
    assert.equal(alpha.versions[0].version, '1.0.0')
    assert.equal(alpha.versions[0].tag, 'alpha-v1.0.0')
    assert.equal(
      alpha.versions[0].downloadUrl,
      `${REPOSITORY}/releases/download/alpha-v1.0.0/alpha-1.0.0.zip`,
    )
    assert.equal(alpha.versions[0].sha256, 'b'.repeat(64))
    assert.equal(alpha.versions[0].sizeBytes, 2048)
    assert.deepEqual(alpha.versions[0].requires, ['ui.panel'])
    assert.deepEqual(alpha.versions[0].compatibility, {
      minKernel: '^1.0.0',
      contractVersion: '1',
    })

    const beta = index.plugins[1]
    assert.deepEqual(beta.versions[0].requires, [])
    assert.deepEqual(beta.tags, [])
    assert.equal(beta.homepage, 'https://example.com/beta')

    assert.deepEqual(validateRegistryIndex(index), [])

    const again = await build(await discoverPlugins(root), lookup)
    assert.equal(renderRegistryIndex(again), renderRegistryIndex(index))
  })
})

test('keeps the previously published entry when the manifest version is unreleased', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha', { version: '1.0.0' })
    const previousIndex = await build(
      await discoverPlugins(root),
      releaseLookup({ published: [{ tag: 'alpha-v1.0.0' }] }),
    )

    await writePlugin(root, 'alpha', { version: '1.1.0' })
    const warnings = []
    const index = await build(
      await discoverPlugins(root),
      releaseLookup({ published: [{ tag: 'alpha-v1.0.0' }] }),
      {
        previousIndex,
        onWarning: message => warnings.push(message),
      },
    )

    assert.equal(index.plugins[0].versions[0].version, '1.0.0')
    assert.equal(warnings.length, 1)
    assert.match(warnings[0], /declares 1\.1\.0/)
    assert.match(warnings[0], /keeping previously published 1\.0\.0/)
  })
})

test('fails when a plugin has neither a release nor a previous entry', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha')
    await assert.rejects(
      build(await discoverPlugins(root), releaseLookup()),
      /is not installable: no GitHub release found for tag alpha-v1\.0\.0/,
    )
  })
})

test('fails when a manifest version only has a prerelease', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha')
    await assert.rejects(
      build(
        await discoverPlugins(root),
        releaseLookup({ unavailable: ['alpha-v1.0.0'] }),
      ),
      /is not installable: release alpha-v1\.0\.0 is a prerelease/,
    )
  })
})

test('drops entries for plugin directories that no longer exist', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha', { id: 'com.acme.alpha' })
    await writePlugin(root, 'beta', { id: 'com.acme.beta' })

    const lookup = releaseLookup({
      published: [{ tag: 'alpha-v1.0.0' }, { tag: 'beta-v1.0.0' }],
    })
    const previousIndex = await build(await discoverPlugins(root), lookup)

    await rm(path.join(root, 'beta'), { recursive: true, force: true })
    const index = await build(await discoverPlugins(root), lookup, { previousIndex })

    assert.deepEqual(index.plugins.map(plugin => plugin.id), ['com.acme.alpha'])
  })
})

test('requires the release SHA-256 and size to match the local ZIP', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha')
    const assetBytes = Buffer.from('deterministic zip bytes')
    const assetPath = path.join(root, 'alpha.zip')
    await writeFile(assetPath, assetBytes)

    const localAssets = new Map([
      [
        'alpha',
        {
          sha256: createHash('sha256').update(assetBytes).digest('hex'),
          sizeBytes: assetBytes.length,
        },
      ],
    ])

    await assert.rejects(
      build(
        await discoverPlugins(root),
        releaseLookup({ published: [{ tag: 'alpha-v1.0.0', sha256: DEFAULT_SHA }] }),
        { localAssets },
      ),
      /SHA-256 mismatch for alpha-v1\.0\.0/,
    )

    const matching = await build(
      await discoverPlugins(root),
      releaseLookup({
        published: [
          {
            tag: 'alpha-v1.0.0',
            sha256: localAssets.get('alpha').sha256,
            sizeBytes: assetBytes.length,
          },
        ],
      }),
      { localAssets },
    )
    assert.equal(matching.plugins[0].versions[0].sizeBytes, assetBytes.length)
  })
})

test('refuses to verify a local asset against a missing release', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha')
    const assetPath = path.join(root, 'alpha.zip')
    await writeFile(assetPath, 'bytes')

    await assert.rejects(
      build(await discoverPlugins(root), releaseLookup(), {
        localAssets: new Map([
          ['alpha', { sha256: DEFAULT_SHA, sizeBytes: 5 }],
        ]),
      }),
      /cannot verify local asset for com\.acme\.alpha 1\.0\.0/,
    )
  })
})

test('rejects an index with a bad digest or duplicate ids', async () => {
  await withTempDir(async root => {
    await writePlugin(root, 'alpha')
    const index = await build(
      await discoverPlugins(root),
      releaseLookup({ published: [{ tag: 'alpha-v1.0.0' }] }),
    )

    const badDigest = JSON.parse(JSON.stringify(index))
    badDigest.plugins[0].versions[0].sha256 = 'not-a-digest'
    assert.ok(
      validateRegistryIndex(badDigest).some(item => item.path.endsWith('.sha256')),
    )

    const duplicate = JSON.parse(JSON.stringify(index))
    duplicate.plugins.push(JSON.parse(JSON.stringify(duplicate.plugins[0])))
    assert.ok(
      validateRegistryIndex(duplicate).some(item => /duplicate plugin id/.test(item.message)),
    )

    const unsorted = JSON.parse(JSON.stringify(index))
    unsorted.plugins.unshift({
      ...JSON.parse(JSON.stringify(unsorted.plugins[0])),
      id: 'com.acme.zzz',
    })
    assert.ok(
      validateRegistryIndex(unsorted).some(item => /sorted by id ascending/.test(item.message)),
    )
  })
})

test('parseRepository accepts slugs, https URLs and ssh URLs', () => {
  assert.deepEqual(parseRepository('acme/plugins'), {
    owner: 'acme',
    repo: 'plugins',
    url: 'https://github.com/acme/plugins',
  })
  assert.equal(
    parseRepository('https://github.com/acme/plugins.git').repo,
    'plugins',
  )
  assert.equal(
    parseRepository('git@github.com:acme/plugins.git').repo,
    'plugins',
  )
  assert.throws(() => parseRepository('not a repository'), /unsupported repository/)
  assert.throws(() => parseRepository(''), /repository is required/)
})

test('GitHub provider uses the asset digest without inventing data', async () => {
  const digest = 'c'.repeat(64)
  const requests = []
  const provider = createGitHubReleaseProvider({
    owner: 'acme',
    repo: 'plugins',
    token: 'secret',
    fetchImpl: async (url, init) => {
      requests.push({ url, authorization: init.headers.Authorization })
      return jsonResponse({
        tag_name: 'alpha-v1.0.0',
        draft: false,
        prerelease: false,
        published_at: '2026-01-01T00:00:00Z',
        assets: [
          {
            name: 'alpha-1.0.0.zip',
            size: 123,
            digest: `sha256:${digest}`,
            browser_download_url:
              'https://github.com/acme/plugins/releases/download/alpha-v1.0.0/alpha-1.0.0.zip',
          },
          {
            name: 'alpha-1.0.0.zip.sha256',
            size: 91,
            digest: `sha256:${'d'.repeat(64)}`,
            browser_download_url:
              'https://github.com/acme/plugins/releases/download/alpha-v1.0.0/alpha-1.0.0.zip.sha256',
          },
        ],
      })
    },
  })

  const lookup = await provider.getReleaseInfo({
    tag: 'alpha-v1.0.0',
    assetName: 'alpha-1.0.0.zip',
  })

  assert.equal(lookup.available, true)
  assert.equal(lookup.release.sha256, digest)
  assert.equal(lookup.release.sizeBytes, 123)
  assert.equal(lookup.release.publishedAt, '2026-01-01T00:00:00.000Z')
  assert.equal(requests.length, 1)
  assert.equal(requests[0].authorization, 'Bearer secret')
  assert.match(requests[0].url, /\/releases\/tags\/alpha-v1\.0\.0$/)
})

test('GitHub provider falls back to the .sha256 sidecar', async () => {
  const sidecarDigest = 'e'.repeat(64)
  const provider = createGitHubReleaseProvider({
    owner: 'acme',
    repo: 'plugins',
    fetchImpl: async url => {
      if (url.includes('/releases/tags/')) {
        return jsonResponse({
          tag_name: 'alpha-v1.0.0',
          draft: false,
          prerelease: false,
          published_at: '2026-01-01T00:00:00Z',
          assets: [
            {
              name: 'alpha-1.0.0.zip',
              size: 123,
              digest: null,
              browser_download_url:
                'https://github.com/acme/plugins/releases/download/alpha-v1.0.0/alpha-1.0.0.zip',
            },
            {
              name: 'alpha-1.0.0.zip.sha256',
              size: 91,
              browser_download_url:
                'https://github.com/acme/plugins/releases/download/alpha-v1.0.0/alpha-1.0.0.zip.sha256',
            },
          ],
        })
      }
      return new Response(`${sidecarDigest}  alpha-1.0.0.zip\n`)
    },
  })

  const lookup = await provider.getReleaseInfo({
    tag: 'alpha-v1.0.0',
    assetName: 'alpha-1.0.0.zip',
  })

  assert.equal(lookup.release.sha256, sidecarDigest)
})

test('GitHub provider treats 404 and prerelease releases as unavailable', async () => {
  const missing = createGitHubReleaseProvider({
    owner: 'acme',
    repo: 'plugins',
    fetchImpl: async () => new Response('not found', { status: 404 }),
  })
  assert.deepEqual(
    await missing.getReleaseInfo({ tag: 'alpha-v1.0.0', assetName: 'alpha-1.0.0.zip' }),
    { available: false, reason: 'no GitHub release found for tag alpha-v1.0.0' },
  )

  const prerelease = createGitHubReleaseProvider({
    owner: 'acme',
    repo: 'plugins',
    fetchImpl: async () =>
      jsonResponse({
        tag_name: 'alpha-v1.0.0',
        draft: false,
        prerelease: true,
        published_at: '2026-01-01T00:00:00Z',
        assets: [],
      }),
  })
  assert.deepEqual(
    await prerelease.getReleaseInfo({
      tag: 'alpha-v1.0.0',
      assetName: 'alpha-1.0.0.zip',
    }),
    { available: false, reason: 'release alpha-v1.0.0 is a prerelease' },
  )
})

test('GitHub provider rejects ambiguous assets and untrusted download URLs', async () => {
  const baseRelease = {
    tag_name: 'alpha-v1.0.0',
    draft: false,
    prerelease: false,
    published_at: '2026-01-01T00:00:00Z',
  }

  const ambiguous = createGitHubReleaseProvider({
    owner: 'acme',
    repo: 'plugins',
    fetchImpl: async () =>
      jsonResponse({
        ...baseRelease,
        assets: [
          {
            name: 'alpha-1.0.0.zip',
            size: 1,
            digest: `sha256:${DEFAULT_SHA}`,
            browser_download_url:
              'https://github.com/acme/plugins/releases/download/alpha-v1.0.0/alpha-1.0.0.zip',
          },
          {
            name: 'alpha-extra.zip',
            size: 1,
            digest: `sha256:${DEFAULT_SHA}`,
            browser_download_url:
              'https://github.com/acme/plugins/releases/download/alpha-v1.0.0/alpha-extra.zip',
          },
        ],
      }),
  })
  await assert.rejects(
    ambiguous.getReleaseInfo({ tag: 'alpha-v1.0.0', assetName: 'alpha-1.0.0.zip' }),
    /exactly one \.zip asset/,
  )

  const untrusted = createGitHubReleaseProvider({
    owner: 'acme',
    repo: 'plugins',
    fetchImpl: async () =>
      jsonResponse({
        ...baseRelease,
        assets: [
          {
            name: 'alpha-1.0.0.zip',
            size: 1,
            digest: `sha256:${DEFAULT_SHA}`,
            browser_download_url: 'https://evil.example/alpha-1.0.0.zip',
          },
        ],
      }),
  })
  await assert.rejects(
    untrusted.getReleaseInfo({ tag: 'alpha-v1.0.0', assetName: 'alpha-1.0.0.zip' }),
    /must be an https:\/\/github\.com URL/,
  )
})

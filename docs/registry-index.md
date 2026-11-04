# REM2 Registry Index

`registry/index.json` is the official plugin catalog consumed by the REM2 Host
registry client. It is generated from each plugin's `plugin.json` and the
matching GitHub Release; it is never edited by hand.

## Location

| Item | Value |
| --- | --- |
| Repository file | [`registry/index.json`](../registry/index.json) |
| Stable public URL | `https://raw.githubusercontent.com/kino14910/REM2-plugins/main/registry/index.json` |
| Media type | `application/json; charset=utf-8` |
| Schema version | `1` |

The raw URL points at `main`. The file is committed by the release workflow
immediately after the release asset exists, so a published index entry always
references a downloadable, already-published release.

## Schema

```json
{
  "schemaVersion": 1,
  "generatedAt": "2026-11-04T06:23:29.227Z",
  "repository": "https://github.com/kino14910/REM2-plugins",
  "plugins": [
    {
      "id": "com.rem2.theme-switcher",
      "name": "Theme Switcher",
      "description": "Light/dark/system theme catalog plus a form panel for mode and accent preferences",
      "author": "rem2-plugins",
      "tags": ["ui", "theme", "settings"],
      "versions": [
        {
          "version": "1.0.0",
          "tag": "theme-switcher-v1.0.0",
          "publishedAt": "2026-10-31T03:53:49.000Z",
          "assetName": "theme-switcher-1.0.0.zip",
          "downloadUrl": "https://github.com/kino14910/REM2-plugins/releases/download/theme-switcher-v1.0.0/theme-switcher-1.0.0.zip",
          "sha256": "4f2e45d7e41b2bab5bdfecac3d2421fc59b035d5fdc97b412e7c028a1b40d365",
          "sizeBytes": 5554,
          "compatibility": {
            "minKernel": "^1.0.0",
            "contractVersion": "1"
          },
          "requires": ["ui.theme", "ui.panel", "ui.route"]
        }
      ]
    }
  ]
}
```

### Top level

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `schemaVersion` | integer | yes | Always `1` for this schema. A client must reject an index whose value it does not implement. |
| `generatedAt` | string | yes | UTC ISO-8601 timestamp of the generation run. Used for cache diagnostics; never for version comparison. |
| `repository` | string | yes | Canonical `https://github.com/<owner>/<repo>` URL of the official plugin repository. |
| `plugins` | array | yes | Plugin entries, sorted by `id` ascending (Codepoint order). |

### Plugin entry

| Field | Type | Required | Source |
| --- | --- | --- | --- |
| `id` | string | yes | `plugin.json` → `id` (reverse-DNS, lowercase). Unique across the index. |
| `name` | string | yes | `plugin.json` → `name`. |
| `description` | string | yes | `plugin.json` → `description` (required for official plugins). |
| `author` | string | yes | `plugin.json` → `author` (required for official plugins). |
| `tags` | string[] | yes | `plugin.json` → `tags`; `[]` when absent. |
| `homepage` | string | no | `plugin.json` → `homepage` when present. The repository-level address is the top-level `repository` field. |
| `icon` | string | no | `plugin.json` → `icon` when present. |
| `versions` | array | yes | Installable versions, newest first. See below. |

### Version entry

| Field | Type | Required | Source |
| --- | --- | --- | --- |
| `version` | string | yes | `plugin.json` → `version` (semver). Must equal the release tag's version. |
| `tag` | string | yes | Git tag of the release: `<plugin-directory>-v<version>`. |
| `publishedAt` | string | yes | GitHub Release `published_at`, normalized to UTC ISO-8601. |
| `assetName` | string | yes | Name of the release `.zip` asset: `<plugin-directory>-<version>.zip`. |
| `downloadUrl` | string | yes | `browser_download_url` of that asset (HTTPS, `github.com`). |
| `sha256` | string | yes | SHA-256 of the published ZIP from GitHub's asset `digest`, or from the release's `.sha256` sidecar when GitHub has no digest. 64 lowercase hex characters. |
| `sizeBytes` | integer | yes | Published asset size in bytes. |
| `compatibility.minKernel` | string | yes | `plugin.json` → `compatibility.minKernel` (semver range). |
| `compatibility.maxKernel` | string | no | `plugin.json` → `compatibility.maxKernel` (exact semver, exclusive upper bound). |
| `compatibility.contractVersion` | string | yes | `plugin.json` → `compatibility.contractVersion`. |
| `requires` | string[] | yes | `plugin.json` → `requires`; `[]` when absent. Capability names the host must grant after install. |

## Generation rules

`scripts/generate-registry.mjs` implements these rules:

1. **Discovery.** A plugin is a top-level directory containing `plugin.json`
   (dot directories and tooling/build directories such as `scripts`,
   `registry`, `tests`, `docs`, `node_modules`, `dist-packages` are ignored).
   An invalid manifest, an unknown field, a duplicate `id`, or a malformed
   compatibility block fails the whole run; plugins are never skipped silently.
2. **Release lookup.** For each plugin the expected release is the tag
   `<plugin-directory>-v<manifest.version>`, with exactly one `.zip` asset
   `<plugin-directory>-<manifest.version>.zip`. Drafts and prereleases are not
   stable releases. The release workflow rejects semver prerelease tags
   (`<x.y.z-beta...>`) before creating anything, so the official catalog only
   contains stable versions.
3. **Integrity.** `sha256` and `sizeBytes` always come from GitHub Release
   metadata. In CI the local ZIP that was just uploaded is also passed via
   `--verify-asset`; a digest or size mismatch aborts the run before the index
   is written.
4. **One version per plugin.** For a released manifest version the index
   publishes exactly that version. Older releases are not enumerated because
   the repository keeps a single manifest per plugin and the host
   install/update flow resolves one installable artifact. The `versions` array
   models per-version metadata, so adding more versions later is a
   non-breaking addition.
5. **Unreleased manifest versions.** If `main` declares a version whose release
   does not exist yet, the previously published entry is kept and a warning is
   emitted. This keeps unrelated plugin releases from failing while a version
   bump awaits its tag. With no previous entry the run fails.
6. **Removal.** Entries are derived from current plugin directories only, so
   deleting a plugin directory removes it from the next index.
7. **Stable output.** Plugin entries are sorted by `id`, versions by semver
   descending, keys are emitted in a fixed order, and `--generated-at` accepts
   a fixed timestamp. The same inputs therefore produce byte-identical output.

The generator only uses Node.js built-ins (`fetch`, `node:fs`,
`node:crypto`) and requires Node.js 20 or newer.

## Host behavior contract

A registry client in REM2 Host should:

1. Fetch the stable URL above with `Accept: application/json`; require
   `schemaVersion === 1` and reject unknown versions instead of guessing.
2. Ignore fields it does not know, so future additive fields remain safe.
3. Apply compatibility using the kernel's existing semver rules:
   `minKernel` is a range (e.g. `^1.0.0`), `maxKernel` is an exclusive upper
   bound, and a `contractVersion` whose major differs from the host contract
   major is incompatible. Plugins that cannot run on this kernel should be
   hidden or marked incompatible, not installed.
4. Treat `versions[0]` as the current stable version (the array is sorted
   newest first). Compare it with the installed version using semver to
   decide whether an update is available.
5. Install and update through the existing remote-install path, passing the
   entry's `downloadUrl` and `sha256`. The host already accepts
   `https://github.com/<owner>/<repo>/releases/download/<tag>/<asset>.zip`
   sources and must verify the downloaded bytes against `sha256` before
   extraction.
6. Never derive trust from `sha256`: it proves integrity, not publisher
   identity.

Suggested host DTOs (not implemented in this repository):

```ts
interface RegistryIndexDto {
  schemaVersion: 1
  generatedAt: string
  repository: string
  plugins: RegistryPluginDto[]
}

interface RegistryPluginDto {
  id: string
  name: string
  description: string
  author: string
  tags: string[]
  homepage?: string
  icon?: string
  versions: RegistryVersionDto[]
}

interface RegistryVersionDto {
  version: string
  tag: string
  publishedAt: string
  assetName: string
  downloadUrl: string
  sha256: string
  sizeBytes: number
  compatibility: { minKernel: string; maxKernel?: string; contractVersion: string }
  requires: string[]
}
```

Minimal host surface to implement:

| Piece | Contract |
| --- | --- |
| Registry fetch | Host process GETs the stable URL, validates `schemaVersion`, then maps to the DTO above. Fetching in the host (not the renderer) keeps the HTTPS allowlist and CSP in one place; `raw.githubusercontent.com` is the metadata host and is separate from the GitHub release-asset download allowlist. |
| Market list IPC | A read-only `plugin.registry.list` (or equivalent) returning compatibility-filtered entries. No plugin code is executed to build the list. |
| Install | Reuse the existing `plugin.installFromRemote` handler with `{ operationId, url: downloadUrl, sha256, capabilities: requires }`; the handler already rejects non-HTTPS/non-allowlisted sources and verifies the digest before extraction. |
| Update check | Compare the installed version with `versions[0].version` using semver; reuse the existing update flow with `versions[0].downloadUrl` and `versions[0].sha256`. |
| Compatibility | Reuse the kernel `satisfies` / `withinRange` semantics rather than duplicating semver parsing in the client. |

## Caching

`raw.githubusercontent.com` serves the file with a short cache (typically a
few minutes). Clients may send conditional requests; `generatedAt` changes on
every publish run, so the index itself is the cache key. The contents only
change when a release is published, a plugin is added or removed, or metadata
is regenerated.

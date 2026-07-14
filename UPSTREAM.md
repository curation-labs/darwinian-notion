# Upstream Provenance

This Card was seeded from `@leeminseung/notion@0.1.0` and is maintained as a
first-party Darwinian Card at:

`https://github.com/curation-labs/darwinian-notion`

## Upstream Source

- Repository: `https://github.com/leeminseung/notion`
- Tag: `v0.1.0`
- Commit: `11e4ce4a3945c294f1a37360dec32c11fb231cec`
- Darwinian package: `@leeminseung/notion@0.1.0`

The upstream Card manifest, MCP declaration, six skills, examples, references,
and all per-skill license files were copied without omission. The inherited
license files remain beside their original skills. The root `LICENSE` records
the Apache-2.0 license declared by the upstream Card manifest.

## First-Party Changes

- Renamed the Card to `@darwinian/notion` and started its release line at
  `1.0.0`.
- Raised the supported Darwinian Worker CLI contract to `0.9.0`.
- Made page mutation guidance detect whether the installed `ntn` exposes
  `pages edit` or `pages update` before choosing a command.
- Added executable source-contract tests.

No credential, OAuth grant, Notion token, or local CLI state is included.

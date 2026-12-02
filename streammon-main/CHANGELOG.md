# Changelog

All notable changes to this project are documented in this file. The format is
based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the
project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed
- Rebranded the application from StreamMon to **Faeryn** (fork of
  [darthnorse/streammon](https://github.com/darthnorse/streammon)).
  - New Faeryn wordmark in the sidebar, mobile header, login and setup screens
    (black variant in light mode, color variant in dark mode).
  - New favicons, Apple touch icon and Android/PWA icons; web manifest and page
    title renamed. Icon URLs carry a `?v=faeryn1` cache-busting query.
  - Accent / theme color changed from cyan `#00e5ff` to brand pink `#ff16a5`
    (`#d6008a` for the dim variant); first chart palette color follows suit.
  - User-visible text renamed: UI copy, placeholders, notification titles and
    footers (Discord, Pushover, Ntfy), startup log line, OpenAPI docs, and the
    product name reported to Plex, Emby and Jellyfin.
  - Update checker, README, OpenAPI contact and Docker image now point at
    `lueroux/faeryn-dash` (`ghcr.io/lueroux/faeryn-dash`).

### Fixed
- `ListExclusions` and `ListExcludedCandidatesForRule` now break `excluded_at`
  ties by insertion order (`e.id DESC`). Identical timestamps used to sort
  arbitrarily on machines with coarse wall-clock granularity (e.g. Windows).
- `TestDeleteStaleLibraryItemsKeepsFresh` no longer depends on sub-millisecond
  wall-clock resolution; it backdates the stale item explicitly.

### Unchanged (backward compatibility)
- Internal identifiers keep the `streammon` name so existing installs keep
  working: Go module path, binary and `cmd/streammon`, Docker user, default
  database file `streammon.db`, `streammon_session` cookie, browser
  localStorage keys, Plex client identifiers and Emby/Jellyfin `DeviceId`.

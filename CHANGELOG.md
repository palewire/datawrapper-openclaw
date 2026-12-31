# Changelog

All notable changes are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project follows
[Semantic Versioning](https://semver.org/).

## [1.0.0]

The plugin now connects to Datawrapper's own server for AI assistants. Earlier
versions ran [datawrapper-mcp](https://github.com/palewire/datawrapper-mcp), a
Python program that is now retired.

### Added

- A reminder to look at the picture each time the assistant makes or changes a
  chart.

### Changed

- You sign in to Datawrapper instead of saving an API token. Everyone who updates
  has to sign in once.
- You no longer need `uv` or Python.
- The tools are Datawrapper's own and have new names. For example,
  `create_chart` is now `create_visualization`.
- The guide for the assistant is rewritten for the new tools.
- The plugin needs OpenClaw 2026.12.18 or later.

### Removed

- Saving images and PDFs, searching for charts, using folders, and copying or
  deleting charts. Datawrapper's server doesn't offer these.
- Reading data from a file on the computer where OpenClaw runs.

# AGENTS.md

This repository is one OpenClaw plugin, `datawrapper-mcp`, with the skill it
bundles. It connects OpenClaw to Datawrapper's own server. Read this file before
changing anything.

## Layout

- `openclaw.plugin.json` is the plugin. Its `mcpServers` entry points to
  Datawrapper's server and asks for a sign-in. It is written by hand.
- `skills/datawrapper-mcp/SKILL.md` is the guide the assistant reads. It is text
  only and is shown only when the plugin is enabled.
- `index.js` adds a reminder to the results of the two tools that change a chart.
  In testing, assistants often skipped the guide and said a chart was right
  without looking at it.
  The exact line of code in it matters. A looser wording was often ignored, so
  test any change on a real assistant. OpenClaw supports this for its `openclaw`,
  `codex` and `agentsapi` runtimes, but not for `claude-cli`.
- `test/plugin.test.js` checks the settings.
- `assets/icon.png` is the listing's icon.

## Rules

- Keep the package name and plugin id `datawrapper-mcp`. ClawHub refuses a new
  version if the id or the kind of plugin changes.
- Keep the server name `datawrapper`. It is the start of every tool's name.
- Don't copy Datawrapper's own instructions into the skill. Its server already
  sends them. The skill is for judgment: checking the work, asking first and
  being honest about limits.
- Before you name a tool in the skill, check that Datawrapper's server has it.
- Never add an API token, a header or a command to the server entry. People sign
  in instead.
- Never ask for access to conversations. OpenClaw requires it for adding to the
  assistant's instructions, so the reminder goes on tool results instead.
- Keep it free of runtime dependencies. Adding code or a tool needs a reason.
- Keep this repository free of any employer or customer names.
- Write plain language in the skill and the docs.
- Tests never touch the network or an account.

## Commands

- `npm ci --ignore-scripts` installs the locked tools.
- `npm run check` validates the plugin and runs the tests. Run it before opening
  a pull request.

## Trying it in OpenClaw

Tests can't show that signing in works. After changing the server entry, install
the folder in an OpenClaw you can break, then start a sign-in:

```sh
openclaw plugins install . --force --accept-capabilities
openclaw mcp login datawrapper
```

It should print a link to `mcp.datawrapper.de`. A person approves it, never an
agent.

## Workflows and releasing

- Pin every action to a commit, and pin ClawHub's reusable workflow to an exact
  commit. Review the diff before moving a pin.
- Publishing needs the `CLAWHUB_TOKEN` repository secret. Do not create, read,
  print or rotate it. A person does that. See `RELEASING.md`.
- Set `openclaw.compat.pluginApi` and `openclaw.install.minHostVersion` to the
  oldest OpenClaw version you tested, and `openclaw.build.openclawVersion` to the
  version of the `openclaw` dev dependency.
- Never push a version tag or publish without explicit human approval.

# Datawrapper for OpenClaw

[![CI](https://github.com/palewire/datawrapper-openclaw/actions/workflows/ci.yaml/badge.svg)](https://github.com/palewire/datawrapper-openclaw/actions/workflows/ci.yaml)

An [OpenClaw](https://openclaw.ai) plugin that lets your assistant make and edit [Datawrapper](https://www.datawrapper.de) charts, maps and tables in your own account.

It connects OpenClaw to [Datawrapper's own server for AI assistants](https://www.datawrapper.de/docs/connecting-datawrapper-to-ai-assistants), and adds two things: a short guide that tells the assistant to ask before it makes anything public, and a reminder to look at each chart after changing it. Datawrapper runs the tools, so new ones appear without an update to this plugin.

This plugin is unofficial and is not affiliated with Datawrapper.

## Install

You need OpenClaw 2026.12.18 or later and a Datawrapper account.

```bash
openclaw plugins install clawhub:@palewire/datawrapper-mcp
```

On a server without a screen, add `--accept-capabilities`.

## Sign in

In OpenClaw's settings, open the Datawrapper plugin's page and choose **Accounts**, then **Sign in**. Or run this on the computer where OpenClaw runs:

```bash
openclaw mcp login datawrapper
```

Open the link it prints and approve access. If your browser is on another computer, the last page may not load. Copy its full address and finish with:

```bash
openclaw mcp login datawrapper --callback-url '<address>'
```

Everyone who can talk to your assistant will use the account you sign in with.

## Let your assistant see the guide

If your OpenClaw settings list the skills your assistant may use, in `agents.defaults.skills` or for one agent, add `datawrapper-mcp` to that list. Without it, the tools work but the assistant never sees the guide. To check, run:

```bash
openclaw skills info datawrapper-mcp
```

It should say **Visible to model: yes**.

An assistant with many skills may see only their names, so it can miss the guide or try to open a chart link in a web browser. If that happens, add this line to the `AGENTS.md` file in your assistant's workspace:

```text
For Datawrapper charts, maps, tables and any app.datawrapper.de link, read the datawrapper-mcp skill, then use its datawrapper__ tools, never the browser.
```

## Try it

- "Make a bar chart in Datawrapper from the numbers I paste next."
- "Make a Datawrapper map of these places."
- "Change the title and colors of the Datawrapper chart I link to next."

New charts are private drafts. The guide tells the assistant to publish only when you ask. To block publishing completely, add `datawrapper__publish_visualization` to `tools.deny` in your OpenClaw settings file.

## What it can see

The plugin adds its reminder to the results of two Datawrapper tools, the ones that create and edit charts. It asks for no other access, and it can't read your conversations.

OpenClaw can't add the reminder when it runs Claude through the Claude command-line program. In testing, an assistant set up that way looked at its charts without being reminded.

## What it can't do

Datawrapper's server can't save image or PDF files, search for old charts, sort charts into folders, or copy or delete a chart. You can do all of that at [app.datawrapper.de](https://app.datawrapper.de).

## Updating from version 0.5 or earlier

Those versions ran [datawrapper-mcp](https://github.com/palewire/datawrapper-mcp), a separate Python program that is now retired. Version 1.0 uses Datawrapper's server instead.

- Sign in once, as described above.
- You no longer need `uv` or the `DATAWRAPPER_ACCESS_TOKEN` secret, unless something else uses them.
- The tools have new names, so update any rules that mention the old ones.
- The features listed under [What it can't do](#what-it-cant-do) are gone.

## Develop

```bash
npm ci --ignore-scripts
npm run check
```

The plugin is mostly settings. See [AGENTS.md](AGENTS.md) for how it fits together and [RELEASING.md](RELEASING.md) for how a release works.

## License

MIT. See [LICENSE](LICENSE).

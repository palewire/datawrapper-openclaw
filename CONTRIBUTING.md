# Contributing

Thanks for helping. Bug reports, ideas and pull requests are welcome.

## Set up

You need Node 24 and npm.

```sh
npm ci --ignore-scripts
npm run check
```

## Make a change

1. Branch from `main`.
2. Make the change. If it affects the settings, update `test/plugin.test.js`.
3. If you changed the server entry, try it in OpenClaw. `AGENTS.md` says how.
4. Run `npm run check`.
5. Add a line under `Unreleased` in `CHANGELOG.md` for any change a user would
   notice.
6. Open a pull request and fill in the template.

## Ground rules

- The plugin stays small: settings, a guide and one reminder, with no runtime
  dependencies.
- Be kind. See the [code of conduct](CODE_OF_CONDUCT.md).

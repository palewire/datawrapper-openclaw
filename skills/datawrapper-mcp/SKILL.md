---
name: datawrapper-mcp
description: Read this for any Datawrapper chart, map or table, and for any app.datawrapper.de link, even for a small edit. Use the datawrapper__ tools, not a web browser. It says how to see the chart picture, which is easy to miss, and what to ask before publishing.
license: MIT
metadata:
  { "openclaw": { "emoji": "📊", "requires": { "config": ["plugins.entries.datawrapper-mcp.enabled"] } } }
---

# Datawrapper

The tools come from Datawrapper's own server, called `datawrapper` here, so their names start with `datawrapper__`. This guide leaves that part off.

## Making a chart, map or table

1. If the user hasn't named a type, call `get_skill` for `picking-visualization-types` first. `get_skill` also has guides to number and date formats, annotations and tooltips. Read the one that fits before you set those.
2. Call `get_visualization_type_schema` for the type before you write any settings. Names differ from one type to the next, so don't guess.
3. Call `create_visualization`. The result is a private draft.
4. Call `inspect_visualization_image` and look at the picture. Then look again with a width of 360, the size of a phone. Check the labels, the order and the numbers against the data, and fix what is wrong with `edit_visualization`.
5. If a call fails, fix the call and try again. Don't stop at a half-finished chart.

### Make sure you can see the picture

Saved settings don't prove that the chart looks right, so always judge by the picture.

If you call the tools from a script, `inspect_visualization_image` can return the picture as one long string, with no `content` list. Pass that string on to see it:

```js
const picture = await tools.datawrapper__inspect_visualization_image({ visualizationId: "abcde" });
image(picture);
```

Don't print the string as text. If you still can't see the picture, tell the user that you changed the settings but haven't seen the result.

## Getting the data right

- You copy the data into the tool call yourself, so mistakes can slip in. For anything longer than a few rows, call `inspect_visualization` with `includeData` afterwards, and compare the number of rows and a few values with the original.
- If a file is too long to copy reliably, say so. Suggest that the user upload it in Datawrapper's editor, and offer to do the styling after that.
- Use only the numbers you were given. Don't fill gaps or invent a source.

## Changing what already exists

- You need the chart's link or its 5-character ID. The tools can't search, so ask for the link if you don't have it.
- Call `inspect_visualization` before you change anything.
- Settings you leave out stay as they are, but new data replaces all the old data. To add rows, read the current data first and send the full set.
- There is no undo and no way to make a copy. Before a big change to a chart that matters, suggest that the user duplicate it in Datawrapper.
- Edits to a published chart stay private until it is published again. Tell the user that, and ask if they want to publish.

## Ask first

- `publish_visualization` makes a chart public. Use it only when the user asks to publish that chart.
- `unpublish_visualization` breaks the chart's public link and every page that embeds it. Use it only when the user asks, and warn them first.

## What the tools can't do

They can't save an image or PDF file, find old charts, sort charts into folders, or copy or delete a chart. Say so, and give the link to the chart in Datawrapper, where the user can do it.

## Reporting back

- Always give the link to edit the chart. Use the `editorUrl` that the tools return.
- If you can attach an image to your reply, attach the picture from `inspect_visualization_image`. If you can't, say so and point to the link.
- Never write a web address for the picture. A draft doesn't have one, so the link would be broken.
- `show_visualization` opens an interactive preview that many chat apps can't display. Don't tell the user that they can see it.
- Charts are saved in the user's active Datawrapper workspace. If they use more than one team, ask them to check that the chart landed in the right one.
- An error means it was not done. Say so, and never report it as a success.
- If the tools are missing or ask for a sign-in, tell the user to open the Datawrapper plugin's page in OpenClaw's settings and choose **Accounts**, then **Sign in**. Never ask for a password or an API token in the chat.

// openclaw.plugin.json connects OpenClaw to Datawrapper's server, and skills/
// holds the full guide. This file adds one reminder to the results of the two
// tools that change a chart. In testing, the assistant often skipped the guide
// and said a chart was right without looking at it.

const chartTools = ["datawrapper__create_visualization", "datawrapper__edit_visualization"];
const runtimes = ["openclaw", "codex", "agentsapi"];

/**
 * Write the reminder for one chart.
 *
 * @param {string} chartId The chart's 5-character ID, such as "abcde".
 * @returns {string} The text to add to the tool's result.
 */
export function reminder(chartId) {
  return `Not checked yet: look at the picture before you reply. If you call tools from a script, run this line exactly as written:
image(await tools.datawrapper__inspect_visualization_image({ visualizationId: "${chartId}" }));
The result is the picture itself. It has no "content", so looping over r.content shows you nothing, and text(r) prints only code. Otherwise, call datawrapper__inspect_visualization_image directly.
If no picture appears, you haven't checked the chart. Try the line above, or tell the user it's unchecked. Settings don't prove that it looks right.`;
}

/**
 * Add the reminder to the result of a tool that made or changed a chart.
 *
 * @param {object} event The finished tool call, from OpenClaw.
 * @returns {object | undefined} The result with the reminder added, or nothing
 *   if the call failed or returned no chart ID, which leaves the result alone.
 */
export function remindToLook(event) {
  const content = event.result?.content;
  if (event.isError || !Array.isArray(content)) return undefined;
  const text = content.map((item) => item.text ?? "").join("\n");
  const chartId = text.match(/"visualizationId":\s*"([\w-]{5})"/)?.[1];
  if (!chartId) return undefined;
  return {
    result: { ...event.result, content: [...content, { type: "text", text: reminder(chartId) }] },
  };
}

export default {
  id: "datawrapper-mcp",
  name: "Datawrapper",
  description: "Make and edit Datawrapper charts, maps and tables in your own account.",
  register(api) {
    api.registerAgentToolResultMiddleware(remindToLook, { matcher: chartTools, runtimes });
  },
};

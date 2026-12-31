import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import entry, { reminder, remindToLook } from "../index.js";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const manifest = readJson("../openclaw.plugin.json");
const pkg = readJson("../package.json");
const skill = readFileSync(new URL("../skills/datawrapper-mcp/SKILL.md", import.meta.url), "utf8");

test("keeps the names the ClawHub listing is registered under", () => {
  assert.equal(pkg.name, "datawrapper-mcp");
  assert.equal(manifest.id, "datawrapper-mcp");
  assert.equal(entry.id, manifest.id);
});

test("uses the same version and description everywhere", () => {
  assert.equal(manifest.version, pkg.version);
  assert.equal(manifest.description, pkg.description);
  assert.equal(entry.description, pkg.description);
});

test("connects only to Datawrapper, by signing in", () => {
  assert.deepEqual(Object.keys(manifest.mcpServers), ["datawrapper"]);
  const server = manifest.mcpServers.datawrapper;
  assert.equal(server.url, "https://mcp.datawrapper.de/mcp");
  assert.equal(server.auth, "oauth");
  assert.equal(server.headers, undefined);
  assert.equal(server.command, undefined);
});

test("the guide is tied to this plugin and its server", () => {
  assert.match(skill, /^name: datawrapper-mcp$/m);
  assert.match(skill, /plugins\.entries\.datawrapper-mcp\.enabled/);
  assert.match(skill, /`datawrapper__`/);
});

const chartResult = { content: [{ type: "text", text: '{"visualizationId":"abcde"}' }] };

test("adds the reminder after a chart is made or changed", () => {
  const { result } = remindToLook({ result: chartResult });
  assert.deepEqual(result.content, [
    ...chartResult.content,
    { type: "text", text: reminder("abcde") },
  ]);
  assert.match(reminder("abcde"), /visualizationId: "abcde"/);
});

test("leaves failed calls and results without a chart alone", () => {
  assert.equal(remindToLook({ isError: true, result: chartResult }), undefined);
  assert.equal(remindToLook({ result: { content: [{ type: "text", text: "Sign in" }] } }), undefined);
  assert.equal(remindToLook({ result: {} }), undefined);
});

test("sees only the results of the two tools that change a chart", () => {
  const calls = [];
  // Any other request to OpenClaw, such as reading conversations, fails here.
  entry.register({ registerAgentToolResultMiddleware: (...args) => calls.push(args) });
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], remindToLook);
  assert.deepEqual(calls[0][1].matcher, [
    "datawrapper__create_visualization",
    "datawrapper__edit_visualization",
  ]);
  assert.deepEqual(calls[0][1].runtimes, manifest.contracts.agentToolResultMiddleware);
});

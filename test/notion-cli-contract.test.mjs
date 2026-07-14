import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function text(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

test("manifest declares the first-party 1.0.0 contract", async () => {
  const manifest = JSON.parse(await text("card.json"));

  assert.equal(manifest.name, "@darwinian/notion");
  assert.equal(manifest.version, "1.0.0");
  assert.equal(manifest.harness.minVersion, "0.9.0");
  assert.equal(manifest.lastValidatedWith, "0.9.0");
});

test("official hosted MCP uses OAuth without embedded credentials", async () => {
  const manifest = JSON.parse(await text("card.json"));
  const server = JSON.parse(await text("mcp-servers/notion.json"));

  for (const candidate of [manifest.servers.notion, server]) {
    assert.equal(candidate.transport, "http");
    assert.equal(candidate.url, "https://mcp.notion.com/mcp");
    assert.equal(candidate.auth, "oauth");
    assert.equal(candidate.headers, undefined);
  }
});

test("page mutation guidance feature-detects the installed CLI verb", async () => {
  const skill = await text("skills/notion-cli/SKILL.md");

  assert.match(skill, /ntn pages --help/);
  assert.match(skill, /if `edit` is available/i);
  assert.match(skill, /otherwise, if `update` is available/i);
  assert.match(skill, /if neither command is available, stop/i);
  assert.doesNotMatch(skill, /Prefer `ntn pages create` \/ `ntn pages update`/);
});

test("upstream provenance and all inherited licenses are retained", async () => {
  const requiredFiles = [
    "LICENSE",
    "UPSTREAM.md",
    "skills/notion-cli/LICENSE.md",
    "skills/notion-knowledge-capture/LICENSE.txt",
    "skills/notion-meeting-intelligence/LICENSE.txt",
    "skills/notion-research-documentation/LICENSE.txt",
    "skills/notion-spec-to-implementation/LICENSE.txt",
  ];

  await Promise.all(requiredFiles.map((relativePath) => access(path.join(root, relativePath))));

  const upstream = await text("UPSTREAM.md");
  assert.match(upstream, /@leeminseung\/notion@0\.1\.0/);
  assert.match(upstream, /https:\/\/github\.com\/leeminseung\/notion/);
  assert.match(upstream, /11e4ce4a3945c294f1a37360dec32c11fb231cec/);
  assert.match(upstream, /https:\/\/github\.com\/curation-labs\/darwinian-notion/);
});

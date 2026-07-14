---
name: notion-authoring
description: Use when creating or editing Notion pages and databases, so the result is well-structured, safe to write, and matches the workspace. Covers picking the MCP vs CLI surface, formatting with restraint, safe edit mechanics (targeted updates, image-page and multi-line gotchas), database queries, and writing discipline for shared docs.
---

# Notion Authoring

## Overview

Mechanics live in the `notion-cli` skill (the `ntn` command) and in this card's hosted Notion MCP. This skill is the judgment layer: how to structure a page, how to edit it without breaking it, how to query a database, and how to write prose that reads as intentional in a shared workspace. Read the relevant section before writing into Notion.

## Pick the surface — MCP or CLI

- **Hosted Notion MCP** (this card): conversational read and update of pages, querying databases, comments. The default for normal page and database work.
- **`ntn` CLI** (`notion-cli` skill): the full API surface — raw endpoints (`ntn api`), file uploads (`ntn files`), workers (`ntn workers`), and scripted or bulk work. Reach for it when the MCP cannot express the call.

## Format with restraint

Use Notion's native blocks to give a page structure, not decoration.

- **Callouts** are structural anchors (a summary, a status, a list of artifacts), not a way to mark a paragraph as important.
- **Colored headers**: max depth H2 to H3 (the page title is the only H1). Color a header only when color helps the reader scan or group, and keep color semantically consistent within the page.
- **Columns** sparingly: before and after comparisons, a diagram with its caption, a row of short status callouts.
- Default to vertical flow and neutral headers. A page should feel structured, not loud.
- Anti-patterns: every header a different color (the parade effect), a wall of text with no structure, an H1 in the body, decorative color that carries no meaning.

## Edit safely (the gotchas that bite)

The MCP edits a page through the `notion-update-page` tool. Its `command` parameter picks the edit mode — these are commands of that one tool, not separate tools:

- **Targeted edits first** — `command: "update_content"` with a `content_updates` array of `{old_str, new_str}` (add `replace_all_matches: true` to hit every occurrence). Search and replace the smallest region instead of rewriting the page.
- **Append or prepend** — `command: "insert_content"` with `position: {type: "start"}` or `{type: "end"}`. Lighter than a full rewrite when you only add a section.
- **Whole-page rewrite is the last resort** — `command: "replace_content"` with the full page in the top-level `new_str`.
- **Image pages take `update_content` only**: a full `replace_content` on a page that holds uploaded images breaks the signed image URLs and the images vanish. Always search and replace on image-bearing pages.
- **`replace_content` multi-line is fine** when `new_str` uses real newlines, not the literal characters backslash-n. Use it only on pages without uploaded images.
- **Verify after every edit**: re-fetch and confirm the change landed and nothing else moved.

## Query databases

- Use `notion-query-data-sources` in SQL mode. First run `notion-fetch` on the database URL to get its schema and the data source's `collection://…` URL, then write SQL using that `collection://…` URL as the table name.
- Checkboxes use `__YES__` and `__NO__`. Properties named `id` or `url` need the `userDefined:` prefix when writing.
- To reuse an existing view's filters and sorts, use view mode with the view URL.

## Write for a shared workspace

- **Translate internal jargon**: a shared doc uses descriptive terms, not insider codenames. A reader outside your head should be able to follow it.
- **Match the page's conventions**: its existing language, heading style, and timezone win over yours.
- **Avoid the AI-fingerprint tells** in polished prose: no em dashes, no semicolons, no mid-sentence colons (colons are fine in callouts, labels, and specs), and none of the AI-darling vocabulary (delve, leverage, robust, comprehensive, and the like). Restructure into plain sentences.

## Enhanced-markdown reference

When creating or updating page content, the tools accept Notion-flavored markdown: standard markdown plus XML-like tags for Notion blocks. For the common blocks — callouts, colored headers, equations (KaTeX), columns, code, toggles, tables, to-dos, mentions, and the escaping rules — see `reference/enhanced-markdown.md` in this skill. For the full, authoritative grammar (and any block not in the cheat sheet), read the MCP resource `notion://docs/enhanced-markdown-spec` through your client's resource-reading interface (in Claude Code, the resource picker). Do NOT pass that URI to `notion-fetch` or any URL fetcher — the MCP forbids it and the call fails.

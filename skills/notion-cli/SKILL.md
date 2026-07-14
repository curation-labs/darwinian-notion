---
name: notion-cli
description: Use the Notion CLI (`ntn`) for full Notion API access — call any public API endpoint, create and query pages and databases, upload files, and manage Notion workers. Use when the hosted Notion MCP is not enough (raw API, file uploads, workers, scripted or bulk work) or when the user names the `ntn` command.
---

# Notion CLI (`ntn`)

> Adapted from Notion Labs' official `notion-cli` skill (MIT, © 2026 Notion Labs, Inc.) — see `LICENSE.md`. This skill pairs with the card's hosted Notion MCP: use the MCP for conversational page and database read/update, and use `ntn` for the full API surface, file uploads, and workers.

## Look things up before answering

The CLI is self-documenting. Always prefer running these over guessing syntax or relying on memorized knowledge:

- `ntn api ls` — list every public API endpoint.
- `ntn api <path> --help` — show methods, doc links, and usage for an endpoint.
- `ntn api <path> --docs` — print the full official docs for an endpoint.
- `ntn api <path> --spec` — print a reduced OpenAPI fragment (request/response schemas).
- `ntn pages get <page-id>` — retrieve a page as Markdown. Use this to read page content.
- `ntn pages --help` — detect the page mutation verb exposed by this installed CLI.
- `ntn <command> --help` — help for any command or subcommand.

## Install

```bash
curl -fsSL https://ntn.dev | bash
```

## Authentication

- The CLI automatically uses `NOTION_API_TOKEN` when it is set. Check it first; if it is set, prefer it over telling the user to run `ntn login`.
- `ntn login` / `ntn logout` — log the CLI in or out (only if not using `NOTION_API_TOKEN`). `ntn login` requires visiting a URL in a browser.
- Never ask the user to paste the token into chat. It lives in the environment. If your runtime injects `NOTION_API_TOKEN` from a secret store, the CLI uses it automatically. Otherwise run `ntn login`.

## `ntn api`

Run `ntn api --help` for full syntax. Quick summary:

```bash
# GET with query param
ntn api v1/users page_size==100

# POST with inline body fields
ntn api v1/pages parent[page_id]=abc123

# POST with JSON body
ntn api v1/pages -d '{"parent":{"page_id":"abc123"}}'
```

The method is inferred (GET by default, POST when a body is present). Override with `-X METHOD`.

### Markdown for pages and comments

Prefer `ntn pages create` for new Markdown pages. Before editing an existing
page, run `ntn pages --help`: if `edit` is available, use
`ntn pages edit <page-id>`; otherwise, if `update` is available, use
`ntn pages update <page-id>`. If neither command is available, stop and report
that the installed CLI does not expose a supported Markdown page mutation
command. Do not guess from web documentation because the installed binary and
published reference may temporarily differ.

Use the `markdown` field when creating or updating comments via `ntn api`.

```bash
# Comment with markdown
ntn api v1/comments -d '{"parent":{"page_id":"abc123"},"markdown":"Here is a [link](https://example.com) and **bold text**."}'

# Page with markdown body
ntn pages create --parent page:abc123 --content '## Heading\n\nSome *formatted* content.'
```

The `markdown` field supports inline formatting (bold, italic, code, links). Fall back to `rich_text` only for features Markdown cannot express (mentions, custom emoji, colors).

## `ntn files`

Convenience wrapper around the File Uploads API.

```bash
ntn files create < image.png
ntn files create --external-url https://example.com/photo.png
ntn files list
ntn files get <upload-id>
```

## `ntn workers`

Manage Notion workers (deploy, list, execute). Run `ntn workers --help` for subcommands.

```bash
ntn workers new my-worker        # scaffold a new project
ntn workers deploy               # deploy from current directory
ntn workers ls                   # list workers
ntn workers exec <capability>    # execute a capability
```

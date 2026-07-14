# Enhanced markdown (Notion-flavored) — syntax cheat sheet

The Notion MCP create/update tools accept enhanced markdown: standard markdown plus XML-like tags for Notion blocks. This is a quick reference for the common blocks. The canonical, always-current grammar is the MCP resource `notion://docs/enhanced-markdown-spec` — read it via your client's resource-reading interface, and do NOT pass that URI to `notion-fetch` or any URL fetcher. Public mirror of the spec: https://developers.notion.com/guides/data-apis/enhanced-markdown.

Block structure below is from the official Notion docs. Color values use the `_bg` background suffix as accepted by the hosted MCP.

## Blocks

**Callout** — can hold multiple child blocks, indented one tab deeper.
```
<callout icon="💡" color="blue_bg">
	Rich text, and child blocks indented under it.
</callout>
```

**Headings** — optional block color; H5 and H6 collapse to H4; headings take no children.
```
# Heading 1 {color="red"}
## Heading 2
### Heading 3 {color="blue_bg"}
```

**Block-level color** — append `{color="…"}` to a block's first line. Text colors are bare names (`red`, `blue`, `green`, `gray`, `pink`, `orange`, `purple`, `brown`, `yellow`); backgrounds add `_bg` (`blue_bg`, `gray_bg`, …). The full color list is in the spec.

**Equations** — KaTeX (a large subset of LaTeX).
```
Block:   $$E = mc^2$$
Inline:  $a^2 + b^2 = c^2$
```

**Columns**
```
<columns>
	<column>
		Children
	</column>
	<column>
		Children
	</column>
</columns>
```

**Code block** — set the language; do NOT escape anything inside (content is literal).
~~~
```python
print("no escaping needed in here")
```
~~~

**Toggle**
```
<details color="gray_bg">
<summary>Toggle title</summary>
	Children (indented one tab deeper)
</details>
```
Or a toggle heading: `## Heading {toggle="true"}`.

**Table**
```
<table fit-page-width="true" header-row="true">
	<colgroup><col></colgroup>
	<tr><td>Cell</td></tr>
</table>
```

**To-do / checkbox**
```
- [ ] Unchecked item {color="…"}
- [x] Checked item
```

**Mentions**
```
<mention-page url="URL">Page title</mention-page>
<mention-user url="URL">Name</mention-user>
<mention-date start="2026-06-29"/>
<mention-date start="2026-06-29" startTime="09:00" timeZone="America/Los_Angeles"/>
```

**Divider** — `---` on its own line.

## Rich text

`**bold**` · `*italic*` · `~~strikethrough~~` · `` `inline code` `` · `[text](url)` · `<span underline="true">underline</span>` · `<span color="red">colored text</span>`

## Escaping

Outside code blocks, escape these with a backslash: `\ * ~ ` $ [ ] < > { } | ^`. Inside code blocks, no escaping — content is literal.

## Nesting

Indent child blocks one tab deeper than the parent.

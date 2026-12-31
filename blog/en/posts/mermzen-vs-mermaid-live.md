---
title: MermZen vs mermaid.live
description: Compare MermZen with the official Mermaid Live Editor on hand-drawn fonts, export, embedding, AI features and updates, and see which one fits your work.
date: 2026-12-31
slug: mermzen-vs-mermaid-live
---

# MermZen vs mermaid.live

<span class="post-meta">2026-12-31 · MermZen Tutorial</span>

**Choose MermZen for hand-drawn diagrams with Chinese text and a small, focused editor. Choose the official [mermaid.live](https://mermaid.live/) for AI repair, offline use or exact image sizes.** Both are free, open source and usable without an account.

This page is published by the author of MermZen. Details about the official editor come from its [public source code](https://github.com/mermaid-js/mermaid-live-editor) as of December 29, 2026, and may change.

## Feature comparison

| | MermZen | mermaid.live |
|--|---------|--------------|
| Hand-drawn style | Yes, on by default | Yes, as a toggle |
| Chinese handwriting font | Applied automatically and embedded in exports | Not specifically documented |
| Interface language | English and Chinese | English |
| PNG and SVG export | Yes, PNG is enlarged automatically | Yes, with a chosen PNG width or height |
| Embedding | `iframe` | `iframe` or web component |
| Passing code in a link | Plain code after `?text=` | Diagram encoded in the link |
| AI features | None | AI repair, which sends the diagram to a third party |
| Offline use | No | Yes, installable as an app |
| Maintainer | Individual project | The Mermaid team |

## When to choose MermZen

- Your diagram has Chinese text and you want a handwritten look
- An AI model or script needs to build a link that opens a diagram
- You only want to write code, see the diagram and export it

## When to choose mermaid.live

- You want AI to repair code that fails to render
- You often work offline
- The image must have an exact width or height
- You need the newest Mermaid syntax. MermZen currently uses Mermaid 11.17.2, so diagrams added in later versions may not render

## Common questions

### Does the same code work in both

Both use Mermaid syntax, so you can copy your code across. Layout and colors can differ between Mermaid versions.

### Is my diagram uploaded

Both editors render in the browser. The official editor says that third-party features, such as AI repair and external image links, share the diagram with those services. A MermZen `?text=` link sends the diagram to the web server as part of the address. For private content, use the `#` link from the Share button.

Try a diagram and compare:

```
flowchart LR
    A[Need Chinese handwriting?] -->|Yes| B[MermZen]
    A -->|No| C[Need AI repair or offline use?]
    C -->|Yes| D[mermaid.live]
    C -->|No| E[Either works]
```
<a href="https://mermzen.itseric.dev/#eJxVjLEOgjAURX_lpbM4ODJIEBlMlMFNK0MDD_tCac0rwiD-u1VJjDd3OznnIQYRrxaiErFojBsrrbiH_fFiISyVBWINmSaLHkErW49MPdlrUkIUracT-gk28oDcndGWs_VBhZsg-_rpDhhvihhceNOYkIO7x2QWsl9rK7vQUlQvDQ34x9_BXObUa2QYHbe-FM8XE6Y97g" target="_blank" rel="noopener" class="try-in-editor">Try in MermZen →</a>

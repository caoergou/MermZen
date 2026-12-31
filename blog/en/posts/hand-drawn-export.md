---
title: How to Export Hand-Drawn Mermaid Diagrams
description: Turn Mermaid code into a hand-drawn PNG or SVG with MermZen, including font embedding, Chinese handwriting and which diagram types are supported.
date: 2026-12-31
slug: hand-drawn-export
---

# How to Export Hand-Drawn Mermaid Diagrams

<span class="post-meta">2026-12-31 · MermZen Tutorial</span>

**Open [MermZen](https://mermzen.itseric.dev/?lang=en), paste your Mermaid code, press `Ctrl+S`, and choose PNG or SVG.** The hand-drawn style is on by default. You do not need an account or any fonts installed.

## Steps

1. Open the editor and paste your Mermaid code on the left.
2. In the Edit menu, check that the hand-drawn style is on. You can change the font and size there.
3. Press `Ctrl+S` to pick a format, or `Ctrl+Shift+C` to copy a PNG.

Try it with this diagram:

```
flowchart LR
    A[Write it down] --> B{Is it clear?}
    B -->|Yes| C[Export image]
    B -->|Not yet| A
```
<a href="https://mermzen.itseric.dev/#eJyrVipTsjLSUUpWslJKy8kvT85ILCpR8AmKyVMAAsfo8KLMklSFzBKFlPzyvFgFXV07Badqz2KQSHJOamKRfS1EpRNIqiYytbhGwTnataIgH2hKZm5iemossrxffolCZWpJjYKjUi0A-qsluQ" target="_blank" rel="noopener" class="try-in-editor">Try in MermZen →</a>

## PNG or SVG

| Use | Format | Why |
|-----|--------|-----|
| Slides and chat | PNG | Displays everywhere |
| Web pages and docs | SVG | Stays sharp at any size |
| Further editing | Share link | Opens with the code ready to edit |

The handwriting fonts used in the diagram are embedded in the exported file, so it looks the same on a computer without them.

## Which diagrams support hand-drawn lines

Flowcharts give the most complete result. In the MermZen editor, class, state, ER, Gantt, pie, mindmap, timeline, architecture, block and Git diagrams are drawn with regular lines.

## Common questions

### Does it support Chinese handwriting

Yes. Chinese text uses the Xiaolai handwriting font. It is downloaded the first time you need it, so the first render can take a few seconds.

### Can I get this style without MermZen

Yes. Mermaid 11 includes a hand-drawn look. Add this configuration above your diagram:

```
---
config:
  look: handDrawn
---
flowchart LR
    A[Start] --> B[End]
```

The handwriting font depends on what your tool loads.

### Is my diagram uploaded when I export it

No. Rendering and export both run in your browser.

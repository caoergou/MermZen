---
title: How to Embed AI-Generated Mermaid Diagrams in a Web Page
description: Show Mermaid code from an AI model as a diagram with one link or iframe, with a prompt, code samples, privacy notes and error handling.
date: 2026-12-31
slug: embed-ai-generated-diagrams
---

# How to Embed AI-Generated Mermaid Diagrams in a Web Page

<span class="post-meta">2026-12-31 · MermZen Tutorial</span>

**URL-encode the Mermaid code, append it to `https://mermzen.itseric.dev/embed.html?text=`, and use the result as an `iframe` source.** You do not need an API key or a library.

## The shortest version

```html
<iframe
  src="https://mermzen.itseric.dev/embed.html?text=graph%20TD%3B%20A--%3EB"
  width="100%" height="400" style="border:none"></iframe>
```

To build the address in JavaScript:

```js
const code = 'flowchart LR\n  A[Question] --> B[AI writes code] --> C[Diagram]';
const url = 'https://mermzen.itseric.dev/embed.html?text=' + encodeURIComponent(code);
```

That code renders like this:

```
flowchart LR
  A[Question] --> B[AI writes code] --> C[Diagram]
```
<a href="https://mermzen.itseric.dev/#eJyrVipTsjLSUUpWslJKy8kvT85ILCpR8AmKyVNQcIwOLE0tLsnMz4tV0NW1U3CKdvRUKC_KLEktVkjOT0mFiDpHu2Qmphcl5sYq1QIAuvEYsA" target="_blank" rel="noopener" class="try-in-editor">Try in MermZen →</a>

## A prompt you can copy

```
Draw the content below as a Mermaid flowchart.
Output only Mermaid code, with no explanation and no code fences.
Keep each label under eight words. Wrap labels that contain
brackets or punctuation in double quotes.

Content: ...
```

To get a clickable link instead, add: "URL-encode the code and append it to `https://mermzen.itseric.dev/?text=`." Models can make mistakes when encoding long text, so calling `encodeURIComponent` in code is more reliable.

## Updating the diagram

You can replace the diagram without reloading the frame:

```js
const origin = 'https://mermzen.itseric.dev';
const frame = document.querySelector('iframe');

window.addEventListener('message', (e) => {
  if (e.origin !== origin || e.source !== frame.contentWindow) return;
  if (e.data?.type === 'mermzen:rendered') {
    frame.style.height = e.data.height + 'px';
  }
  if (e.data?.type === 'mermzen:error') {
    console.warn(e.data.error);
  }
});

frame.contentWindow.postMessage(
  { type: 'mermzen:render', code: 'graph TD; A-->B', options: { theme: 'dark' } },
  origin
);
```

Wait for the `mermzen:ready` message before you send the first diagram.

## Which method to use

| Method | Good for | Note |
|--------|----------|------|
| `?text=` | Short diagrams and links written by AI | The diagram is sent to the web server as part of the address |
| Compressed `#` link | Long diagrams and sharing | Anything after `#` stays in the browser |
| `postMessage` | Pages whose content changes | Needs a few lines of JavaScript |

For private diagrams, use a `#` link or `postMessage`. The editor's embed code uses a `#` link.

## Common questions

### Why is my diagram not showing

Paste the same code into the [editor](https://mermzen.itseric.dev/?lang=en), which points to the line with the error. Common AI mistakes are unquoted brackets in labels and code fences left in the output.

### Is it safe to render AI-generated code

MermZen renders with Mermaid's `strict` security level and removes `javascript:` links. The `iframe` also keeps the diagram separate from your page.

### Where are all the parameters documented

See [llms.txt](https://mermzen.itseric.dev/llms.txt). You can also give that file to an AI model.

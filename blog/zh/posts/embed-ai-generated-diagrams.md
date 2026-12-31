---
title: 怎么把 AI 生成的 Mermaid 图嵌入网页
description: 让 AI 输出 Mermaid 代码，再用一个链接或 iframe 显示成图，附提示词、代码示例、隐私说明和报错处理。
date: 2026-12-31
slug: embed-ai-generated-diagrams
---

# 怎么把 AI 生成的 Mermaid 图嵌入网页

<span class="post-meta">2026-12-31 · MermZen 教程</span>

**把 AI 输出的 Mermaid 代码做 URL 编码，接在 `https://mermzen.itseric.dev/embed.html?text=` 后面，再放进 `iframe`。** 不需要 API key，也不用安装任何库。

## 最简单的写法

```html
<iframe
  src="https://mermzen.itseric.dev/embed.html?text=graph%20TD%3B%20A--%3EB"
  width="100%" height="400" style="border:none"></iframe>
```

在 JavaScript 里生成这个地址：

```js
const code = 'flowchart LR\n  A[提问] --> B[AI 生成代码] --> C[显示成图]';
const url = 'https://mermzen.itseric.dev/embed.html?text=' + encodeURIComponent(code);
```

上面这段代码显示出来是这样：

```
flowchart LR
  A[提问] --> B[AI 生成代码] --> C[显示成图]
```
<a href="https://mermzen.itseric.dev/#eJyrVipTsjLSUUpWslJKy8kvT85ILCpR8AmKyVNQcIx-1j_h5fR1sQq6unYKTtGOngrPp8x_1jHhye7Fzxc0QoSdo5_N2Pd8yS6g8NPZ-2KVagEDzyOc" target="_blank" rel="noopener" class="try-in-editor">在 MermZen 中试试 →</a>

## 可以直接用的提示词

```
把下面的内容画成 Mermaid 流程图。
只输出 Mermaid 代码，不要解释，也不要加代码块标记。
节点文字不超过 12 个字，含有括号或标点时用双引号包起来。

内容：……
```

要让 AI 直接给出能点开的链接，再加一句：「把代码做 URL 编码，接在 `https://mermzen.itseric.dev/?text=` 后面输出。」AI 编码长文本时可能出错，由程序调用 `encodeURIComponent` 更可靠。

## 内容会变时怎么更新

不用重新加载 `iframe`，发一条消息就能换图：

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

收到嵌入页发来的 `mermzen:ready` 之后，再发送第一张图。

## 三种传法怎么选

| 做法 | 适合 | 注意 |
|------|------|------|
| `?text=` | 短图、AI 直接拼链接 | 图的内容会随网址发给网站服务器 |
| `#` 压缩链接 | 长图、分享链接 | `#` 后的内容不会发给服务器 |
| `postMessage` | 内容经常变化的页面 | 需要写几行 JavaScript |

图里有不便公开的内容时，用 `#` 链接或 `postMessage`。编辑器里的「嵌入代码」生成的就是 `#` 链接。

## 常见问题

### 图没有显示怎么办

先把同一段代码粘贴到 [编辑器](https://mermzen.itseric.dev/?lang=zh)，这里会显示出错的行。AI 常见的错误是节点文字里有括号却没加双引号，或者把代码块标记也一起输出了。

### AI 生成的代码会不会带来安全问题

MermZen 用 Mermaid 的 `strict` 安全级别渲染，会去掉 `javascript:` 链接。`iframe` 也把图和你的页面隔开了。

### 参数有完整说明吗

有，见 [llms.txt](https://mermzen.itseric.dev/llms.txt)。这份说明也可以直接发给 AI 阅读。

---
title: MermZen 和 mermaid.live 有什么区别
description: 从中文手写字体、导出、嵌入、AI 功能和版本更新几方面，对比 MermZen 与 Mermaid 官方在线编辑器，说明各自适合什么情况。
date: 2026-12-31
slug: mermzen-vs-mermaid-live
---

# MermZen 和 mermaid.live 有什么区别

<span class="post-meta">2026-12-31 · MermZen 教程</span>

**要画中文手绘图、想用简单的中文界面，选 MermZen。要用 AI 修复代码、离线使用或精确指定图片尺寸，选官方的 [mermaid.live](https://mermaid.live/)。** 两者都免费、开源，不登录就能画图。

本文由 MermZen 作者发布。官方编辑器的信息取自 2026 年 12 月 29 日的 [公开源码](https://github.com/mermaid-js/mermaid-live-editor)，之后可能有变化。

## 功能对比

| 项目 | MermZen | mermaid.live |
|------|---------|--------------|
| 手绘样式 | 有，默认开启 | 有，可以手动打开 |
| 中文手写字体 | 自动使用小赖字体，并放进导出的文件 | 未作专门说明 |
| 界面语言 | 中文、英文 | 英文 |
| 导出 PNG、SVG | 支持，PNG 自动放大 | 支持，PNG 可以指定宽或高 |
| 嵌入网页 | `iframe` | `iframe` 或 Web Component |
| 用链接传入代码 | 可以直接写 `?text=` 加代码 | 图的内容编码在链接里 |
| AI 功能 | 没有 | 有 AI 修复，会把图发给第三方服务 |
| 离线使用 | 不支持 | 支持，可以安装为应用 |
| 维护者 | 个人项目 | Mermaid 官方团队 |

## 什么情况选 MermZen

- 图里有中文，想要手写效果，用在 PPT、博客或笔记里
- 让 AI 或脚本直接拼出一个能打开的图表链接
- 只想写代码、看图、导出，不需要其他功能

## 什么情况选 mermaid.live

- 代码报错，想让 AI 帮忙修
- 经常没有网络
- 要求图片必须是某个宽度或高度
- 要用最新的 Mermaid 语法。MermZen 目前使用 Mermaid 11.17.2，更新版本才有的图可能画不出来

## 常见问题

### 两边的代码通用吗

通用的是 Mermaid 语法，直接复制代码就能换工具。Mermaid 版本不同，图的布局和颜色可能有差别。

### 图的内容会被上传吗

两边都在浏览器里渲染。官方编辑器说明，使用 AI 修复、外部图片链接这类第三方功能时，会把图发给对应的服务。MermZen 的 `?text=` 链接会让图的内容随网址发给网站服务器，涉密内容请用分享按钮生成的 `#` 链接。

先画一张比较一下：

```
flowchart LR
    A[要中文手写字体?] -->|要| B[MermZen]
    A -->|不要| C[要 AI 修复或离线?]
    C -->|要| D[mermaid.live]
    C -->|不要| E[两个都行]
```
<a href="https://mermzen.itseric.dev/#eJyrVipTsjLSUUpWslJKy8kvT85ILCpR8AmKyVMAAsfoF8san-xY-2xa-7PO7qdtM5-unf5k72T7WAVdXbsaoFyNglO0b2pRblRqXixUC1jqyY5esKwzyAAFR0-FJ_vXPV3S-6xj2vNlu5_v2m8PVe2MMMglOhdoUGJmil5OZlkqijzMNNfoJzuWPNmx6mXz3hcLe2KVagEnTlP7" target="_blank" rel="noopener" class="try-in-editor">在 MermZen 中试试 →</a>

---
title: Mermaid 怎么导出中文手绘风格的图
description: 用 MermZen 把 Mermaid 流程图导出成中文手绘风格的 PNG 或 SVG，说明字体、支持范围和常见问题。
date: 2026-12-31
slug: hand-drawn-export
---

# Mermaid 怎么导出中文手绘风格的图

<span class="post-meta">2026-12-31 · MermZen 教程</span>

**打开 [MermZen](https://mermzen.itseric.dev/?lang=zh)，粘贴 Mermaid 代码，按 `Ctrl+S`，选择 PNG 或 SVG。** 手绘风格默认开启，中文会自动使用小赖手写字体，不用安装字体，也不用登录。

## 操作步骤

1. 打开编辑器，把 Mermaid 代码粘贴到左侧。
2. 在「编辑」菜单确认手绘风格已勾选，需要时在这里换英文字体和字号。
3. 按 `Ctrl+S` 选择格式，或按 `Ctrl+Shift+C` 直接复制 PNG。

可以先用这张图试：

```
flowchart LR
    A[写下想法] --> B{说得清楚吗?}
    B -->|清楚| C[导出图片]
    B -->|还不行| A
```
<a href="https://mermzen.itseric.dev/#eJyrVipTsjLSUUpWslJKy8kvT85ILCpR8AmKyVMAAsfop20zn-zofta8-dnmqbEKurp2Ck7VL9Zvebpv-rMdrc-Wzno6Ybp9LUSxE0i6BiJco-Ac_XT9nqftu57O3ve8sz0WWcmL_TOe7Oh9sbCnRsFRqRYARtQ7Pg" target="_blank" rel="noopener" class="try-in-editor">在 MermZen 中试试 →</a>

## PNG 和 SVG 选哪个

| 用途 | 建议格式 | 原因 |
|------|----------|------|
| PPT、聊天、公众号 | PNG | 到处都能直接显示 |
| 网页、技术文档 | SVG | 放大不会模糊 |
| 之后还要改 | 分享链接 | 打开就能继续编辑代码 |

导出时，图里用到的手写字体会一起放进文件，对方的电脑没有这款字体也能正常显示。

## 哪些图支持手绘线条

流程图的效果最完整。类图、状态图、ER 图、甘特图、饼图、思维导图、时间线、架构图、块图和 Git 图，在 MermZen 编辑器里按普通线条绘制。

## 常见问题

### 中文没有变成手写体怎么办

小赖字体第一次使用时要联网下载。等几秒后改动一下代码，让图重新渲染；仍然不行，就检查网络是否拦截了 `registry.npmmirror.com`、`cdn.jsdelivr.net` 和 `unpkg.com`。

### 不用 MermZen，能画手绘风格吗

可以。Mermaid 11 自带手绘样式，在代码最前面加上这段配置即可：

```
---
config:
  look: handDrawn
---
flowchart LR
    A[开始] --> B[结束]
```

中文是否显示成手写体，取决于你使用的工具有没有加载中文手写字体。

### 导出的图会上传到服务器吗

不会。渲染和导出都在你的浏览器里完成。

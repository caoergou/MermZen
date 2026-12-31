// @ts-check
// 冒烟测试：覆盖「AI 渲染层」核心路径——embed 页面与 ?text= 明文参数。
// 这些是项目对外差异化的关键入口（AI 生成图 → 点开查看/编辑 → 永久分享），
// 必须保证在改动 embed.ts / export.ts / render.ts 时不被回归打破。
import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:56324/';
const SAMPLE = 'graph TD; A[Start] --> B[End]';

test.describe('embed 页面 (?text=)', () => {
  test('从 ?text= 明文参数渲染图表', async ({ page }) => {
    await page.goto(`${BASE}embed.html?text=${encodeURIComponent(SAMPLE)}`);

    const svg = page.locator('#diagram svg');
    await expect(svg).toBeVisible({ timeout: 8000 });
    // 错误区域应保持隐藏
    await expect(page.locator('#error')).toBeHidden();
  });

  test('显示缩放工具栏', async ({ page }) => {
    await page.goto(`${BASE}embed.html?text=${encodeURIComponent(SAMPLE)}`);
    await expect(page.locator('#diagram svg')).toBeVisible({ timeout: 8000 });

    await expect(page.locator('#zoom-in')).toBeVisible();
    await expect(page.locator('#zoom-out')).toBeVisible();
    await expect(page.locator('#zoom-fit')).toBeVisible();
  });

  test('brand 角标指回主应用并带上同一份图表代码', async ({ page }) => {
    await page.goto(`${BASE}embed.html?text=${encodeURIComponent(SAMPLE)}`);
    await expect(page.locator('#diagram svg')).toBeVisible({ timeout: 8000 });

    const brand = page.locator('#brand');
    await expect(brand).toBeVisible();
    // 角标链接应回到主应用，并把当前代码透传到 ?text=（增长闭环）
    const href = await brand.getAttribute('href');
    expect(href).toContain('text=');
    // 查询串里空格被编码为 '+'（application/x-www-form-urlencoded），还原后再断言
    const decoded = decodeURIComponent((href ?? '').replace(/\+/g, ' '));
    expect(decoded).toContain('graph TD');
  });

  test('无代码时不渲染 SVG', async ({ page }) => {
    await page.goto(`${BASE}embed.html`);
    await page.waitForTimeout(1000);
    await expect(page.locator('#diagram svg')).toHaveCount(0);
  });
});

test.describe('主应用 (?text=)', () => {
  test('从 ?text= 渲染预览并填充编辑器', async ({ page }) => {
    await page.goto(`${BASE}?text=${encodeURIComponent(SAMPLE)}&skipTour=1`);

    // 预览区应渲染出 SVG
    await expect(page.locator('#mermaid-preview svg')).toBeVisible({ timeout: 8000 });

    // CodeMirror 编辑器应载入对应代码
    await expect(page.locator('#editor-container .cm-content')).toContainText('graph TD', {
      timeout: 8000,
    });
  });
});

// 图表代码可来自任何人分享的链接，不能借此执行脚本
test.describe('不可信图表代码', () => {
  const JS_LINK = 'flowchart LR\nA[click me]-->B\nclick A href "javascript:window.__pwned=1"';
  const PAGES = [
    { name: 'embed', path: 'embed.html?look=classic', root: '#diagram' },
    { name: '主应用', path: '?skipTour=1', root: '#mermaid-preview' },
  ];

  for (const { name, path, root } of PAGES) {
    test(`${name}：移除 javascript: 链接`, async ({ page }) => {
      await page.goto(`${BASE}${path}&text=${encodeURIComponent(JS_LINK)}`);
      await expect(page.locator(`${root} svg[aria-roledescription]`)).toBeVisible({ timeout: 8000 });
      const hrefs = await page.locator(`${root} svg a`).evaluateAll((links) =>
        links.map((a) => a.getAttribute('href') || a.getAttribute('xlink:href') || ''),
      );
      expect(hrefs.filter((h) => /^\s*javascript:/i.test(h))).toEqual([]);
    });
  }

  test('embed：保留 https 链接', async ({ page }) => {
    const code = 'flowchart LR\nA[go]-->B\nclick A href "https://example.com/"';
    await page.goto(`${BASE}embed.html?look=classic&text=${encodeURIComponent(code)}`);
    await expect(page.locator('#diagram svg a')).toHaveAttribute('xlink:href', 'https://example.com/', { timeout: 8000 });
  });

  test('embed：象限图标签中的 HTML 按文字显示', async ({ page }) => {
    const code = 'quadrantChart\n    x-axis 低 --> 高\n    y-axis 低 --> 高\n    <img src=x onerror=window.__pwned=1>中: [0.3, 0.6]';
    await page.goto(`${BASE}embed.html?text=${encodeURIComponent(code)}`);
    await expect(page.locator('#diagram svg[aria-roledescription]')).toBeVisible({ timeout: 8000 });
    await expect(page.locator('#diagram')).toContainText('<img src=x');
    await expect(page.locator('#diagram img')).toHaveCount(0);
    expect(await page.evaluate(() => /** @type {any} */ (window).__pwned)).toBeUndefined();
  });
});

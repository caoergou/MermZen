// @ts-check
import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:56324/';

for (const { lang, title, label } of [
  { lang: 'zh', title: /图表编辑器/, label: '介绍' },
  { lang: 'en', title: /Diagram Editor/, label: 'About' },
]) {
  test(`${lang}：标题、语言标记和介绍入口随界面语言切换`, async ({ page }) => {
    await page.goto(`${BASE}?lang=${lang}&skipTour=1`);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('html')).toHaveAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    await expect(page.locator('#link-about')).toHaveText(label);
    await expect(page.locator('#link-about')).toHaveAttribute('href', `/${lang}/`);
  });
}

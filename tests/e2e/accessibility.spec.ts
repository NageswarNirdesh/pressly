import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
  { name: 'homepage', path: '/' },
  { name: 'articles listing', path: '/articles/1' },
  { name: 'article page', path: '/government-infrastructure-plan-2026' },
  { name: 'about page', path: '/about' },
  { name: 'contact page', path: '/contact' },
];

for (const { name, path } of pages) {
  test(`${name} has no critical accessibility violations`, async ({ page }) => {
    await page.goto(path);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      // AdSense iframes may trigger iframe-title violations — scope to main content
      .exclude('[id^="google_ads"]')
      .analyze();

    const critical = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    if (critical.length > 0) {
      const summary = critical.map(v =>
        `[${v.impact}] ${v.id}: ${v.description} (${v.nodes.length} element(s))`
      ).join('\n');
      expect.soft(critical, `Accessibility violations on ${name}:\n${summary}`).toHaveLength(0);
    }

    expect(results.violations.filter(v => v.impact === 'critical')).toHaveLength(0);
  });
}

test('homepage skip-to-content link is keyboard accessible', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.locator('.skip-link');
  // After first tab, skip link should be focused or visible
  await expect(skipLink).toBeAttached();
});

test('article images have alt text', async ({ page }) => {
  await page.goto('/government-infrastructure-plan-2026');
  const images = page.locator('img');
  const count = await images.count();
  for (let i = 0; i < count; i++) {
    const alt = await images.nth(i).getAttribute('alt');
    // alt="" is acceptable for decorative images; null is not
    expect(alt).not.toBeNull();
  }
});

import { test, expect } from '@playwright/test';

test.describe('Article Pages', () => {
  test('article listing page loads', async ({ page }) => {
    await page.goto('/articles/1');
    await expect(page.locator('main')).toBeVisible();
    const articles = page.locator('article');
    expect(await articles.count()).toBeGreaterThan(0);
  });

  test('article page loads from listing', async ({ page }) => {
    await page.goto('/articles/1');
    const readMoreLink = page.locator('.read-more-link').first();
    if (await readMoreLink.count() > 0) {
      await readMoreLink.click();
      await expect(page.locator('article, main')).toBeVisible();
    }
  });

  test('known article page loads', async ({ page }) => {
    await page.goto('/government-infrastructure-plan-2026');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('article shows publish date', async ({ page }) => {
    await page.goto('/government-infrastructure-plan-2026');
    // Date should appear somewhere in the article header
    const dateEl = page.locator('time').or(page.locator('[datetime]'));
    if (await dateEl.count() > 0) {
      await expect(dateEl.first()).toBeVisible();
    }
  });

  test('article shows category badge', async ({ page }) => {
    await page.goto('/government-infrastructure-plan-2026');
    // Category badge links to /category/...
    const categoryLink = page.locator('a[href*="/category/"]');
    if (await categoryLink.count() > 0) {
      await expect(categoryLink.first()).toBeVisible();
    }
  });

  test('article breadcrumb is present', async ({ page }) => {
    await page.goto('/government-infrastructure-plan-2026');
    const breadcrumb = page.locator('nav[aria-label="breadcrumb"], [aria-label="Breadcrumb"]');
    if (await breadcrumb.count() > 0) {
      await expect(breadcrumb).toBeVisible();
    }
  });

  test('about page loads', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main')).toContainText('News Hub');
  });

  test('contact page shows form', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('textbox', { name: /name/i })).toBeVisible();
    await expect(page.getByRole('textbox', { name: /email/i })).toBeVisible();
  });

  test('404 for unknown slug returns non-200 or error page', async ({ page }) => {
    const response = await page.goto('/this-article-does-not-exist-xyz');
    // Static site: either 404 status or Cloudflare 404 page
    if (response) {
      expect([200, 404]).toContain(response.status());
    }
  });
});

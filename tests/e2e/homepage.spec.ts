import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/News Hub/);
    expect(page.url()).toContain('/');
  });

  test('displays the site header with logo', async ({ page }) => {
    const header = page.locator('header');
    await expect(header).toBeVisible();
    await expect(header).toContainText('News Hub');
  });

  test('displays the hero article', async ({ page }) => {
    // Hero is the first article, full-width at the top
    const hero = page.locator('[data-testid="hero-article"]').or(
      page.locator('article').first()
    );
    await expect(hero).toBeVisible();
  });

  test('displays article grid', async ({ page }) => {
    const articles = page.locator('article');
    const count = await articles.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('displays footer', async ({ page }) => {
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    await expect(footer).toContainText('News Hub');
  });

  test('navigation links are visible', async ({ page }) => {
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
  });

  test('skip-to-content link exists', async ({ page }) => {
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeAttached();
  });

  test('view all articles link exists', async ({ page }) => {
    const link = page.getByRole('link', { name: /view all articles/i });
    await expect(link).toBeVisible();
  });
});

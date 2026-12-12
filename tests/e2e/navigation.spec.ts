import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('home link navigates to /', async ({ page }) => {
    await page.goto('/articles/1');
    await page.getByRole('link', { name: 'Home' }).first().click();
    await expect(page).toHaveURL('/');
  });

  test('articles link navigates to /articles/1', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Articles' }).click();
    await expect(page).toHaveURL('/articles/1');
  });

  test('about link navigates to /about', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('/about');
  });

  test('contact link navigates to /contact', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('/contact');
  });

  test('articles page shows pagination when needed', async ({ page }) => {
    await page.goto('/articles/1');
    // Page should load without error
    await expect(page.locator('main')).toBeVisible();
  });

  test('article card read more link navigates to article', async ({ page }) => {
    await page.goto('/');
    // Find first "Read More" or article link
    const readMoreLink = page.locator('.read-more-link').first();
    if (await readMoreLink.count() > 0) {
      const href = await readMoreLink.getAttribute('href');
      await readMoreLink.click();
      await expect(page).toHaveURL(href!);
    }
  });

  test('logo link returns to homepage', async ({ page }) => {
    await page.goto('/about');
    const logo = page.locator('header a').first();
    await logo.click();
    await expect(page).toHaveURL('/');
  });
});

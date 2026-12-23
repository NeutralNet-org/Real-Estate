import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Multi-Country Real Estate Platform QA & SEO Suite', () => {
  test('Root landing page renders hero photo and passes WCAG 2.2 AA scan', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const heroImg = page.locator('img').first();
    await expect(heroImg).toHaveAttribute('alt', /.+/);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    expect(results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious')).toEqual([]);
  });

  test('Multilingual switcher toggles Arabic RTL layout and restores LTR', async ({ page }) => {
    await page.goto('/tenant/demo');
    await page.getByRole('button', { name: 'العربية' }).click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');

    await page.getByRole('button', { name: 'EN' }).click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('Enquiry form enforces client-side validation and consent', async ({ page }) => {
    await page.goto('/tenant/demo/contact');
    const consentBanner = page.getByRole('complementary', { name: /Cookie and Analytics Consent/i });
    await consentBanner.getByRole('button', { name: /Accept Analytics/i }).click();
    await expect(consentBanner).toBeHidden();

    const formAlert = page.locator('main [role="alert"]');
    await page.getByRole('button', { name: /Submit Enquiry/i }).click();
    await expect(formAlert).toBeVisible();

    await page.getByLabel(/Full Name/i).fill('QA Reviewer');
    await page.getByLabel(/Email Address/i).fill('not-an-email');
    await page.getByLabel(/Enquiry Details/i).fill('Testing form validation message length.');
    await page.getByRole('button', { name: /Submit Enquiry/i }).click();
    await expect(formAlert).toContainText(/valid email/i);
  });

  test('Technical SEO endpoints and legacy 301 migration redirects respond cleanly', async ({ request }) => {
    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).toContain('hreflang');

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain('Sitemap:');

    const llmsRes = await request.get('/llms.txt');
    expect(llmsRes.status()).toBe(200);

    const redirectRes = await request.get('/wp-content/listings', { maxRedirects: 0 });
    expect([301, 308]).toContain(redirectRes.status());
  });
});

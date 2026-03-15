const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const requestFailures = [];

  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => pageErrors.push(err.message));
  page.on('requestfailed', req => {
    requestFailures.push(`${req.method()} ${req.url()} :: ${req.failure()?.errorText || 'unknown'}`);
  });

  await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle', timeout: 30000 });

  const title = await page.title();
  const h1 = await page.locator('h1').first().textContent().catch(() => null);

  const clickResults = [];
  const candidates = page.locator('a, button');
  const count = Math.min(await candidates.count(), 10);

  for (let i = 0; i < count; i++) {
    const el = candidates.nth(i);
    const label = (await el.innerText().catch(() => ''))?.trim().replace(/\s+/g, ' ') || `(index ${i})`;
    try {
      const href = await el.getAttribute('href');
      if (href && href.startsWith('http')) {
        clickResults.push({ label, skipped: 'external link' });
        continue;
      }
      if (href && href.startsWith('#')) {
        await el.click({ timeout: 5000 });
        clickResults.push({ label, ok: true, type: 'anchor' });
        continue;
      }

      const before = page.url();
      await Promise.race([
        page.waitForURL(url => url.toString() !== before, { timeout: 3000 }).catch(() => null),
        el.click({ timeout: 5000 })
      ]);
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
      const after = page.url();
      clickResults.push({ label, ok: true, from: before, to: after });

      if (after !== 'http://127.0.0.1:3000/' && after !== before) {
        await page.goBack({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
      }
    } catch (e) {
      clickResults.push({ label, ok: false, error: e.message });
    }
  }

  await page.screenshot({ path: '/tmp/portpolio-main.png', fullPage: true });

  const result = {
    title,
    h1,
    url: page.url(),
    clickResults,
    consoleErrors,
    pageErrors,
    requestFailures,
    screenshot: '/tmp/portpolio-main.png'
  };

  console.log(JSON.stringify(result, null, 2));
  await browser.close();
})();

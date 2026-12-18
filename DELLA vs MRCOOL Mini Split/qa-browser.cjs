const path = require('path');
const fs = require('fs');
const http = require('http');
const { chromium } = require('C:/Users/18041/Documents/Playground/node_modules/playwright');

const ROOT = __dirname;
const PREVIEW = path.join(ROOT, 'preview');
fs.mkdirSync(PREVIEW, { recursive: true });

// Remove obsolete V5 preview files so preview/ only holds active V6 evidence
for (const stale of [
  'verdict-stage-closeup.png',
  'cost-ledger-closeup.png',
  'spec-sheet-closeup.png',
  'tradeoffs-closeup.png',
  'mobile-cta-closeup.png',
]) {
  const p = path.join(PREVIEW, stale);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.css': 'text/css',
  '.js': 'application/javascript',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);
      const filePath = path.join(ROOT, cleanUrl === '/' ? 'della-vs-mrcool-mini-split.html' : cleanUrl);
      if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/della-vs-mrcool-mini-split.html` });
    });
  });
}

(async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const report = {
    testedAt: new Date().toISOString(),
    overflow: {},
    consoleErrors: [],
    pageErrors: [],
    images: {},
    links: {},
    schema: {},
    bugRegressions: {},
    interactions: {},
    noJs: {},
  };

  try {
    // 1. Desktop 1440 full check + closeups + interactions
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') report.consoleErrors.push(m.text()); });
    page.on('pageerror', e => report.pageErrors.push(e.message));
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    // Load all lazy images across visible + initially hidden panels
    await page.evaluate(async () => {
      [...document.querySelectorAll('img')].forEach(img => { img.loading = 'eager'; });
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
      await new Promise(r => setTimeout(r, 300));
    });

    // Check links & schema
    report.links = await page.evaluate(() => {
      const ext = [...document.querySelectorAll('a[href^="http"]')];
      const missingRel = ext.filter(a => a.target !== '_blank' || !(a.rel || '').includes('noopener')).map(a => a.href);
      return { externalCount: ext.length, missingRel };
    });

    report.schema = await page.evaluate(() => {
      const script = document.querySelector('script[type="application/ld+json"]');
      const parsed = JSON.parse(script.textContent);
      const types = (parsed['@graph'] || [parsed]).map(n => n['@type']);
      const faqNode = (parsed['@graph'] || []).find(n => n['@type'] === 'FAQPage');
      return { valid: true, types, faqCount: faqNode ? faqNode.mainEntity.length : 0 };
    });

    // Full desktop screenshot & clean closeups (pause sticky subnav only during section crop capture)
    await page.screenshot({ path: path.join(PREVIEW, '1440.png'), fullPage: true });
    await page.locator('.hero').screenshot({ path: path.join(PREVIEW, 'hero-closeup.png') });
    await page.addStyleTag({ content: '.subnav,.explorer-side{position:static!important}' });
    await page.locator('#compare').screenshot({ path: path.join(PREVIEW, 'compare-closeup.png') });
    await page.locator('#install-cost').screenshot({ path: path.join(PREVIEW, 'install-cost-closeup.png') });
    await page.locator('#details').screenshot({ path: path.join(PREVIEW, 'details-closeup.png') });
    await page.locator('#systems').screenshot({ path: path.join(PREVIEW, 'products-grid-closeup.png') });
    await page.locator('.cta').screenshot({ path: path.join(PREVIEW, 'cta-closeup.png') });

    // Regression 1: Zero fake static "In stock" text in .p-stock off dellahome.com
    const staticStockTexts = await page.evaluate(() =>
      [...document.querySelectorAll('#systems-grid .p-stock')].map(el => el.textContent.trim()).filter(Boolean)
    );

    // Regression 2: Compare tabs + auto-sync down to Cost tier
    await page.click('#tab-cold');
    await page.waitForTimeout(250);
    const coldSpecVisible = await page.locator('#panel-cold').isVisible();
    const costTierAutoSynced = (await page.getAttribute('#tier-cold', 'aria-pressed')) === 'true';
    const costHeadCold = await page.locator('#ct-della-head').textContent();

    await page.click('#tab-multi');
    await page.waitForTimeout(250);
    const multiSpecVisible = await page.locator('#panel-multi').isVisible();
    await page.click('#tab-everyday');

    // Regression 3: Pro Install hides Rental Kit & reveals Pro Installer Checklist card
    await page.click('#tab-cost-pro');
    await page.waitForTimeout(300);
    const diyKitHiddenInPro = !(await page.locator('#panel-kit-diy').isVisible());
    const proCardVisibleInPro = await page.locator('#panel-kit-pro').isVisible();
    await page.locator('#install-cost').screenshot({ path: path.join(PREVIEW, 'install-pro-closeup.png') });
    await page.click('#tab-cost-diy');
    await page.waitForTimeout(200);
    const diyKitVisibleAgain = await page.locator('#panel-kit-diy').isVisible();

    await page.addStyleTag({ content: '.subnav{position:sticky!important}' });

    // Check all images (now every tab & pro panel has been revealed and loaded) + check zero duplicate srcs
    report.images = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll('img')];
      const srcs = imgs.map(i => i.getAttribute('src'));
      const dupes = srcs.filter((s, idx) => srcs.indexOf(s) !== idx);
      const broken = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'));
      return { total: imgs.length, broken, duplicateSrcs: dupes };
    });

    // Regression 4: Explorer filters + Multi-Zone Final CTA non-duplication
    await page.click('.side-btn[data-group="diy12"]');
    const diy12Count = await page.locator('#systems-grid .p-card:not([hidden])').count();

    await page.click('.side-btn[data-group="multi"]');
    const multiCount = await page.locator('#systems-grid .p-card:not([hidden])').count();
    const multiPrimaryHref = await page.getAttribute('#final-primary', 'href');
    const multiSecondaryHref = await page.getAttribute('#final-secondary', 'href');
    const multiCtasDistinct = Boolean(multiPrimaryHref && multiSecondaryHref && multiPrimaryHref !== multiSecondaryHref);

    await page.click('.f-chip[data-cap="115v"]');
    const emptyVisible = await page.locator('#systems-empty').isVisible();
    await page.click('#empty-reset');
    const resetCount = await page.locator('#systems-grid .p-card:not([hidden])').count();

    // Regression 5: Rental Kit has no live-handle override that replaces $100 with $400 checkout deposit
    const rentalLiveHandleCount = await page.locator('#panel-kit-diy [data-live-handle]').count();

    report.bugRegressions = {
      noFakeStaticStock: staticStockTexts.length === 0,
      proHidesRentalKitAndShowsProCard: diyKitHiddenInPro && proCardVisibleInPro && diyKitVisibleAgain,
      multiZoneFinalCtasDistinct: multiCtasDistinct,
      compareColdSyncsCostTier: costTierAutoSynced && costHeadCold.includes('Optima Pro'),
      rentalFeeProtectedFromDepositOverwrite: rentalLiveHandleCount === 0,
      zeroRepeatedImages: report.images.duplicateSrcs.length === 0,
    };

    report.interactions = {
      compareTabs: coldSpecVisible && multiSpecVisible,
      explorerCounts: { diy12Count, multiCount, emptyVisible, resetCount },
    };

    // Deep-link test (?match=cold&install=pro)
    await page.goto(`${url}?match=cold&install=pro`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    report.interactions.deepLink = {
      costModePro: (await page.getAttribute('#tab-cost-pro', 'aria-selected')) === 'true',
      proPanelVisible: await page.locator('#panel-kit-pro').isVisible(),
      costTierCold: (await page.getAttribute('#tier-cold', 'aria-pressed')) === 'true',
      specCold: await page.locator('#panel-cold').isVisible(),
      explorerCold: await page.locator('.side-btn[data-group="cold"]').evaluate(el => el.classList.contains('is-active')),
    };
    await ctx.close();

    // 2. Responsive width sweep (overflow + screenshots)
    for (const width of [1440, 1280, 1024, 768, 390, 360]) {
      const rCtx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1 });
      const rPage = await rCtx.newPage();
      await rPage.goto(url, { waitUntil: 'networkidle' });
      await rPage.evaluate(async () => {
        [...document.querySelectorAll('img')].forEach(i => { i.loading = 'eager'; });
        for (let y = 0; y <= document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
        await new Promise(r => setTimeout(r, 250));
      });
      const ov = await rPage.evaluate(() => ({
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      }));
      report.overflow[width] = ov;
      if (width === 1280) await rPage.screenshot({ path: path.join(PREVIEW, '1280.png'), fullPage: true });
      if (width === 390) {
        await rPage.addStyleTag({ content: '.buybar{display:none!important}' });
        await rPage.screenshot({ path: path.join(PREVIEW, '390.png'), fullPage: true });
        await rPage.addStyleTag({ content: '.subnav{position:static!important}' });
        await rPage.locator('#compare').screenshot({ path: path.join(PREVIEW, 'mobile-compare-closeup.png') });
        await rPage.locator('#systems').screenshot({ path: path.join(PREVIEW, 'mobile-cards-closeup.png') });
      }
      if (width === 360) {
        await rPage.addStyleTag({ content: '.buybar{display:none!important}' });
        await rPage.screenshot({ path: path.join(PREVIEW, '360.png'), fullPage: true });
      }
      await rCtx.close();
    }

    // 3. No-JS degradation check
    const njCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const njPage = await njCtx.newPage();
    await njPage.goto(url, { waitUntil: 'load' });
    report.noJs = await njPage.evaluate(() => ({
      h1Opacity: getComputedStyle(document.querySelector('h1')).opacity,
      cardsTotal: document.querySelectorAll('#systems-grid .p-card').length,
      overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    }));
    await njCtx.close();

    fs.writeFileSync(path.join(ROOT, 'qa-report.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
})();

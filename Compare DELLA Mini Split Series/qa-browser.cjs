const path = require('path');
const fs = require('fs');
const http = require('http');

const { chromium } = require('C:\\Users\\18041\\Documents\\Playground\\node_modules\\playwright');

const ROOT = __dirname;
const PREVIEW_DIR = path.join(ROOT, 'preview');
fs.mkdirSync(PREVIEW_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  const cleanUrl = decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(ROOT, cleanUrl === '/' ? 'compare-della-mini-split-series.html' : cleanUrl);
  if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

async function waitImages(page) {
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    imgs.forEach(img => { img.loading = 'eager'; });
    await Promise.all(imgs.map(img => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise(res => {
        const t = setTimeout(res, 2500);
        img.addEventListener('load', () => { clearTimeout(t); res(); }, { once: true });
        img.addEventListener('error', () => { clearTimeout(t); res(); }, { once: true });
      });
    }));
  });
  await page.waitForTimeout(150);
}

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}/compare-della-mini-split-series.html`;
  const browser = await chromium.launch({ channel: 'msedge', headless: true });

  const report = {
    checked_at: new Date().toISOString(),
    viewports: [],
    images: {},
    links: {},
    faq_schema_parity: {},
    interactions: {},
    deep_links: {},
    no_js: {},
    reduced_motion: {},
    console_errors: [],
    page_errors: []
  };

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    page.on('console', m => { if (m.type() === 'error') report.console_errors.push(m.text()); });
    page.on('pageerror', e => report.page_errors.push(e.message));

    await page.goto(baseUrl, { waitUntil: 'load', timeout: 15000 });
    await page.evaluate(() => document.fonts.ready);
    await waitImages(page);

    // 1. Check all images (including hidden cards)
    report.images = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const broken = imgs.filter(i => i.naturalWidth === 0).map(i => i.getAttribute('src'));
      return { total: imgs.length, broken };
    });

    // 2. Check all external links
    report.links = await page.evaluate(() => {
      const ext = Array.from(document.querySelectorAll('a[href^="http"]'));
      return {
        total_external: ext.length,
        missing_target_or_rel: ext.filter(a => a.target !== '_blank' || !(a.rel || '').includes('noopener')).map(a => a.href),
        has_cassette_or_ducted: ext.filter(a => /cassette|ducted|floor-ceiling/i.test(a.href)).map(a => a.href)
      };
    });

    // 3. Check FAQ JSON-LD decoded text parity
    report.faq_schema_parity = await page.evaluate(() => {
      const ld = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
      const visible = Array.from(document.querySelectorAll('.faq-item')).map(d => ({
        q: d.querySelector('summary').textContent.trim(),
        a: d.querySelector('.faq-ans').textContent.trim()
      }));
      const schema = ld.mainEntity.map(e => ({ q: e.name.trim(), a: e.acceptedAnswer.text.trim() }));
      const mismatches = [];
      for (let i = 0; i < Math.max(visible.length, schema.length); i++) {
        if (!visible[i] || !schema[i] || visible[i].q !== schema[i].q || visible[i].a !== schema[i].a) {
          mismatches.push({ index: i, visible: visible[i], schema: schema[i] });
        }
      }
      return { visible_count: visible.length, schema_count: schema.length, exact_match: mismatches.length === 0, mismatches };
    });

    // 4. Multi-viewport overflow & font checks + full-page screenshots
    for (const width of [1440, 1280, 1024, 768, 430, 390, 360]) {
      await page.setViewportSize({ width, height: 900 });
      await waitImages(page);
      const m = await page.evaluate(() => ({
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        h1Font: getComputedStyle(document.querySelector('h1')).fontFamily,
        bodyFont: getComputedStyle(document.body).fontFamily,
        visibleShopCards: Array.from(document.querySelectorAll('#shop-grid .p-card')).filter(c => !c.hidden).length
      }));
      report.viewports.push({ width, ...m });
      if ([1440, 1280, 768, 390].includes(width)) {
        await page.screenshot({ path: path.join(PREVIEW_DIR, `v2-${width}.png`), fullPage: true });
      }
    }

    // 5. Reset to 1440px & test ALL interactive controls + capture close-ups
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(baseUrl, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await waitImages(page);

    // 5a. Need Tabs -> All 8 Series
    await page.click('[data-need="all"]');
    await page.waitForTimeout(150);
    const all8Count = await page.locator('#all8-panel .s8-card').count();
    const all8Visible = await page.locator('#all8-panel').isVisible();
    await page.locator('#find-series').screenshot({ path: path.join(PREVIEW_DIR, 'v2-closeup-all8.png') });
    await page.click('[data-need="design"]');
    await page.waitForTimeout(150);
    const designTitle = await page.locator('#rec-title').textContent();
    await page.click('[data-need="everyday"]');

    // 5b. Visual Differences Tabs -> Winter Heating Ladder
    await page.click('.seg-btn[data-diff="winter"]');
    await page.waitForTimeout(150);
    const winterTitle = await page.locator('#diff-title').textContent();
    await page.locator('#differences').screenshot({ path: path.join(PREVIEW_DIR, 'v2-closeup-diff-winter.png') });
    await page.click('.seg-btn[data-diff="multi"]');
    await page.waitForTimeout(120);
    const multiTitle = await page.locator('#diff-title').textContent();
    await page.click('.seg-btn[data-diff="cloudair"]');

    // 5c. Comparator: Presets, Config Lock, Dropdown Swap, Only Show Differences
    await page.locator('#compare').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await page.locator('#compare').screenshot({ path: path.join(PREVIEW_DIR, 'v2-closeup-compare.png') });

    await page.click('#diff-only-toggle', { force: true });
    await page.waitForTimeout(120);
    const diffOnlyVisibleRows = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#cmp-rows .cmp-row')).filter(r => !r.hidden).length
    );
    await page.click('#diff-only-toggle', { force: true });

    await page.click('[data-preset="optima,optima-pro"]');
    await page.waitForTimeout(120);
    const optimaProVerdict = await page.locator('#cmp-verdict-text').textContent();

    await page.click('[data-config="3z"]');
    await page.waitForTimeout(120);
    const triOptions = await page.locator('#cmp-select-a option').count();

    // 5d. Shop Explorer & Cross-Section State Sync
    await page.click('[data-need="airflow"]');
    await page.click('#rec-shop-btn');
    await page.waitForTimeout(200);
    const syncedShopCount = await page.locator('#shop-count').textContent();
    const syncPillVisible = await page.locator('#shop-sync-pill').isVisible();
    await page.click('#shop-reset');
    await page.waitForTimeout(150);
    await page.locator('#shop').screenshot({ path: path.join(PREVIEW_DIR, 'v2-closeup-shop.png') });

    // Specialty series check (Umbra / Econo / Vita)
    await page.click('#series-sidebar [data-series="specialty"]');
    await page.waitForTimeout(120);
    const specialtyVisible = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#shop-grid .p-card')).filter(c => !c.hidden).length
    );
    const specialtyColHref = await page.locator('#shop-col-primary').getAttribute('href');

    report.interactions = {
      all8_cards: all8Count,
      all8_visible_on_tab: all8Visible,
      design_tab_title: designTitle,
      winter_diff_title: winterTitle,
      multi_diff_title: multiTitle,
      diff_only_visible_rows_vario_vs_motto: diffOnlyVisibleRows,
      optima_pro_verdict_has_minus22: optimaProVerdict.includes('−22°F'),
      tri_zone_selectable_series: triOptions,
      synced_from_airflow: { count_text: syncedShopCount, sync_pill_visible: syncPillVisible },
      specialty_visible_cards: specialtyVisible,
      specialty_collection_href: specialtyColHref
    };

    // 6. Deep-link parameter check (+ invalid param resilience)
    await page.goto(`${baseUrl}?pair=serena-optima&need=cold&feature=winter&series=vario&zone=multi`, { waitUntil: 'load' });
    await page.waitForTimeout(150);
    const dlValid = await page.evaluate(() => ({
      selA: document.getElementById('cmp-select-a').value,
      selB: document.getElementById('cmp-select-b').value,
      needActive: document.querySelector('.need-tab[aria-selected="true"]').dataset.need,
      diffActive: document.querySelector('.seg-btn[aria-selected="true"]').dataset.diff,
      shopSeries: document.querySelector('#series-sidebar [aria-pressed="true"]').dataset.series,
      shopChip: document.querySelector('.chip-bar [aria-pressed="true"]').dataset.chip,
      colHref: document.getElementById('shop-col-primary').href
    }));
    await page.goto(`${baseUrl}?pair=bogus,fake&need=invalid&series=nope`, { waitUntil: 'load' });
    await page.waitForTimeout(120);
    const dlInvalidOk = await page.evaluate(() => document.getElementById('cmp-select-a').value === 'vario');
    report.deep_links = { valid_params: dlValid, invalid_param_safe_fallback: dlInvalidOk };

    // 7. No-JS fallback check
    const noJsCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const noJsPage = await noJsCtx.newPage();
    await noJsPage.goto(baseUrl, { waitUntil: 'load' });
    report.no_js = await noJsPage.evaluate(() => ({
      h1Visible: !!document.querySelector('h1')?.textContent.trim(),
      cmpRowsRendered: document.querySelectorAll('#cmp-rows .cmp-row').length,
      shopCardsVisible: Array.from(document.querySelectorAll('#shop-grid .p-card')).filter(c => !c.hidden).length,
      faqCount: document.querySelectorAll('.faq-item').length,
      overflow: document.documentElement.scrollWidth > window.innerWidth
    }));
    await noJsCtx.close();

    // 8. Reduced-motion & keyboard focus check
    const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const rmPage = await rmCtx.newPage();
    await rmPage.goto(baseUrl, { waitUntil: 'load' });
    await rmPage.keyboard.press('Tab');
    report.reduced_motion = await rmPage.evaluate(() => ({
      activeTag: document.activeElement?.tagName,
      transitionDuration: getComputedStyle(document.querySelector('.btn-navy')).transitionDuration
    }));
    await rmCtx.close();

    await context.close();
  } finally {
    await browser.close();
    server.close();
  }

  const reportFile = process.env.QA_REPORT_FILE || 'k2-qa-report.json';
  fs.writeFileSync(path.join(ROOT, reportFile), JSON.stringify(report, null, 2));
  console.log('Wrote:', reportFile);
  console.log(JSON.stringify(report, null, 2));
})();

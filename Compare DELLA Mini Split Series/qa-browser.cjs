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
    version: 'v5-editorial',
    checked_at: new Date().toISOString(),
    hygiene_audit: {},
    viewports: [],
    images: {},
    links: {},
    faq_schema_parity: {},
    comparator_logic_tests: {},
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

    // 1. Source hygiene & anti-AI-template audit
    const rawHtml = fs.readFileSync(path.join(ROOT, 'compare-della-mini-split-series.html'), 'utf8');
    const bannedTerms = ['BREAKTHROUGH', 'SISTERS', 'BENTO', 'Anti-Upsell', 'Check PDP', 'Home Constraint', 'Core Baseline', '30 seconds', 'Unlocks', 'unlocks', 'Actually', 'actually', 'mini-meter', 'tier-bar'];
    report.hygiene_audit = {
      banned_terms_found: bannedTerms.filter(t => rawHtml.includes(t)),
      progress_bar_elements: await page.locator('.mini-meter, .tier-bar').count(),
      faq_mentions_hspf2: rawHtml.includes('HSPF2')
    };

    // 2. Images audit
    report.images = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return {
        total: imgs.length,
        broken: imgs.filter(i => i.naturalWidth === 0).map(i => i.getAttribute('src')),
        scenes_4k: imgs.filter(i => (i.getAttribute('src') || '').includes('v4-')).map(i => ({
          src: i.getAttribute('src'), w: i.naturalWidth, h: i.naturalHeight
        }))
      };
    });

    // 3. External links & collection directory audit
    report.links = await page.evaluate(() => {
      const ext = Array.from(document.querySelectorAll('a[href^="http"]'));
      const dirLinks = Array.from(document.querySelectorAll('.col-dir-links a')).map(a => a.href);
      return {
        total_external: ext.length,
        missing_target_or_rel: ext.filter(a => a.target !== '_blank' || !(a.rel || '').includes('noopener')).map(a => a.href),
        all_8_series_collection_links_present: ['if-series','ja-series','jbp-series','qc-series','tl-series','serena-series','tp-series','ultra-hyper-heat-22-f'].every(h => dirLinks.some(u => u.includes(h))),
        matrix_series_links: document.querySelectorAll('#series-matrix-table .mx-series-link').length
      };
    });

    // 4. FAQ JSON-LD 1:1 parity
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

    // 5. Multi-viewport overflow, typography & full-page screenshots
    for (const width of [1440, 1280, 1024, 768, 430, 390, 360]) {
      await page.setViewportSize({ width, height: 900 });
      await waitImages(page);
      const m = await page.evaluate(() => ({
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        h1Font: getComputedStyle(document.querySelector('h1')).fontFamily,
        bodyFont: getComputedStyle(document.body).fontFamily,
        docHeight: document.documentElement.scrollHeight,
        colCVisibleDefault: getComputedStyle(document.querySelector('.cmp-col-head--c')).display !== 'none',
        selectedShopCards: document.querySelectorAll('#selected-grid .sel-card').length
      }));
      report.viewports.push({ width, ...m });
      if ([1440, 1280, 768, 390].includes(width)) {
        await page.screenshot({ path: path.join(PREVIEW_DIR, `v5-${width}.png`), fullPage: true });
      }
    }

    // 6. Comparator consistency & trade-off accuracy tests (Desktop vs Mobile parity!)
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(baseUrl, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await waitImages(page);

    // 6a. Vario vs Motto desktop vs mobile identical summary
    await page.click('[data-preset="vario,motto"]');
    await page.waitForTimeout(100);
    const desktopVarioMotto = await page.locator('#sum-headline').textContent();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(100);
    const mobileVarioMotto = await page.locator('#sum-headline').textContent();

    // 6b. Serena vs Umbra trade-off accuracy (must NOT claim Umbra is a pure performance upgrade!)
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.selectOption('#cmp-select-a', 'serena');
    await page.selectOption('#cmp-select-b', 'umbra');
    await page.waitForTimeout(100);
    const serenaVsUmbra = await page.evaluate(() => ({
      headline: document.getElementById('sum-headline').textContent.trim(),
      gain: document.getElementById('sum-gain-val').textContent.trim(),
      keeps: document.getElementById('sum-trade-val').textContent.trim(),
      skip: document.getElementById('sum-skip-val').textContent.trim()
    }));

    // 6c. Optional 3rd column add & remove on desktop + synced selected shop cards
    await page.click('[data-preset="vario,optima"]');
    await page.click('#toggle-col-c');
    await page.waitForTimeout(100);
    const afterAddColC = await page.evaluate(() => ({
      hasClass: document.getElementById('cmp-card').classList.contains('has-col-c'),
      shopCards: document.querySelectorAll('#selected-grid .sel-card').length
    }));
    await page.click('#remove-col-c');
    await page.waitForTimeout(100);
    const afterRemoveColC = await page.evaluate(() => ({
      hasClass: document.getElementById('cmp-card').classList.contains('has-col-c'),
      shopCards: document.querySelectorAll('#selected-grid .sel-card').length
    }));

    // 6d. Line-set transparency on Vario vs Optima
    const lineSetCheck = await page.evaluate(() => ({
      aLine: document.getElementById('cmp-linecue-a').textContent.trim(),
      bLine: document.getElementById('cmp-linecue-b').textContent.trim(),
      summaryNote: document.getElementById('sum-lineset-note').textContent.trim()
    }));

    report.comparator_logic_tests = {
      desktop_vs_mobile_vario_motto_identical: desktopVarioMotto === mobileVarioMotto,
      vario_motto_headline: desktopVarioMotto,
      serena_vs_umbra_tradeoff: serenaVsUmbra,
      serena_vs_umbra_recognizes_cloudair_loss: serenaVsUmbra.keeps.includes('CloudAir') && serenaVsUmbra.keeps.includes('22 SEER2'),
      add_3rd_col_syncs_shop: afterAddColC,
      remove_3rd_col_syncs_shop: afterRemoveColC,
      lineset_transparency: lineSetCheck
    };

    // 7. Capture clean section close-ups & test remaining interactive widgets
    await page.addStyleTag({ content: '.dcs-page .subnav { position: static !important; }' });
    await page.locator('.hero').screenshot({ path: path.join(PREVIEW_DIR, 'v5-closeup-hero-1440.png') });
    await page.locator('.cta-card').screenshot({ path: path.join(PREVIEW_DIR, 'v5-closeup-cta-1440.png') });
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.waitForTimeout(120);
    await page.locator('.hero').screenshot({ path: path.join(PREVIEW_DIR, 'v5-closeup-hero-1920.png') });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(100);
    await page.locator('#choose').screenshot({ path: path.join(PREVIEW_DIR, 'v5-closeup-lineup.png') });
    await page.locator('#compare').screenshot({ path: path.join(PREVIEW_DIR, 'v5-closeup-compare.png') });
    await page.locator('#differences').screenshot({ path: path.join(PREVIEW_DIR, 'v5-closeup-stories.png') });
    await page.locator('#shop').screenshot({ path: path.join(PREVIEW_DIR, 'v5-closeup-shop.png') });
    await page.locator('#series-matrix').screenshot({ path: path.join(PREVIEW_DIR, 'v5-closeup-matrix.png') });

    // Interactions
    await page.click('[data-airflow="standard"]');
    await waitImages(page);
    const standardAirflowSrc = await page.locator('#airflow-img').getAttribute('src');
    await page.click('[data-airflow="cloudair"]');

    await page.click('[data-temp="5f"]');
    const mildTempText = await page.locator('#temp-detail').textContent();

    await page.click('#diff-only-toggle', { force: true });
    const diffVisibleRows = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#cmp-rows .cmp-row')).filter(r => !r.hidden).length
    );
    await page.click('#diff-only-toggle', { force: true });

    await page.click('[data-mx-filter="wall"]');
    const mxWall = await page.evaluate(() => Array.from(document.querySelectorAll('#series-matrix-table tr.mx-row')).filter(r => !r.hidden).length);
    await page.click('[data-mx-filter="specialty"]');
    const mxSpec = await page.evaluate(() => Array.from(document.querySelectorAll('#series-matrix-table tr.mx-row')).filter(r => !r.hidden).length);
    await page.click('[data-mx-filter="all"]');
    const mxAll = await page.evaluate(() => Array.from(document.querySelectorAll('#series-matrix-table tr.mx-row')).filter(r => !r.hidden).length);

    report.interactions = {
      lineup_items: await page.locator('.lineup-item').count(),
      need_rows: await page.locator('.need-row').count(),
      standard_airflow_src: standardAirflowSrc,
      mild_temp_skips_optima_pro: mildTempText.includes('unnecessary'),
      diff_only_visible_rows_vario_optima: diffVisibleRows,
      matrix_counts: { all: mxAll, wall: mxWall, specialty: mxSpec }
    };

    // 8. Deep-links (+ invalid fallback)
    await page.goto(`${baseUrl}?pair=serena-optima&need=cold`, { waitUntil: 'load' });
    await page.waitForTimeout(120);
    const dlValid = await page.evaluate(() => ({
      noteVisible: !document.getElementById('context-note').hidden,
      selA: document.getElementById('cmp-select-a').value,
      selB: document.getElementById('cmp-select-b').value,
      tempActive: document.querySelector('.temp-stop[aria-pressed="true"]')?.dataset.temp
    }));
    await page.goto(`${baseUrl}?pair=bogus,fake`, { waitUntil: 'load' });
    const dlFallback = await page.evaluate(() =>
      document.getElementById('cmp-select-a').value === 'vario' && document.getElementById('cmp-select-b').value === 'optima'
    );
    report.deep_links = { valid: dlValid, invalid_safe_fallback: dlFallback };

    // 9. No-JS & Reduced motion
    const noJsCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const noJsPage = await noJsCtx.newPage();
    await noJsPage.goto(baseUrl, { waitUntil: 'load' });
    report.no_js = await noJsPage.evaluate(() => ({
      h1Visible: !!document.querySelector('h1')?.textContent.trim(),
      selectedCards: document.querySelectorAll('#selected-grid .sel-card').length,
      matrixRows: document.querySelectorAll('#series-matrix-table tr.mx-row').length,
      faqCount: document.querySelectorAll('.faq-item').length,
      overflow: document.documentElement.scrollWidth > window.innerWidth
    }));
    await noJsCtx.close();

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

  const reportFile = process.env.QA_REPORT_FILE || 'k9-qa-report.json';
  fs.writeFileSync(path.join(ROOT, reportFile), JSON.stringify(report, null, 2));
  console.log('Wrote:', reportFile);
  console.log(JSON.stringify(report, null, 2));
})();

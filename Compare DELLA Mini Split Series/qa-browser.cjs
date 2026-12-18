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
    version: 'v3',
    checked_at: new Date().toISOString(),
    viewports: [],
    images: {},
    bespoke_assets_audit: {},
    links: {},
    faq_schema_parity: {},
    interactions: {},
    mobile_shop_collapse: {},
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

    // 1. Check all images & verify zero reused scenes
    report.images = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const broken = imgs.filter(i => i.naturalWidth === 0).map(i => i.getAttribute('src'));
      return { total: imgs.length, broken };
    });

    report.bespoke_assets_audit = await page.evaluate(() => {
      const html = document.documentElement.outerHTML;
      const forbidden = ['assets/room.webp', 'assets/cta-closing.webp', 'assets/v3-hero', 'assets/v3-bento', 'assets/v3-cta'];
      const foundForbidden = forbidden.filter(name => html.includes(name));
      const v4Refs = Array.from(new Set((html.match(/assets\/v4-[a-z0-9-]+\.webp/g) || [])));
      const sceneDims = Array.from(document.querySelectorAll('img[src*="assets/v4-"]')).map(i => ({
        src: i.getAttribute('src'),
        w: i.naturalWidth,
        h: i.naturalHeight
      }));
      return { forbidden_old_assets_found: foundForbidden, v4_4k_scene_refs: v4Refs, rendered_4k_dims: sceneDims };
    });

    // 2. Check all external links & confirm specialty indoor units appear ONLY in the canonical overview chart
    report.links = await page.evaluate(() => {
      const ext = Array.from(document.querySelectorAll('a[href^="http"]'));
      const shopAndCmpLinks = Array.from(document.querySelectorAll('#lineup a[href^="http"], #compare .cmp-card a[href^="http"], #shop a[href^="http"]'));
      return {
        total_external: ext.length,
        missing_target_or_rel: ext.filter(a => a.target !== '_blank' || !(a.rel || '').includes('noopener')).map(a => a.href),
        specialty_leaked_into_shop_or_comparator: shopAndCmpLinks.filter(a => /cassette|ducted|floor-ceiling/i.test(a.href)).map(a => a.href),
        matrix_series_links: document.querySelectorAll('#series-matrix-table .mx-series-link').length
      };
    });

    // 3. Check FAQ JSON-LD decoded text parity (exact 1:1)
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

    // 4. Multi-viewport overflow, font, comparator column collapse & full-page screenshots
    for (const width of [1440, 1280, 1024, 768, 430, 390, 360]) {
      await page.setViewportSize({ width, height: 900 });
      await waitImages(page);
      const m = await page.evaluate(() => {
        const colCHead = document.querySelector('.cmp-col-head--c');
        const colCVisible = colCHead ? getComputedStyle(colCHead).display !== 'none' : false;
        const visibleShopCards = Array.from(document.querySelectorAll('#shop-grid .p-card')).filter(c => {
          return !c.hidden && getComputedStyle(c).display !== 'none';
        }).length;
        return {
          innerWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          h1Font: getComputedStyle(document.querySelector('h1')).fontFamily,
          bodyFont: getComputedStyle(document.body).fontFamily,
          comparatorColCVisible: colCVisible,
          renderedShopCards: visibleShopCards
        };
      });
      report.viewports.push({ width, ...m });
      if ([1440, 1280, 768, 390].includes(width)) {
        await page.screenshot({ path: path.join(PREVIEW_DIR, `v3-${width}.png`), fullPage: true });
      }
    }

    // 5. Mobile 4-card collapse & expand test at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(baseUrl, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await waitImages(page);
    const mobInitialVisible = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#shop-grid .p-card')).filter(c => !c.hidden && getComputedStyle(c).display !== 'none').length
    );
    const mobMoreVisibleBefore = await page.locator('#mob-more-btn').isVisible();
    await page.locator('#mob-more-btn').click();
    await page.waitForTimeout(120);
    const mobExpandedVisible = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#shop-grid .p-card')).filter(c => !c.hidden && getComputedStyle(c).display !== 'none').length
    );
    const mobMoreVisibleAfter = await page.locator('#mob-more-btn').isVisible();
    report.mobile_shop_collapse = {
      initial_visible_cards: mobInitialVisible,
      show_more_btn_visible_before: mobMoreVisibleBefore,
      expanded_visible_cards: mobExpandedVisible,
      show_more_btn_visible_after: mobMoreVisibleAfter
    };

    // 6. Reset to 1440px & test ALL V3 interactive controls + capture close-ups
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(baseUrl, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await waitImages(page);

    // Disable sticky positioning ONLY for clean per-section close-up captures (fullPage renders already checked real sticky)
    await page.addStyleTag({ content: '.dcs-page .subnav, .dcs-page .shop-sidebar { position: static !important; }' });

    // 6a. 0-Click 4-Tier Ladder + 4 Specialized Sisters
    const tierCount = await page.locator('#lineup .tier-card').count();
    const sisterCount = await page.locator('#lineup .sister-card').count();
    const deltas = await page.evaluate(() => ({
      vario: document.getElementById('delta-vario')?.textContent.trim(),
      optima: document.getElementById('delta-optima')?.textContent.trim(),
      optimaPro: document.getElementById('delta-optima-pro')?.textContent.trim(),
      serena: document.getElementById('delta-serena')?.textContent.trim()
    }));
    await page.locator('#lineup').screenshot({ path: path.join(PREVIEW_DIR, 'v3-closeup-ladder.png') });

    // 6b. 3-Tile Asymmetric Bento
    await page.locator('#upgrades').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await page.locator('#upgrades').screenshot({ path: path.join(PREVIEW_DIR, 'v3-closeup-bento.png') });

    // Tile 1: CloudAir <-> Standard Open Vane toggle
    await page.click('[data-airflow-mode="standard"]');
    await waitImages(page);
    const standardAirflowState = await page.evaluate(() => ({
      src: document.getElementById('bento-airflow-img')?.getAttribute('src'),
      title: document.getElementById('bento-airflow-title')?.textContent.trim(),
      naturalWidth: document.getElementById('bento-airflow-img')?.naturalWidth
    }));
    await page.click('[data-airflow-mode="cloudair"]');

    // Tile 2: Honest anti-upsell Warm climate selector
    await page.click('[data-climate="warm"]');
    await page.waitForTimeout(100);
    const warmClimateVerdict = await page.locator('#climate-verdict').textContent();
    await page.click('[data-climate="cold"]');

    // Tile 3: Multi-Zone <-> All-Black Umbra toggle
    await page.click('[data-arch-mode="umbra"]');
    await waitImages(page);
    const umbraArchState = await page.evaluate(() => ({
      src: document.getElementById('bento-arch-img')?.getAttribute('src'),
      title: document.getElementById('bento-arch-title')?.textContent.trim(),
      naturalWidth: document.getElementById('bento-arch-img')?.naturalWidth
    }));
    await page.click('[data-airflow-mode="standard"]');
    await waitImages(page);
    await page.locator('#upgrades').screenshot({ path: path.join(PREVIEW_DIR, 'v3-closeup-bento-alt.png') });
    await page.click('[data-airflow-mode="cloudair"]');
    await page.click('[data-arch-mode="multi"]');

    // 6c. 3-Column Desktop Comparator + Live Delta Verdict + Diff Only + Multi-Zone Lock
    await page.locator('#compare').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    const defaultSelects = await page.evaluate(() => ({
      a: document.getElementById('cmp-select-a').value,
      b: document.getElementById('cmp-select-b').value,
      c: document.getElementById('cmp-select-c').value,
      verdict: document.getElementById('cmp-verdict-text').textContent.trim()
    }));
    await page.locator('#compare').screenshot({ path: path.join(PREVIEW_DIR, 'v3-closeup-compare.png') });

    await page.click('#diff-only-toggle', { force: true });
    await page.waitForTimeout(120);
    const diffOnlyState = await page.evaluate(() => ({
      visibleRows: Array.from(document.querySelectorAll('#cmp-rows .cmp-row')).filter(r => !r.hidden).length,
      badge: document.getElementById('diff-count-badge')?.textContent.trim()
    }));
    await page.click('#diff-only-toggle', { force: true });

    await page.click('[data-preset="optima,optima-pro,vario"]');
    await page.waitForTimeout(120);
    const optimaProVerdict = await page.locator('#cmp-verdict-text').textContent();

    await page.click('[data-config="3z"]');
    await page.waitForTimeout(120);
    const triOptions = await page.locator('#cmp-select-a option').count();
    await page.click('[data-config="12k"]');

    // 6c-2. Always-Open 11-Row English Master Series Comparison Chart + Filter Pills
    await page.locator('#series-matrix').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    const matrixAllCount = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#series-matrix-table tr.mx-row')).filter(r => !r.hidden).length
    );
    await page.locator('#series-matrix').screenshot({ path: path.join(PREVIEW_DIR, 'v3-closeup-matrix.png') });
    await page.click('[data-mx-filter="wall"]');
    const matrixWallCount = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#series-matrix-table tr.mx-row')).filter(r => !r.hidden).length
    );
    await page.click('[data-mx-filter="specialty"]');
    const matrixSpecCount = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#series-matrix-table tr.mx-row')).filter(r => !r.hidden).length
    );
    await page.click('[data-mx-filter="all"]');

    // 6d. Shop Explorer: Constraint Chips + Smart Zero-State + Compare Specs Jump
    await page.locator('#shop').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await page.locator('#shop').screenshot({ path: path.join(PREVIEW_DIR, 'v3-closeup-shop.png') });

    await page.click('.chip-bar [data-chip="115v"]');
    await page.waitForTimeout(100);
    const chip115vCount = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#shop-grid .p-card')).filter(c => !c.hidden).length
    );

    await page.click('#series-sidebar [data-series="motto"]');
    await page.click('.chip-bar [data-chip="multi"]');
    await page.waitForTimeout(100);
    const smartZeroState = await page.evaluate(() => ({
      visible: !document.getElementById('shop-zero').hidden,
      desc: document.getElementById('zero-desc').textContent.trim()
    }));
    await page.click('#zero-reset');
    await page.waitForTimeout(100);

    // Jump from shop card "Compare specs" button
    await page.click('#shop-grid .p-card:nth-child(2) .p-compare-btn');
    await page.waitForTimeout(150);
    const afterShopCompareJump = await page.evaluate(() => ({
      a: document.getElementById('cmp-select-a').value,
      b: document.getElementById('cmp-select-b').value,
      c: document.getElementById('cmp-select-c').value
    }));

    // 6e. Asymmetric Lifetime Coverage Close-Up
    await page.locator('#support').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await page.locator('#support').screenshot({ path: path.join(PREVIEW_DIR, 'v3-closeup-warranty.png') });

    report.interactions = {
      ladder_tiers: tierCount,
      specialized_sisters: sisterCount,
      live_deltas: deltas,
      bento_standard_toggle: standardAirflowState,
      bento_warm_climate_honest_skip: warmClimateVerdict.includes('skip Optima Pro'),
      bento_umbra_toggle: umbraArchState,
      comparator_default: defaultSelects,
      diff_only_state: diffOnlyState,
      optima_pro_verdict_has_minus22: optimaProVerdict.includes('−22°F') || optimaProVerdict.includes('Step-Up'),
      tri_zone_selectable_series: triOptions,
      matrix_row_counts: { all: matrixAllCount, wall: matrixWallCount, specialty: matrixSpecCount },
      shop_115v_cards: chip115vCount,
      smart_zero_state_motto_multi: smartZeroState,
      shop_compare_jump_trio: afterShopCompareJump
    };

    // 7. Deep-link + Ad Message-Match Check (+ invalid param resilience)
    await page.goto(`${baseUrl}?pair=serena-optima&need=cold&series=vario&zone=multi`, { waitUntil: 'load' });
    await page.waitForTimeout(150);
    const dlValid = await page.evaluate(() => ({
      adPillVisible: !document.getElementById('ad-match-pill').hidden,
      adPillText: document.getElementById('ad-match-pill').textContent.trim(),
      selA: document.getElementById('cmp-select-a').value,
      selB: document.getElementById('cmp-select-b').value,
      selC: document.getElementById('cmp-select-c').value,
      climateActive: document.querySelector('.climate-btn[aria-pressed="true"]')?.dataset.climate,
      shopSeries: document.querySelector('#series-sidebar [aria-pressed="true"]')?.dataset.series,
      shopChip: document.querySelector('.chip-bar [aria-pressed="true"]')?.dataset.chip,
      colHref: document.getElementById('shop-col-primary').href
    }));
    await page.goto(`${baseUrl}?pair=bogus,fake&need=invalid&series=nope`, { waitUntil: 'load' });
    await page.waitForTimeout(120);
    const dlInvalidOk = await page.evaluate(() =>
      document.getElementById('cmp-select-a').value === 'motto' &&
      document.getElementById('cmp-select-b').value === 'vario' &&
      document.getElementById('cmp-select-c').value === 'optima'
    );
    report.deep_links = { valid_params: dlValid, invalid_param_safe_fallback: dlInvalidOk };

    // 8. No-JS fallback check
    const noJsCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const noJsPage = await noJsCtx.newPage();
    await noJsPage.goto(baseUrl, { waitUntil: 'load' });
    report.no_js = await noJsPage.evaluate(() => ({
      h1Visible: !!document.querySelector('h1')?.textContent.trim(),
      tierCardsVisible: document.querySelectorAll('#lineup .tier-card').length,
      cmpRowsRendered: document.querySelectorAll('#cmp-rows .cmp-row').length,
      shopCardsVisible: Array.from(document.querySelectorAll('#shop-grid .p-card')).filter(c => !c.hidden).length,
      faqCount: document.querySelectorAll('.faq-item').length,
      overflow: document.documentElement.scrollWidth > window.innerWidth
    }));
    await noJsCtx.close();

    // 9. Reduced-motion & keyboard focus check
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

  const reportFile = process.env.QA_REPORT_FILE || 'k3-qa-report.json';
  fs.writeFileSync(path.join(ROOT, reportFile), JSON.stringify(report, null, 2));
  console.log('Wrote:', reportFile);
  console.log(JSON.stringify(report, null, 2));
})();

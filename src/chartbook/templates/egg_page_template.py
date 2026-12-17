HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<title>Egg Industry Executive Chartbook | Innovate Animal Ag</title>
<meta name="description" content="US egg industry charts, updated daily from USDA and other official sources: layer flock size, cage-free share, production, prices, pullets, feed costs, avian influenza and trade.">
<link rel="canonical" href="https://innovateanimalag.org/egg-chartbook">
<link rel="icon" href="favicon.png" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Innovate Animal Ag">
<meta property="og:title" content="Egg Industry Executive Chartbook">
<meta property="og:description" content="US egg industry charts, updated daily from USDA and other official sources: layer flock size, cage-free share, production, prices, pullets, feed costs, avian influenza and trade.">
<meta property="og:image" content="https://egg-dashboard.innovateanimalag.org/assets/egg-chartbook-social.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Egg Industry Executive Chartbook by Innovate Animal Ag">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@AnimalInnovate">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/split-dashboard.css?v=20261217a">
<script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
<!-- Microsoft Clarity: the same project as innovateanimalag.org (z2ge5ap319), so
     visits to the chartbook and to the site are in one place. It runs only on
     innovateanimalag.org hosts, so local previews aren't recorded. Custom tags:
     "chartbook" says which chartbook; "embedded" is "yes" when it was viewed inside
     innovateanimalag.org/egg-chartbook and "no" on its own subdomain. -->
<script>
(function(){
  var host=location.hostname;
  if(host!=='innovateanimalag.org'&&!host.endsWith('.innovateanimalag.org'))return;
  window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};
  var s=document.createElement('script');s.async=true;s.src='https://www.clarity.ms/tag/z2ge5ap319';
  document.head.appendChild(s);
  window.clarity('set','chartbook','egg');
  window.clarity('set','embedded',window.self!==window.top?'yes':'no');
})();
</script>
<!-- When framed by innovateanimalag.org/egg-chartbook or /pork-chartbook, the
     site's own header already shows the IAA logo, so hide the chartbook's. -->
<script>if(window.self!==window.top)document.documentElement.classList.add('is-framed');</script>
<style>.is-framed .iaa-brand,.is-framed .sidebar-brand{display:none}.is-framed .iaa-header-title{text-align:left}</style>
</head>
<body>
<div class="shell">
  <header class="iaa-bar">
    <a class="iaa-brand" id="topHeaderBrand" href="https://innovateanimalag.org/" target="_blank" rel="noreferrer">
      <img class="iaa-brand-logo" src="assets/iaa-logo-with-navy-font-full-color.png" alt="Innovate Animal Ag">
    </a>
    <h1 class="iaa-header-title">Egg Industry Executive Chartbook</h1>
  </header>

  <nav class="mobile-section-nav" id="mobileSectionNav" aria-label="Jump to section">
    <select class="mobile-section-select" id="mobileSectionSelect">
      <option value="">Jump to section…</option>
    </select>
  </nav>

  <div class="dashboard-layout">
    <aside class="dashboard-sidebar" aria-label="Egg dashboard outline">
      <div class="dashboard-sidebar-inner">
        <nav class="dashboard-sidebar-nav" id="eggSidebarNav"></nav>
      </div>
    </aside>
    <a class="sidebar-brand" id="sidebarBrand" href="https://innovateanimalag.org/" target="_blank" rel="noreferrer">
      <img src="assets/iaa-logo-with-navy-font-full-color.png" alt="Innovate Animal Ag">
    </a>

    <main class="dashboard-content">
  <section class="section" id="layer-flock">
    <div class="section-head"><div><h2>Layer Flock</h2><p>Seasonality, Flock Size, Turnover, Molting, Cage-Free Composition</p></div></div>
    <div class="grid">
      <article class="card"><h3>Table-Egg Layer Flock Size Comparison</h3><div class="sub">Historical comparison of table-egg layers on hand</div><canvas id="tableLayersChart"></canvas></article>
      <article class="card"><h3>Table-Egg Layer Flock Size</h3><div class="sub">Monthly table-egg layers on hand (first of month), with the IAA Model Prediction anchored at Dec 2022</div><canvas id="tableLayersTrendChart"></canvas></article>
      <article class="card" id="compositionWrap"><h3>Flock Cage-Free Composition</h3><div class="sub">Table layer flock by system type and cage-free share</div><canvas id="compositionChart"></canvas></article>
      <article class="card"><h3>Flock Turnover</h3><div class="sub">Hens sold for slaughter, destroyed, composted, etc</div><canvas id="turnoverChart"></canvas></article>
      <article class="card wide"><h3>Flock Turnover Rate</h3><div class="sub">Monthly flock turnover as a share of the table-egg layer flock</div><canvas id="turnoverRateChart"></canvas></article>
      <article class="card"><h3>Molting Data</h3><div class="sub">Share of flock molted or being molted</div><canvas id="moltChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="production-figures">
    <div class="section-head"><div><h2>Production Figures</h2><p>Production, lay rate, and breaker flow.</p></div></div>
    <div class="grid">
      <article class="card"><h3>Monthly Egg Production</h3><div class="sub">Current year versus prior year</div><canvas id="monthlyProdChart"></canvas></article>
      <article class="card"><h3>Historical Table Egg Production</h3><div class="sub">Trailing 3-month table egg production</div><canvas id="trailingProdChart"></canvas></article>
      <article class="card"><h3>Rate of Lay</h3><div class="sub">Table eggs per 100 layers per day</div><canvas id="rolChart"></canvas></article>
      <article class="card"><h3>Eggs Delivered to Breakers</h3><div class="sub">Broken shell eggs and share of total production</div><canvas id="breakersChart"></canvas></article>
      <article class="card" id="eggInventoryWrap"><h3>Shell Egg Inventory Comparison</h3><div class="sub">National (6-area) weekly shell egg inventory, by year</div><canvas id="eggInventoryChart"></canvas></article>
      <article class="card" id="eggInventoryYoYWrap"><h3>Inventory vs. Prior Year</h3><div class="sub">Trailing 4-week-average national shell egg inventory, % change vs. the same weeks a year earlier</div><canvas id="eggInventoryYoYChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="prices">
    <div class="section-head"><div><h2>Prices</h2><p>Wholesale, retail feature activity, and retail-farmgate price context.</p></div></div>
    <div class="grid">
      <article class="card"><h3>Wholesale Prices</h3><div class="sub">Large Eggs, Conventional, 5-Day Rolling Average</div><canvas id="wholesaleChart"></canvas></article>
      <article class="card"><h3>Retail Egg Price</h3><div class="sub">Grade A Large eggs, U.S. city average</div><canvas id="eggPriceCompareChart"></canvas></article>
      <article class="card"><h3>Retail Prices vs Farmgate Price Received Spread Estimate</h3><div class="sub">Grade A Large eggs, U.S. city average minus USDA NASS all-eggs price received (prior month average)</div><canvas id="eggPriceSpreadChart"></canvas></article>
      <article class="card" id="retailFeatureWrap"><h3>Egg Retail Feature Rates</h3><div class="sub">% of retailers discounting eggs</div><canvas id="retailFeatureChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="breeder-flock">
    <div class="section-head"><div><h2>Pullets and Breeder Flock</h2><p>Breeder inventory, hatch, and pullet pipeline intensity.</p></div></div>
    <div class="grid">
      <article class="card"><h3>Egg-Type Chicks Hatched Comparison</h3><div class="sub">Monthly egg-type chicks hatched in 2025-2026 vs. 2021-2024</div><canvas id="chicksChart"></canvas></article>
      <article class="card wide"><h3>Egg-Type Chicks Hatched</h3><div class="sub">Historical monthly egg-type chicks hatched</div><canvas id="chicksTrendChart"></canvas></article>
      <article class="card"><h3>Pullet Inventory</h3><div class="sub">Replacement Egg-Type Pullets on Hand (1st of Month)</div><canvas id="pulletClimbChart"></canvas></article>
      <article class="card wide"><h3>Flock Pipeline Intensity</h3><div class="sub">Pullets per 100 table layers</div><canvas id="pipelineChart"></canvas></article>
      <article class="card"><h3>Breeder Flock Size and Change</h3><div class="sub">Egg-type breeder flock size (first of month)</div><canvas id="breederFlockChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="inputs">
    <div class="section-head"><div><h2>Inputs</h2><p>Feed-cost context and input pressure.</p></div></div>
    <div class="grid">
      <article class="card" id="feedIndexWrap"><h3>Layer Feed Index</h3><div class="sub" id="feedIndexSub">Estimated delivered cost: 67% corn, 22% soybean meal, 8% calcium, 3% other, plus milling and freight</div><canvas id="feedIndexChart"></canvas></article>
      <article class="card" id="dieselWrap"><h3>Input Cost Price Changes</h3><div class="sub">% change in price of common egg input costs</div><canvas id="dieselChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="avian-influenza">
    <div class="section-head"><div><h2>Avian Influenza</h2><p>Disease pressure and layer-specific bird impacts.</p></div></div>
    <div class="grid">
      <article class="card"><h3>HPAI Detections Per Month</h3><div class="sub">All operations and flock types</div><canvas id="hpaiDetectionsChart"></canvas></article>
      <article class="card"><h3>Commercial Layers Impacted by Month</h3><div class="sub">Includes Commercial Table Egg Layer, Commercial Table Egg Pullets, and Commercial Table Egg Breeder.</div><canvas id="hpaiLayersChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="international">
    <div class="section-head"><div><h2>International</h2><p>Egg trade flows and global in-ovo sexing adoption.</p></div></div>
    <div class="grid">
      <article class="card" id="importsWrap"><h3>Egg Imports</h3><div class="sub">Shell eggs and egg products, excluding hatching eggs</div><canvas id="eggImportsTradeChart"></canvas></article>
      <article class="card" id="exportsWrap"><h3>Egg Exports</h3><div class="sub">Table eggs and egg products, excluding hatching eggs</div><canvas id="eggExportsTradeChart"></canvas></article>
      <article class="card" id="euPenetrationWrap">
        <h3>EU In-Ovo Sexing Market Penetration</h3>
        <div class="sub" id="euPenetrationSub">Share of EU commercial layer hens sexed in-ovo, as of June 1, 2026</div>
        <div class="eu-toggle-bar">
          <label class="eu-penetration-toggle" for="euPenetrationToggle">
            <span>Include Backyard Flocks</span>
            <input type="checkbox" id="euPenetrationToggle">
            <i aria-hidden="true"></i>
          </label>
        </div>
        <canvas id="euPenetrationChart" role="img" aria-label="Line chart of EU in-ovo sexing market penetration with uncertainty ranges and labeled estimates for 2024 through 2026."></canvas>
      </article>
    </div>
  </section>

  <section class="section" id="monthly-updates" data-sidebar-title="Subscribe for Free">
    <div class="section-head"><div><h2>Monthly Updates</h2><p>Sign up for monthly updates of the Egg Executive Chartbook.</p></div></div>
    <div class="grid">
      <article class="card">
        <form class="dashboard-signup-form" id="eggDashboardSignupForm">
          <div class="dashboard-signup-row">
            <label class="dashboard-signup-field" for="dashboardSignupFirstName">
              <span>First Name</span>
              <input id="dashboardSignupFirstName" name="firstName" type="text" autocomplete="given-name" placeholder="First name" required>
            </label>
            <label class="dashboard-signup-field" for="dashboardSignupLastName">
              <span>Last Name</span>
              <input id="dashboardSignupLastName" name="lastName" type="text" autocomplete="family-name" placeholder="Last name">
            </label>
          </div>
          <label class="dashboard-signup-field" for="dashboardSignupEmail">
            <span>Email</span>
            <input id="dashboardSignupEmail" name="email" type="email" autocomplete="email" placeholder="Email address" required>
          </label>
          <div class="dashboard-signup-checkboxes">
            <span class="dashboard-signup-checkboxes-label">I'm interested in:</span>
            <label class="dashboard-signup-checkbox">
              <input type="checkbox" name="eggUpdates" checked>
              <span>Egg Executive Monthly Updates</span>
            </label>
            <label class="dashboard-signup-checkbox">
              <input type="checkbox" name="layerResearch">
              <span>Other Innovate Animal Ag Egg Industry Research</span>
            </label>
          </div>
          <button class="dashboard-signup-button" type="submit">Submit</button>
          <p class="dashboard-signup-status" id="eggDashboardSignupStatus" aria-live="polite"></p>
        </form>
      </article>
    </div>
  </section>

  <div class="footer">Egg dashboard updated <span id="updatedStamp">__UPDATED__</span>. Sources in this build include USDA MARS, USDA NASS, USDA ERS, and USDA APHIS.</div>
    </main>
  </div>
</div>
<script src="assets/dashboard-common.js?v=20261217a"></script>
<script src="assets/chart-tools.js?v=20261217a"></script>
<script src="assets/egg-dashboard.js?v=20261217a"></script>
</body>
</html>
"""

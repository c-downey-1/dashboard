HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<title>Broiler Industry Executive Chartbook</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/split-dashboard.css?v=20261217a">
<script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
<!-- Microsoft Clarity: same project as innovateanimalag.org (z2ge5ap319); runs only
     on innovateanimalag.org hosts. Tag "chartbook" = broiler. -->
<script>
(function(){
  var host=location.hostname;
  if(host!=='innovateanimalag.org'&&!host.endsWith('.innovateanimalag.org'))return;
  window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};
  var s=document.createElement('script');s.async=true;s.src='https://www.clarity.ms/tag/z2ge5ap319';
  document.head.appendChild(s);
  window.clarity('set','chartbook','broiler');
  window.clarity('set','embedded',window.self!==window.top?'yes':'no');
})();
</script>
<script>if(window.self!==window.top)document.documentElement.classList.add('is-framed');</script>
<style>
.is-framed .iaa-brand,.is-framed .sidebar-brand{display:none}.is-framed .iaa-header-title{text-align:left}
</style>
</head>
<body>
<div class="shell">
  <header class="iaa-bar">
    <a class="iaa-brand" id="topHeaderBrand" href="https://innovateanimalag.org/" target="_blank" rel="noreferrer">
      <img class="iaa-brand-logo" src="assets/iaa-logo-with-navy-font-full-color.png" alt="Innovate Animal Ag">
    </a>
    <strong class="iaa-header-title">Broiler Industry Executive Chartbook</strong>
  </header>

  <nav class="mobile-section-nav" id="mobileSectionNav" aria-label="Jump to section">
    <select class="mobile-section-select" id="mobileSectionSelect">
      <option value="">Jump to section…</option>
    </select>
  </nav>

  <div class="dashboard-layout">
    <aside class="dashboard-sidebar" aria-label="Broiler dashboard outline">
      <div class="dashboard-sidebar-inner">
        <nav class="dashboard-sidebar-nav" id="broilerSidebarNav"></nav>
      </div>
    </aside>
    <a class="sidebar-brand" id="sidebarBrand" href="https://innovateanimalag.org/" target="_blank" rel="noreferrer">
      <img src="assets/iaa-logo-with-navy-font-full-color.png" alt="Innovate Animal Ag">
    </a>

    <main class="dashboard-content">
  <section class="section" id="production">
    <div class="section-head"><div><h2>Production</h2><p>How much chicken the industry produces, whether growth comes from more birds or heavier birds, and where it is grown.</p></div></div>
    <div class="grid">
      <article class="card wide"><h3>Chicken Production</h3><div class="sub" id="productionSub">Ready-to-cook broiler meat certified at federally inspected plants, total for the trailing 12 months</div><canvas id="productionChart"></canvas></article>
      <article class="card wide"><h3>Chicken Production by Month</h3><div class="sub" id="productionMonthlySub">Ready-to-cook broiler meat by month: this year and last year as bars, the five-year average as diamonds</div><canvas id="productionMonthlyChart"></canvas></article>
      <article class="card"><h3>Production vs Same Month Last Year</h3><div class="sub" id="productionYoYSub">Ready-to-cook production, % change from the same month a year earlier</div><canvas id="productionYoYChart"></canvas></article>
      <article class="card"><h3>Production, Year to Date</h3><div class="sub" id="productionYtdSub">Ready-to-cook production, January to the latest month</div><canvas id="productionYtdChart"></canvas></article>
      <article class="card"><h3>More Birds or Heavier Birds</h3><div class="sub">Trailing 12-month change vs a year earlier in birds slaughtered and in average live weight; together they give the change in live pounds</div><canvas id="productionDriversChart"></canvas></article>
      <article class="card"><h3>Average Live Weight</h3><div class="sub">Average live weight of broilers at slaughter, monthly and 12-month average</div><canvas id="liveWeightChart"></canvas></article>
      <article class="card"><h3>Condemnations at Slaughter</h3><div class="sub">Share lost at federal inspection, 12-month averages: birds condemned before slaughter (mostly dead on arrival) and carcass weight condemned after slaughter</div><canvas id="condemnChart"></canvas></article>
      <article class="card"><h3>Top Broiler States</h3><div class="sub" id="stateProductionSub">Annual broiler production by state, live weight</div><canvas id="stateProductionChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="prices">
    <div class="section-head"><div><h2>Prices</h2><p>Wholesale parts, retail feature prices and the live price received by growers' integrators.</p></div></div>
    <div class="grid">
      <article class="card wide"><h3>Wholesale Chicken Prices</h3><div class="sub">National weekly negotiated prices for domestic fresh product: major parts (FOB plant) and whole bird without giblets (WOG, delivered, all sizes)</div><canvas id="wholesaleCutsChart"></canvas></article>
      <article class="card"><h3>Retail Chicken Feature Prices</h3><div class="sub">National average advertised price, fresh, conventional, regular pack, 8-week average</div><canvas id="retailChickenChart"></canvas></article>
      <article class="card"><h3>Broiler Price Received</h3><div class="sub">Monthly live-weight price received by producers, with the 12-month average</div><canvas id="pricesReceivedChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="hatchery-performance">
    <div class="section-head"><div><h2>Hatchery Performance</h2><p>Broiler hatchability: the long decline in the share of eggs set that hatch.</p></div></div>
    <div class="grid">
      <article class="card wide" id="hatchabilityWrap"><h3>Broiler Hatchability</h3><div class="sub" id="hatchabilitySub">Weekly share of broiler-type eggs set that hatched, the average of reports in the trailing 52 weeks, and the 2012–2019 average of available reports</div><canvas id="hatchabilityChart"></canvas></article>
      <article class="card"><h3>Hatchability by Year</h3><div class="sub">Average of the weekly reports in each calendar year; the latest year to date, with last year over the same weeks</div><canvas id="hatchAnnualChart"></canvas></article>
      <article class="card"><h3>Hatchability Seasonal Comparison</h3><div class="sub">Monthly average hatchability: this year, last year and the 2012–2019 average of available reports</div><canvas id="hatchSeasonalChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="breeder-flock">
    <div class="section-head"><div><h2>Breeder Flock</h2><p>Broiler-type hatching hens, their productivity, and the pullets placed to replace them.</p></div></div>
    <div class="grid">
      <article class="card"><h3>Broiler Breeder Flock</h3><div class="sub">Broiler-type hatching layers on hand (first of month), with the change from a year earlier underneath</div><canvas id="breederHensChart"></canvas></article>
      <article class="card"><h3>Breeder Productivity</h3><div class="sub">Hatching eggs produced and chicks hatched per breeder hen per month, 12-month averages</div><canvas id="breederProductivityChart"></canvas></article>
      <article class="card"><h3>Breeder Pullet Placements</h3><div class="sub">U.S. broiler-type pullet chicks placed for hatchery supply flocks, total for the trailing 12 months</div><canvas id="pulletPlacementsChart"></canvas></article>
      <article class="card"><h3>Hens on Hand per 100 Pullets Placed</h3><div class="sub">Broiler-type hatching hens on hand for every 100 pullet chicks placed 7–15 months earlier, the birds that should be in lay now</div><canvas id="hensPerPulletChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="chick-supply">
    <div class="section-head"><div><h2>Chick Supply</h2><p>Weekly eggs set and chicks placed: forward signals for meat supply. Chicks placed now reach slaughter in about 5–9 weeks, depending on bird size; eggs set hatch about 3 weeks later, so they lead by roughly 8–12 weeks.</p></div></div>
    <div class="grid">
      <article class="card" id="placementsYoYWrap"><h3>Chicks Placed and Eggs Set vs Prior Year</h3><div class="sub">Trailing 4-week total, % change vs the same weeks a year earlier</div><canvas id="placementsYoYChart"></canvas></article>
      <article class="card"><h3 id="placementsWeeklyTitle">Weekly Chick Placements by Year</h3><div class="sub" id="placementsWeeklySub">Broiler chicks placed for meat production, by USDA reporting week</div><canvas id="placementsWeeklyChart"></canvas></article>
      <article class="card"><h3>Broiler-Type Chicks Hatched</h3><div class="sub">Monthly broiler-type chicks hatched: this year, last year and the multi-year average</div><canvas id="chicksHatchedChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="feed-margin">
    <div class="section-head"><div><h2>Feed and Margin</h2><p>Feed is the largest cost of growing a broiler. These are price indicators built from corn and soybean meal futures, not measured costs or margins.</p></div></div>
    <div class="grid">
      <article class="card" id="feedCostWrap"><h3>Corn and Soybean Meal Cost Component</h3><div class="sub">Cost of the corn and soybean meal in one short ton (2,000 lb) of broiler feed, assuming 65% corn and 28% soybean meal; the other 7% of the ration is not included</div><canvas id="feedCostChart"></canvas></article>
      <article class="card" id="feedRatioWrap"><h3>Broiler-to-Feed Price Ratio</h3><div class="sub">Pounds of the corn and soybean meal component that one pound of live broiler buys. Higher means live prices are strong relative to feed grain prices, all else equal</div><canvas id="feedRatioChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="storage-trade">
    <div class="section-head"><div><h2>Storage and Trade</h2><p>Frozen inventories and the export markets that set dark-meat value.</p></div></div>
    <div class="grid">
      <article class="card"><h3>Frozen Chicken in Cold Storage</h3><div class="sub">Total frozen chicken stocks (end of month)</div><canvas id="coldStorageChart"></canvas></article>
      <article class="card" id="exportsWrap"><h3>Broiler Meat Exports</h3><div class="sub">Monthly U.S. broiler meat exports</div><canvas id="exportsChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="avian-influenza">
    <div class="section-head"><div><h2>Avian Influenza</h2><p>HPAI detections in flocks APHIS classifies as commercial broiler, broiler breeder or broiler breeder pullet. Same data as IAA's HPAI dashboard.</p></div></div>
    <div class="grid">
      <article class="card wide"><h3>Broiler Birds Affected by HPAI</h3><div class="sub">Birds in confirmed commercial broiler, broiler breeder and breeder pullet flocks, by month, with the number of flocks detected. Breeder flocks of unstated species are shown in grey</div><canvas id="hpaiBroilerChart"></canvas></article>
    </div>
  </section>

  <section class="section" id="monthly-updates" data-sidebar-title="Subscribe for Free">
    <div class="section-head"><div><h2>Monthly Updates</h2><p>Sign up for monthly updates of the Broiler Executive Chartbook.</p></div></div>
    <div class="grid">
      <article class="card">
        <form class="dashboard-signup-form" id="broilerDashboardSignupForm">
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
              <input type="checkbox" name="broilerUpdates" checked disabled>
              <span>Broiler Executive Monthly Updates</span>
            </label>
            <label class="dashboard-signup-checkbox">
              <input type="checkbox" name="broilerResearch">
              <span>Other Innovate Animal Ag Broiler Industry Research</span>
            </label>
          </div>
          <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
          <button class="dashboard-signup-button" type="submit">Submit</button>
          <p class="dashboard-signup-status" id="broilerDashboardSignupStatus" aria-live="polite"></p>
        </form>
      </article>
    </div>
  </section>

  <div class="footer">Broiler dashboard updated <span id="updatedStamp">__UPDATED__</span>. Sources in this build include USDA NASS, USDA AMS Market News, USDA ESMIS Broiler Hatchery, USDA ERS, USDA APHIS and CME Group.</div>
    </main>
  </div>
</div>
<script src="assets/dashboard-common.js?v=20261217a"></script>
<script src="assets/broiler-dashboard.js?v=20261216a"></script>
</body>
</html>
"""

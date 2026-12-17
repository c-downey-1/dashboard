function setText(id, text) {
  const node = document.getElementById(id);
  if (node) node.textContent = text;
}

function fmtBirdCount(value) {
  if (value == null || Number.isNaN(value)) return '0 birds';
  return `${Math.round(value).toLocaleString()} birds`;
}

function fmtLongDateLabel(dateStr) {
  if (!dateStr) return '';
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function fmtCompactMillions(value) {
  if (value == null || Number.isNaN(value)) return '';
  return `${fmtNum(value, Number.isInteger(value) ? 0 : 1)}M`;
}

/* Preferred axis limits, widened in whole steps when the data runs past them. */
function axisLimits(values, min, max, step) {
  const present = values.filter(v => v != null && Number.isFinite(v));
  return [
    Math.min(min, Math.floor(Math.min(...present) / step) * step),
    Math.max(max, Math.ceil(Math.max(...present) / step) * step)
  ];
}

function slugifyText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function setChartSources() {
  const sourceMap = {
    retailFeatureChart: 'Chart: Innovate Animal Ag • Source: <a href="https://mymarketnews.ams.usda.gov/viewReport/2757" target="_blank" rel="noreferrer">USDA AMS Weekly Retail Egg Feature Activity</a>',
    pulletClimbChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    hpaiDetectionsChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.aphis.usda.gov/livestock-poultry-disease/avian/avian-influenza/poultry" target="_blank" rel="noreferrer">USDA APHIS Poultry HPAI Detections</a>',
    hpaiLayersChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.aphis.usda.gov/livestock-poultry-disease/avian/avian-influenza/poultry" target="_blank" rel="noreferrer">USDA APHIS Poultry HPAI Detections</a>',
    monthlyProdChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    trailingProdChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    rolChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    breakersChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    eggInventoryChart: 'Chart: Innovate Animal Ag • Source: <a href="https://mymarketnews.ams.usda.gov/viewReport/1427" target="_blank" rel="noreferrer">USDA AMS National Weekly Shell Egg Inventory</a>',
    eggInventoryYoYChart: 'Chart: Innovate Animal Ag • Source: <a href="https://mymarketnews.ams.usda.gov/viewReport/1427" target="_blank" rel="noreferrer">USDA AMS National Weekly Shell Egg Inventory</a>',
    eggsProcessedMixChart: 'Chart: Innovate Animal Ag • Source: <a href="https://mymarketnews.ams.usda.gov/viewReport/1665" target="_blank" rel="noreferrer">USDA AMS Weekly Shell Eggs Processed Under Federal Inspection</a>',
    tableLayersChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    tableLayersTrendChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    turnoverChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    turnoverRateChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    moltChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    compositionChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.ams.usda.gov/mnreports/pymcagefree.pdf" target="_blank" rel="noreferrer">USDA AMS Monthly Cage-Free Shell Egg Report</a> and <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    breederFlockChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    chicksChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    chicksTrendChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    pipelineChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Chickens_and_Eggs/index.php" target="_blank" rel="noreferrer">USDA NASS Chickens and Eggs</a>',
    wholesaleChart: 'Chart: Innovate Animal Ag • Source: <a href="https://mymarketnews.ams.usda.gov/viewReport/2843" target="_blank" rel="noreferrer">USDA AMS Daily National Shell Egg Index</a> and <a href="https://mymarketnews.ams.usda.gov/viewReport/3888" target="_blank" rel="noreferrer">USDA AMS Daily National Breaking Stock</a>',
    eggPriceCompareChart: 'Chart: Innovate Animal Ag • Source: <a href="https://fred.stlouisfed.org/series/APU0000708111" target="_blank" rel="noreferrer">FRED APU0000708111</a>',
    eggPriceSpreadChart: 'Chart: Innovate Animal Ag • Source: <a href="https://fred.stlouisfed.org/series/APU0000708111" target="_blank" rel="noreferrer">FRED APU0000708111</a> and <a href="https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Prices_Received_and_Prices_Received_Indexes/" target="_blank" rel="noreferrer">USDA NASS Agricultural Prices</a>',
    feedIndexChart: 'Chart: Innovate Animal Ag • Sources: <a href="https://www.cmegroup.com/market-data/browse-data/delayed-quotes.html" target="_blank" rel="noreferrer">CME Group delayed quotes</a> (corn and soybean meal prices) · <a href="https://www.eggindustrycenter.org/" target="_blank" rel="noreferrer">Egg Industry Center</a> (ration and other cost assumptions)',
    dieselChart: 'Chart: Innovate Animal Ag • Sources: <a href="https://www.cmegroup.com/market-data/browse-data/delayed-quotes.html" target="_blank" rel="noreferrer">CME Group delayed quotes</a> · <a href="https://fred.stlouisfed.org/series/GASDESW" target="_blank" rel="noreferrer">FRED GASDESW</a> · <a href="https://fred.stlouisfed.org/series/PCU322219322219" target="_blank" rel="noreferrer">FRED PCU322219322219</a> · <a href="https://fred.stlouisfed.org/series/APU000072610" target="_blank" rel="noreferrer">FRED APU000072610</a> · <a href="https://mymarketnews.ams.usda.gov/viewReport/3195" target="_blank" rel="noreferrer">USDA AMS Illinois Production Cost Report</a> (ammonia, urea; from Apr 2024) · <a href="https://fred.stlouisfed.org/series/WPU0652" target="_blank" rel="noreferrer">FRED WPU0652</a> (fertilizer PPI, shown for index dates before Apr 2024)',
    regionalEggChart: 'Chart: Innovate Animal Ag • Source: <a href="https://mymarketnews.ams.usda.gov/viewReport/2848" target="_blank" rel="noreferrer">USDA AMS Weekly Combined Regional Shell Egg Report</a>',
    eggImportsTradeChart: 'Chart: Innovate Animal Ag • Source: <a href="https://www.ers.usda.gov/data-products/livestock-and-meat-international-trade-data" target="_blank" rel="noreferrer">USDA ERS Livestock and Meat International Trade Data</a>',
    eggExportsTradeChart: 'Chart: Innovate Animal Ag • Sources: <a href="https://www.ers.usda.gov/data-products/livestock-and-meat-international-trade-data" target="_blank" rel="noreferrer">USDA ERS Livestock and Meat International Trade Data</a> · <a href="https://usatrade.census.gov/" target="_blank" rel="noreferrer">U.S. Census Bureau</a> (hatching eggs, HS 0407.11)',
    euPenetrationChart: 'Chart: Innovate Animal Ag • Source: <a href="https://innovateanimalag.org/market-penetration-forecast" target="_blank" rel="noreferrer">2026 In-Ovo Sexing Market Penetration Report</a> &bull; Backyard flocks (&lt;350 hens) are excluded from EU harmonized reporting'
  };

  Object.entries(sourceMap).forEach(([chartId, html]) => {
    const canvas = document.getElementById(chartId);
    if (!canvas) return;
    const card = canvas.closest('.card');
    if (!card) return;
    let sourceNode = card.querySelector('.card-source');
    if (!sourceNode) {
      sourceNode = document.createElement('div');
      sourceNode.className = 'card-source';
      card.appendChild(sourceNode);
    }
    sourceNode.innerHTML = html;
  });
}

function initEggSidebarNav() {
  const nav = document.getElementById('eggSidebarNav');
  if (!nav) return;
  const sections = Array.from(document.querySelectorAll('.section[id]'));
  if (!sections.length) return;
  const chartEntries = [];

  const usedIds = new Set(Array.from(document.querySelectorAll('[id]')).map(node => node.id));
  const makeUniqueId = base => {
    let candidate = base || 'chart';
    let suffix = 2;
    while (usedIds.has(candidate)) {
      candidate = `${base}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(candidate);
    return candidate;
  };

  sections.forEach(section => {
    Array.from(section.querySelectorAll('.card')).forEach(card => {
      if (card.id) return;
      const title = card.querySelector('h3')?.textContent?.trim() || 'chart';
      card.id = makeUniqueId(slugifyText(title));
    });
  });

  nav.innerHTML = '';
  const sectionGroups = sections.map(section => {
    const group = document.createElement('div');
    group.className = 'sidebar-group';
    group.dataset.section = section.id;

    const sectionLink = document.createElement('a');
    sectionLink.className = 'sidebar-section-link';
    sectionLink.href = `#${section.id}`;
    sectionLink.textContent = section.dataset.sidebarTitle || section.querySelector('.section-head h2')?.textContent?.trim() || section.id;
    group.appendChild(sectionLink);

    const chartLinks = document.createElement('div');
    chartLinks.className = 'sidebar-chart-links';
    Array.from(section.querySelectorAll('.card')).forEach(card => {
      const title = card.querySelector('h3')?.textContent?.trim();
      if (!title) return;
      const link = document.createElement('a');
      link.className = 'sidebar-chart-link';
      link.href = `#${card.id}`;
      link.textContent = title;
      link.dataset.chart = card.id;
      chartLinks.appendChild(link);
      chartEntries.push({
        card,
        link,
        sectionId: section.id
      });
    });
    group.appendChild(chartLinks);
    nav.appendChild(group);
    return group;
  });

  const setActiveState = (sectionId, chartId) => {
    sectionGroups.forEach(group => {
      const isActive = group.dataset.section === sectionId;
      group.classList.toggle('is-active', isActive);
      const link = group.querySelector('.sidebar-section-link');
      if (link) {
        if (isActive) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    });

    chartEntries.forEach(entry => {
      const isActiveChart = entry.card.id === chartId;
      entry.link.classList.toggle('is-active', isActiveChart);
      if (isActiveChart) {
        entry.link.setAttribute('aria-current', 'true');
      } else {
        entry.link.removeAttribute('aria-current');
      }
    });
  };

  const updateActiveSidebarState = () => {
    const offset = window.innerHeight * 0.22;
    const atBottom = (window.innerHeight + window.scrollY) >= (document.body.scrollHeight - 40);

    let activeSectionId = sections[0].id;
    if (atBottom) {
      activeSectionId = sections[sections.length - 1].id;
    } else {
      sections.forEach(section => {
        if (section.getBoundingClientRect().top - offset <= 0) {
          activeSectionId = section.id;
        }
      });
    }

    const sectionCharts = chartEntries.filter(entry => entry.sectionId === activeSectionId);
    let activeChartId = sectionCharts[0]?.card.id || null;
    sectionCharts.forEach(entry => {
      if (entry.card.getBoundingClientRect().top - offset <= 0) {
        activeChartId = entry.card.id;
      }
    });

    setActiveState(activeSectionId, activeChartId);
  };

  updateActiveSidebarState();
  window.addEventListener('scroll', updateActiveSidebarState, { passive: true });
  window.addEventListener('resize', updateActiveSidebarState);

  /* Mobile section jumper */
  const mobileSelect = document.getElementById('mobileSectionSelect');
  if (mobileSelect) {
    sections.forEach(section => {
      const option = document.createElement('option');
      option.value = section.id;
      option.textContent = section.dataset.sidebarTitle
        || section.querySelector('.section-head h2')?.textContent?.trim()
        || section.id;
      mobileSelect.appendChild(option);
    });

    mobileSelect.addEventListener('change', () => {
      const target = document.getElementById(mobileSelect.value);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => { mobileSelect.value = ''; }, 600);
      }
    });

    const updateMobileNav = () => {
      let currentId = sections[0]?.id || '';
      const atBottom = (window.innerHeight + window.scrollY) >= (document.body.scrollHeight - 40);
      if (atBottom) {
        currentId = sections[sections.length - 1].id;
      } else {
        sections.forEach(section => {
          if (section.getBoundingClientRect().top <= window.innerHeight * 0.3) {
            currentId = section.id;
          }
        });
      }
      if (document.activeElement !== mobileSelect) {
        mobileSelect.value = currentId;
      }
    };
    window.addEventListener('scroll', updateMobileNav, { passive: true });
    updateMobileNav();
  }
}

function initEggDashboardSignup() {
  const form = document.getElementById('eggDashboardSignupForm');
  const status = document.getElementById('eggDashboardSignupStatus');
  if (!form || !status) return;

  const setStatus = text => {
    status.textContent = text || '';
  };

  Array.from(form.querySelectorAll('input')).forEach(input => {
    input.addEventListener('input', () => setStatus(''));
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const firstName = form.elements.firstName?.value?.trim() || '';
    const lastName = form.elements.lastName?.value?.trim() || '';
    const email = form.elements.email?.value?.trim() || '';
    const interests = [];
    if (form.elements.eggUpdates?.checked) interests.push('Egg Executive Monthly Updates');
    if (form.elements.layerResearch?.checked) interests.push('Other Innovate Animal Ag Layer Research');

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    setStatus('Submitting…');

    // Brevo (through the IAA website) adds them to the Egg Chartbook list, and to
    // the main newsletter list if they ticked the research box. The Google
    // Sheet keeps its copy as a backup.
    const brevoBody = new FormData();
    brevoBody.append('firstName', firstName);
    brevoBody.append('lastName', lastName);
    brevoBody.append('email', email);
    if (form.elements.layerResearch?.checked) brevoBody.append('layerResearch', '1');

    const ok = response => {
      if (!response.ok) throw new Error('Network error');
    };
    Promise.allSettled([
      fetch('https://innovateanimalag.org/api/egg-chartbook-signup', { method: 'POST', body: brevoBody }).then(ok),
      fetch('https://script.google.com/macros/s/AKfycbx9JZ0nE9lMeJFL9atk8tgTvbc-KgVyJCX3eutpBkf9kuKMUWL0JkTPU6Yut7RP6sS0Bw/exec', {
        method: 'POST',
        body: JSON.stringify({ firstName, lastName, email, interests })
      }).then(ok)
    ])
      .then(results => {
        if (!results.some(result => result.status === 'fulfilled')) throw new Error('Network error');
        setStatus('Thank you! You have been signed up.');
        form.reset();
      })
      .catch(() => {
        setStatus('Something went wrong. Please try again.');
      })
      .finally(() => {
        if (submitBtn) submitBtn.disabled = false;
      });
  });
}

function alignValues(primaryDates, secondaryDates, secondaryValues) {
  const map = Object.fromEntries(secondaryDates.map((date, idx) => [date, secondaryValues[idx]]));
  return primaryDates.map(date => map[date] ?? null);
}

function seasonalPayload(dates, values, range, minYear) {
  const map = buildYearMonthMap(dates, values);
  const years = Object.keys(map).map(Number).sort((a, b) => a - b);
  const current = years[years.length - 1];
  const previous = years.includes(current - 1) ? current - 1 : years[years.length - 2];
  const historyPool = years.filter(year => year < previous && (!minYear || year >= minYear));
  const avgYears = historyYearsForRange(historyPool, range, minYear);
  return {
    current,
    previous,
    currentValues: monthsForYear(map, current),
    previousValues: previous ? monthsForYear(map, previous) : Array(12).fill(null),
    averageValues: avgYears.length ? averageMonths(map, avgYears) : Array(12).fill(null),
    averageLabel: avgYears.length ? `${avgYears[0]}-${avgYears[avgYears.length - 1]} Avg` : 'History Avg'
  };
}

function boostEggLineDataset(entry) {
  const effectiveType = entry.type || 'line';
  if (effectiveType !== 'line') return entry;
  return Object.assign({}, entry, {
    borderWidth: (entry.borderWidth ?? 3.4) + (isMobileWidth() ? 0 : 1)
  });
}

function renderEggLineChart(id, labels, datasets, yLabel, extra = {}) {
  renderLineChart(id, labels, datasets.map(boostEggLineDataset), yLabel, extra);
}

function renderEggStackedAreaChart(id, labels, datasets, yLabel, y2Label, extra = {}) {
  renderStackedAreaChart(id, labels, datasets.map(boostEggLineDataset), yLabel, y2Label, extra);
}

function renderMixedChart(id, labels, datasets, yLabel, y2Label, extra = {}) {
  const ctx = document.getElementById(id);
  if (!ctx) return;
  destroyChart(id);
  const normalizedDatasets = datasets.map(entry => {
    const boosted = boostEggLineDataset(entry);
    const isBar = (boosted.type || 'bar') === 'bar';
    const styled = isBar ? Object.assign({}, boosted, {
      borderWidth: 0, borderColor: 'transparent',
      hoverBorderWidth: 0, hoverBorderColor: 'transparent'
    }) : boosted;
    return Object.assign(
      { order: styled.type === 'line' ? 0 : 10 },
      styled
    );
  });
  charts[id] = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: normalizedDatasets },
    options: baseOptions(yLabel, Object.assign({ chartId: id, y2: y2Label, maxTicks: 12 }, extra))
  });
}

function renderEuPenetrationChart() {
  const canvas = document.getElementById('euPenetrationChart');
  if (!canvas || !window.Chart) return;

  // Static forecast data from the 2026 In-Ovo Sexing Market Penetration Report.
  // x = fractional year (e.g. 2026.42 ≈ June 1, 2026); base = point estimate, band = [x, low, high].
  const COMMERCIAL = {
    base: [[2019, 0.1], [2020, 0.5], [2021, 1.0], [2022, 1.7], [2023, 7.0], [2024.25, 23.0], [2025.25, 33.6], [2026.42, 39.9]],
    band: [[2023, 7.0, 7.0], [2024.25, 20.0, 27.0], [2025.25, 30.2, 36.6], [2026.42, 36.2, 43.3]]
  };
  const ALL_HENS = {
    base: [[2019, 0.1], [2020, 0.5], [2021, 1.0], [2022, 1.7], [2023, 7.0], [2024.25, 21.0], [2025.25, 29.2], [2026.42, 35.4]],
    band: [[2023, 7.0, 7.0], [2024.25, 18.0, 23.0], [2025.25, 26.3, 31.7], [2026.42, 32.2, 38.3]]
  };
  const X_MIN = 2019, X_MAX = 2026.65, Y_MAX = 50;
  const C = { navy: DASH_COLORS.navy, orange: DASH_COLORS.orange, band: 'rgba(147, 149, 152, 0.16)' };

  const toggle = document.getElementById('euPenetrationToggle');
  const subtitle = document.getElementById('euPenetrationSub');
  let includeBackyard = toggle ? toggle.checked : false;
  let isMobile = isMobileWidth();

  const activeSeries = () => includeBackyard ? ALL_HENS : COMMERCIAL;
  const activeLabel = () => includeBackyard ? 'Including Backyard Flocks' : 'Commercial Scale Production';
  const activeColor = () => includeBackyard ? C.navy : C.orange;

  function dateForX(x) {
    if (Math.abs(x - 2024.25) < 0.01) return 'April 1, 2024';
    if (Math.abs(x - 2025.25) < 0.01) return 'April 1, 2025';
    if (Math.abs(x - 2026.42) < 0.01) return 'June 1, 2026';
    if (Math.abs(x - Math.round(x)) < 0.01) return 'January 1, ' + Math.round(x);
    return String(x);
  }
  function nearestBand(series, x) {
    for (let i = 0; i < series.band.length; i += 1) {
      if (Math.abs(series.band[i][0] - x) < 0.01) return series.band[i];
    }
    return null;
  }

  const directLabels = {
    id: 'euPenetrationLabels',
    afterDatasetsDraw(chart) {
      const series = activeSeries(), color = activeColor(), meta = chart.getDatasetMeta(2), ctx = chart.ctx;
      const firstLabelIndex = series.base.length - 3;
      ctx.save();
      for (let dataIndex = firstLabelIndex; dataIndex < series.base.length; dataIndex += 1) {
        const point = meta.data[dataIndex];
        if (!point) continue;
        const isEnd = dataIndex === series.base.length - 1;
        const isFirst = dataIndex === firstLabelIndex;
        const xOffset = isEnd ? -10 : (isFirst ? -8 : 0);
        ctx.textAlign = isEnd ? 'right' : 'center';
        ctx.fillStyle = color;
        ctx.font = '700 ' + (isMobile ? 13 : 16) + 'px Lexend, sans-serif';
        ctx.fillText(Math.round(series.base[dataIndex][1]) + '%', point.x + xOffset, point.y - (isMobile ? 13 : 17));
      }
      ctx.restore();
    }
  };

  function draw() {
    isMobile = isMobileWidth();
    const existing = Chart.getChart(canvas);
    if (existing) existing.destroy();
    if (subtitle) {
      subtitle.textContent = includeBackyard
        ? 'Share of EU layer hens sexed in-ovo (including backyard production), as of June 1, 2026'
        : 'Share of EU commercial layer hens sexed in-ovo, as of June 1, 2026';
    }
    const series = activeSeries(), color = activeColor();
    const estimates = series.base.map(([x, value]) => {
      const range = nearestBand(series, x);
      return [dateForX(x), value, range && range[1] !== range[2] ? range[1] : '', range && range[1] !== range[2] ? range[2] : ''];
    });
    canvas.setAttribute('aria-label', `EU In-Ovo Sexing Market Penetration. Line chart. ${subtitle ? subtitle.textContent : ''}. `
      + estimates.map(([date, value, low, high]) => `${date}: ${value}%${low === '' ? '' : `, range ${low}% to ${high}%`}`).join('. ') + '.');
    const bandEdge = { borderColor: 'transparent', borderWidth: 0, pointRadius: 0, pointHoverRadius: 0, tension: 0.12, order: 10 };
    charts.euPenetrationChart = new Chart(canvas, {
      type: 'line',
      data: {
        exportTable: {
          header: ['Date', `${activeLabel()} (% of hens)`, 'Low estimate', 'High estimate'],
          rows: estimates
        },
        datasets: [
          Object.assign({ label: '__low', data: series.band.map(b => ({ x: b[0], y: b[1] })), backgroundColor: 'transparent', fill: false }, bandEdge),
          Object.assign({ label: '__high', data: series.band.map(b => ({ x: b[0], y: b[2] })), backgroundColor: C.band, fill: '-1' }, bandEdge),
          {
            label: activeLabel(), order: 0,
            data: series.base.map(p => ({ x: p[0], y: p[1] })),
            borderColor: color, backgroundColor: color, borderWidth: isMobile ? 3 : 4, tension: 0.12, fill: false,
            pointStyle: 'circle',
            pointRadius: c => c.dataIndex >= series.base.length - 3 ? (isMobile ? 4 : 5) : 0,
            pointHoverRadius: 6, pointBorderColor: '#fff', pointBorderWidth: 3
          }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: true, aspectRatio: mobileAspectRatio(1.7),
        layout: { padding: { top: 12, right: isMobile ? 60 : 92, bottom: 2, left: 4 } },
        interaction: { mode: 'nearest', axis: 'xy', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            mode: 'nearest', intersect: false,
            filter: item => item.dataset.label.indexOf('__') !== 0,
            callbacks: {
              title: items => items && items[0] ? dateForX(items[0].parsed.x) : '',
              label(ctx) {
                const band = nearestBand(series, ctx.parsed.x);
                let line = activeLabel() + ': ' + ctx.parsed.y.toFixed(1) + '%';
                if (band) line += ' (' + band[1].toFixed(1) + '–' + band[2].toFixed(1) + '% range)';
                return line;
              }
            }
          }
        },
        scales: {
          x: {
            type: 'linear', min: X_MIN, max: X_MAX,
            afterBuildTicks(scale) {
              const ticks = [];
              for (let year = Math.ceil(X_MIN); year <= Math.floor(X_MAX); year += 1) ticks.push({ value: year });
              scale.ticks = ticks;
            },
            ticks: { color: '#627684', maxRotation: 0, minRotation: 0, padding: isMobile ? 6 : 10, autoSkip: false, font: { size: isMobile ? 10 : 13 }, callback: v => Math.round(v) },
            border: { display: true, color: 'rgba(1, 48, 70, 0.12)' }, grid: { drawOnChartArea: false, drawTicks: true, tickLength: 6 }
          },
          y: {
            min: 0, max: Y_MAX,
            ticks: { color: '#627684', padding: isMobile ? 6 : 10, stepSize: 10, font: { size: isMobile ? 10 : 13 }, callback: v => v + '%' },
            border: { display: false }, grid: { color: 'rgba(1, 48, 70, 0.045)' }
          }
        }
      },
      plugins: [directLabels]
    });
  }

  if (toggle && !toggle.dataset.euBound) {
    toggle.dataset.euBound = '1';
    toggle.addEventListener('change', () => { includeBackyard = toggle.checked; draw(); });
  }
  draw();
}

async function bootEggDashboard() {
  initEggSidebarNav();
  initEggDashboardSignup();
  setChartSources();
  const response = await fetch(`data.json?v=${Date.now()}`);
  const D = await response.json();

  setText('updatedStamp', D.updated);
  setText('coverageStamp', 'Monthly chartbook-inspired egg market view');
  setText('statusStamp', 'Fresh USDA + APHIS series powering egg supply, disease, and price monitoring');

  const pulletLatest = latestNonNull(D.nass_pullets.dates, D.nass_pullets.values);
  const feedLatest = latestNonNull(D.feed_index.dates || [], D.feed_index.index || []);
  if (D.feed_index.base_date) {
    const feedSub = document.getElementById('feedIndexSub');
    if (feedSub) {
      const comp = D.feed_index.composition || {};
      const cornPct = comp.corn != null ? Math.round(comp.corn * 100) : 67;
      const soyPct = comp.soymeal != null ? Math.round(comp.soymeal * 100) : 22;
      const calciumPct = comp.calcium != null ? Math.round(comp.calcium * 100) : 8;
      const otherPct = comp.other != null ? Math.round(comp.other * 100) : 3;
      feedSub.textContent = `Estimated delivered cost: ${cornPct}% corn, ${soyPct}% soybean meal, ${calciumPct}% calcium, ${otherPct}% other, plus milling and freight`;
    }
  }
  setText('kpiEggPrice', D.kpi.egg_index_price != null ? `${fmtNum(D.kpi.egg_index_price, 2)}¢` : '—');
  setText('kpiEggPriceSub', D.kpi.egg_index_date ? `Wholesale large caged · ${fmtDate(D.kpi.egg_index_date)}` : 'Latest shell egg index');
  setText('kpiRetailEgg', D.kpi.retail_egg_price != null ? `$${fmtNum(D.kpi.retail_egg_price, 2)}` : '—');
  setText('kpiRetailEggSub', D.kpi.retail_egg_date ? `National retail · ${fmtDate(D.kpi.retail_egg_date)}` : 'Retail feature price');
  setText('kpiLayers', D.kpi.layer_count != null ? fmtM(D.kpi.layer_count) : '—');
  setText('kpiLayersSub', D.kpi.layer_period || 'Layer inventory');
  setText('kpiPullets', pulletLatest.value != null ? fmtM(pulletLatest.value) : '—');
  setText('kpiPulletsSub', pulletLatest.date ? `Replacement pullets · ${fmtYM(pulletLatest.date)}` : 'Replacement pullets');
  setText('kpiHpai', D.kpi.hpai_30d_detections != null ? fmtNum(D.kpi.hpai_30d_detections) : '—');
  setText('kpiHpaiSub', D.kpi.hpai_30d_birds ? `${fmtM(D.kpi.hpai_30d_birds)} birds in last 30 days` : '30-day HPAI activity');
  setText('kpiFeed', feedLatest.value != null ? fmtNum(feedLatest.value, 1) : 'N/A');
  setText('kpiFeedSub', feedLatest.date ? `Index 100 = ${fmtDate(D.feed_index.base_date)} · latest ${fmtDate(feedLatest.date)}` : 'Feed index not ingested');

  registerRangeControl({
    chartId: 'retailFeatureChart',
    options: ['6m', '1y', '3y', 'all'],
    defaultRange: '3y',
    renderer(range) {
      const dates = D.retail_egg_feature.dates;
      const raw = D.retail_egg_feature.rate;
      const rolled = rollingAverage(D.retail_egg_feature.rate, 4);
      const { start, end } = getRangeSlice(dates, range);
      const [yMin, yMax] = axisLimits(raw.slice(start, end), 0, 60, 10);
      renderEggLineChart(
        'retailFeatureChart',
        dates.slice(start, end),
        [
          dataset('Weekly feature rate', raw.slice(start, end), 'rgba(1, 48, 70, 0.10)', {
            borderColor: 'rgba(1, 48, 70, 0.10)',
            backgroundColor: 'transparent',
            borderDash: [7, 5],
            borderWidth: 2.4,
            order: 10
          }),
          dataset('4-week average', rolled.slice(start, end), DASH_COLORS.orange, { order: 0 })
        ],
        'Feature rate (%)',
        { yMin, yMax }
      );
    }
  });

  registerRangeControl({
    chartId: 'pulletClimbChart',
    options: ['1y', '2y', '5y', 'all'],
    defaultRange: '5y',
    renderer(range) {
      const { start, end } = getRangeSlice(D.nass_pullets.dates, range);
      const minStart = D.nass_pullets.dates.findIndex(date => date >= '2016-01');
      const clampedStart = range === 'all' && minStart !== -1 ? Math.max(start, minStart) : start;
      const pullets = D.nass_pullets.values.slice(clampedStart, end).map(v => v / 1e6);
      const [yMin, yMax] = axisLimits(pullets, 110, 150, 5);
      renderBarChart(
        'pulletClimbChart',
        D.nass_pullets.dates.slice(clampedStart, end),
        [dataset('Pullets', pullets, DASH_COLORS.navy, { backgroundColor: DASH_COLORS.navy, borderWidth: 1 })],
        'Pullets',
        { yMin, yMax, yTickCallback: value => fmtCompactMillions(value) }
      );
    }
  });

  registerRangeControl({
    chartId: 'hpaiDetectionsChart',
    options: ['1y', '3y', 'all'],
    defaultRange: 'all',
    renderer(range) {
      const { start, end } = getRangeSlice(D.hpai_summary.dates, range);
      renderBarChart(
        'hpaiDetectionsChart',
        D.hpai_summary.dates.slice(start, end),
        [dataset('Detections', D.hpai_summary.detections.slice(start, end), DASH_COLORS.navy, { backgroundColor: DASH_COLORS.navy, borderWidth: 1 })],
        'Detections'
      );
    }
  });

  registerRangeControl({
    chartId: 'hpaiLayersChart',
    options: ['1y', '3y', 'all'],
    defaultRange: 'all',
    renderer(range) {
      const { start, end } = getRangeSlice(D.hpai_layers.dates, range);
      const categoryBreakdown = (D.hpai_layers.categories || []).map(category => ({
        label: category,
        birds: (D.hpai_layers.birds_by_category?.[category] || []).slice(start, end)
      }));
      renderBarChart(
        'hpaiLayersChart',
        D.hpai_layers.dates.slice(start, end),
        [dataset('Commercial layers impacted', D.hpai_layers.birds.slice(start, end), DASH_COLORS.orange, {
          backgroundColor: DASH_COLORS.orange,
          borderWidth: 1,
          categoryBreakdown
        })],
        'Birds',
        {
          yTickCallback: value => fmtMillionsAxis(value),
          tooltip: {
            callbacks: {
              title(items) {
                if (!items.length) return '';
                const item = items[0];
                const totalBirds = item.parsed?.y || 0;
                return [fmtTooltipDate(item.label), `Total: ${fmtBirdCount(totalBirds)}`];
              },
              label(context) {
                const breakdown = context.dataset.categoryBreakdown || [];
                const lines = [];
                breakdown.forEach(entry => {
                  const birds = entry.birds?.[context.dataIndex] || 0;
                  if (birds) {
                    lines.push(`${entry.label}: ${fmtBirdCount(birds)}`);
                  }
                });
                return lines.length ? lines : [context.dataset.label];
              }
            }
          }
        }
      );
    }
  });

  registerRangeControl({
    chartId: 'trailingProdChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: 'all',
    renderer(range) {
      const dates = D.nass_egg_production.dates_table;
      const values = rollingSum(D.nass_egg_production.table.map(v => v / 1e9), 3);
      const { start, end } = getRangeSlice(dates, range);
      renderEggLineChart(
        'trailingProdChart',
        dates.slice(start, end),
        [dataset('3-month trailing table egg production', values.slice(start, end), '#a23508')],
        'Billion eggs',
        { yTickCallback: value => fmtNum(value, 1) }
      );
    }
  });

  registerRangeControl({
    chartId: 'monthlyProdChart',
    options: ['2y', '5y', '10y', 'all'],
    defaultRange: '5y',
    renderer(range) {
      const payload = seasonalPayload(D.nass_egg_production.dates_table, D.nass_egg_production.table.map(v => v / 1e9), range, 2010);
      const [yMin, yMax] = axisLimits([...payload.previousValues, ...payload.currentValues, ...payload.averageValues], 6.5, 8.5, 0.5);
      renderMixedChart(
        'monthlyProdChart',
        MON_SHORT,
        [
          dataset(String(payload.previous), payload.previousValues, DASH_COLORS.navy, { type: 'bar', backgroundColor: DASH_COLORS.navy, borderWidth: 1 }),
          dataset(String(payload.current), payload.currentValues, DASH_COLORS.orange, { type: 'bar', backgroundColor: '#F6851F', borderWidth: 1 }),
          dataset(payload.averageLabel, payload.averageValues, DASH_COLORS.gold, {
            type: 'line',
            showLine: false,
            borderWidth: 0,
            pointStyle: 'rectRot',
            pointRadius: 7,
            pointHoverRadius: 8,
            pointBackgroundColor: DASH_COLORS.gold,
            pointBorderColor: DASH_COLORS.gold
          })
        ],
        'Billion eggs',
        undefined,
        { yMin, yMax }
      );
    }
  });

  registerRangeControl({
    chartId: 'rolChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: '3y',
    renderer(range) {
      const dates = D.nass_rate_of_lay.dates_table;
      const values = D.nass_rate_of_lay.table;
      const avg = rollingAverage(values, 12);
      const { start, end } = getRangeSlice(dates, range);
      const [yMin, yMax] = range === 'all'
        ? axisLimits(values, 75, 85, 1)
        : axisLimits(values.slice(start, end), 80, 84, 1);
      const axisBounds = { yMin, yMax };
      renderMixedChart(
        'rolChart',
        dates.slice(start, end),
        [
          dataset('Table layer rate of lay', values.slice(start, end), DASH_COLORS.navy, { type: 'bar', backgroundColor: DASH_COLORS.navy, borderWidth: 1 }),
          dataset('12-Month Rolling Average', avg.slice(start, end), DASH_COLORS.orange, { type: 'line', backgroundColor: DASH_COLORS.orange, fill: false })
        ],
        'Eggs / 100 layers / day',
        undefined,
        axisBounds
      );
    }
  });

  registerRangeControl({
    chartId: 'breakersChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: '1y',
    renderer(range) {
      const dates = D.nass_shell_broken.dates;
      const brokenEggs = D.nass_shell_broken.dozen.map(v => (v * 12) / 1e9);
      const tableProdBillions = alignValues(dates, D.nass_egg_production.dates_table, D.nass_egg_production.table).map(v => v != null ? v / 1e9 : null);
      const brokenShare = brokenEggs.map((value, idx) => value != null && tableProdBillions[idx] ? (value / tableProdBillions[idx]) * 100 : null);
      const { start, end } = getRangeSlice(dates, range);
      const [yMin, yMax] = axisLimits(brokenEggs.slice(start, end), 1.5, 2.75, 0.25);
      const [y2Min, y2Max] = axisLimits(brokenShare.slice(start, end), 27, 35, 1);
      renderMixedChart(
        'breakersChart',
        dates.slice(start, end),
        [
          dataset('Eggs delivered to breakers', brokenEggs.slice(start, end), DASH_COLORS.orange, {
            backgroundColor: DASH_COLORS.orange,
            borderColor: DASH_COLORS.orange,
            type: 'bar'
          }),
          dataset('% of total production', brokenShare.slice(start, end), DASH_COLORS.navy, {
            yAxisID: 'y2',
            type: 'line',
            borderDash: [8, 6],
            totalProduction: tableProdBillions.slice(start, end)
          })
        ],
        'Billion eggs',
        '% of production',
        {
          yMin,
          yMax,
          y2Min,
          y2Max,
          tooltip: {
            callbacks: {
              footer(items) {
                if (!items.length) return '';
                const item = items.find(entry => entry.dataset?.totalProduction) || items[0];
                const totalProduction = item.dataset?.totalProduction?.[item.dataIndex];
                if (totalProduction == null) return '';
                return `Monthly table egg production: ${fmtNum(totalProduction, 1)}B`;
              }
            }
          }
        }
      );
    }
  });

  if ((D.eggs_processed.dates || []).length) {
    registerRangeControl({
      chartId: 'eggsProcessedMixChart',
      options: ['6m', '1y', '3y', 'all'],
      defaultRange: '1y',
      renderer(range) {
        const dates = D.eggs_processed.dates;
        const classes = [
          ['Liquid Whole', DASH_COLORS.orange],
          ['Liquid White', DASH_COLORS.sky],
          ['Liquid Yolk', DASH_COLORS.navy],
          ['Dried', DASH_COLORS.gold]
        ];
        const totals = dates.map((_, idx) => classes.reduce((sum, [name]) => sum + (D.eggs_processed.series[name]?.[idx] || 0), 0));
        const { start, end } = getRangeSlice(dates, range);
        const datasets = classes.map(([name, color], idx) => dataset(
          name,
          dates.map((_, rowIdx) => {
            const total = totals[rowIdx];
            const value = D.eggs_processed.series[name]?.[rowIdx] || 0;
            return total ? (value / total) * 100 : null;
          }).slice(start, end),
          color,
          {
            stack: 'processed_mix',
            fill: idx === 0 ? 'origin' : '-1',
            order: 20,
            borderWidth: 2,
            pointRadius: 0,
            backgroundColor: color
          }
        ));
        renderEggStackedAreaChart(
          'eggsProcessedMixChart',
          dates.slice(start, end),
          datasets,
          '% of selected output',
          undefined,
          { yMin: 0, yMax: 100 }
        );
      }
    });
  } else {
    showPlaceholder('eggsProcessedMixWrap', 'Weekly processed-egg data is not loaded in this environment yet.');
  }

  insertRangeControls('tableLayersChart', []);
  {
    const map = buildYearMonthMap(D.nass_layers.dates_table, D.nass_layers.table);
    const estimateMap = buildYearMonthMap(D.nass_layers.dates_table, D.nass_layers.estimate || []);
    const historyYears = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024].filter(year => map[year]);
    const highlightedYears = [2025, 2026].filter(year => map[year]);
    const layerSets = [
      ...historyYears.map(year =>
        dataset(String(year), monthsForYear(map, year), 'rgba(154, 163, 171, 0.52)', {
          borderWidth: 1.8,
          backgroundColor: 'rgba(154, 163, 171, 0.52)',
          pointRadius: 0,
          pointHoverRadius: 0,
          order: 10,
          legendKey: 'history-table-layers',
          legendLabel: '2016-2024'
        })
      ),
      ...(map[2025] ? [dataset('2025', monthsForYear(map, 2025), DASH_COLORS.orange, {
        borderWidth: 4.4,
        order: 0
      })] : []),
      ...(map[2026] ? [dataset('2026', monthsForYear(map, 2026), DASH_COLORS.gold, {
        borderWidth: 4.4,
        order: 0
      })] : []),
      ...(estimateMap[2026] ? [dataset('2026 IAA Model Prediction', monthsForYear(estimateMap, 2026), DASH_COLORS.navy, {
        borderDash: [12, 7],
        borderWidth: 3.2,
        fill: false,
        order: 0
      })] : [])
    ];
    const fallbackYears = highlightedYears.length ? highlightedYears : historyYears.slice(-2);
    renderEggLineChart(
      'tableLayersChart',
      MON_SHORT,
      layerSets.length ? layerSets : fallbackYears.map(year => dataset(String(year), monthsForYear(map, year), DASH_COLORS.slate)),
      'Hens',
      { maxTicks: 12, yTickCallback: value => fmtMillionsAxis(value), tooltip: { filter: item => !item.dataset.legendKey } }
    );
  }

  insertRangeControls('eggInventoryChart', []);
  if ((D.egg_inventory?.dates || []).length && D.egg_inventory.series?.['6-Area']) {
    const invDates = D.egg_inventory.dates;
    const invValues = D.egg_inventory.series['6-Area'];
    const WEEK_SLOTS = 53;

    // Bucket each weekly reading into a week-of-year slot (0..52), per calendar year.
    const invByYear = {};
    invDates.forEach((dt, i) => {
      const v = invValues[i];
      if (v == null) return;
      const parsed = parseAxisDate(dt);
      if (!parsed) return;
      const dayOfYear = Math.floor((parsed.date - Date.UTC(parsed.year, 0, 1)) / 86400000) + 1;
      const slot = Math.min(WEEK_SLOTS - 1, Math.max(0, Math.floor((dayOfYear - 1) / 7)));
      if (!invByYear[parsed.year]) invByYear[parsed.year] = {};
      invByYear[parsed.year][slot] = v; // last reading in the slot wins
    });
    const weeksForYear = year => Array.from({ length: WEEK_SLOTS }, (_, slot) => invByYear[year]?.[slot] ?? null);

    // Month-aligned x labels + per-slot tooltip titles, from a reference (non-leap) year.
    const invLabels = [];
    const invWeekTitles = [];
    let lastMonth = -1;
    for (let slot = 0; slot < WEEK_SLOTS; slot += 1) {
      const ref = new Date(Date.UTC(2023, 0, 1 + slot * 7));
      const month = ref.getUTCMonth();
      invLabels.push(month !== lastMonth ? MON_SHORT[month] : '');
      invWeekTitles.push(`Wk of ${MON_SHORT[month]} ${ref.getUTCDate()}`);
      lastMonth = month;
    }

    const invHistoryYears = [2020, 2021, 2022, 2023, 2024].filter(year => invByYear[year]);
    const invSets = [
      ...invHistoryYears.map(year =>
        dataset(String(year), weeksForYear(year), 'rgba(154, 163, 171, 0.52)', {
          borderWidth: 1.2,
          backgroundColor: 'rgba(154, 163, 171, 0.52)',
          pointRadius: 0,
          pointHoverRadius: 0,
          order: 10,
          legendKey: 'history-egg-inventory',
          legendLabel: invHistoryYears.length
            ? `${invHistoryYears[0]}-${invHistoryYears[invHistoryYears.length - 1]}`
            : 'History'
        })
      ),
      ...(invByYear[2025] ? [dataset('2025', weeksForYear(2025), DASH_COLORS.orange, {
        borderWidth: 2.8,
        order: 0
      })] : []),
      ...(invByYear[2026] ? [dataset('2026', weeksForYear(2026), DASH_COLORS.gold, {
        borderWidth: 2.8,
        order: 0
      })] : [])
    ];

    const invCtx = document.getElementById('eggInventoryChart');
    if (invSets.length && invCtx) {
      destroyChart('eggInventoryChart');
      const invOpts = baseOptions('Thousand cases', {
        chartId: 'eggInventoryChart',
        maxTicks: 12,
        tooltip: {
          filter: item => item.raw != null && !item.dataset.legendKey,
          callbacks: { title: items => (items && items[0]) ? invWeekTitles[items[0].dataIndex] : '' }
        }
      });
      // Weekly category axis: render a tick only at the first slot of each month.
      invOpts.scales.x.afterBuildTicks = scale => {
        scale.ticks = scale.getLabels().reduce((out, label, index) => {
          if (label) out.push({ value: index });
          return out;
        }, []);
      };
      charts['eggInventoryChart'] = new Chart(invCtx, {
        type: 'line',
        data: { labels: invLabels, exportLabels: invWeekTitles, datasets: invSets.map(boostEggLineDataset) },
        options: invOpts
      });
    } else {
      showPlaceholder('eggInventoryWrap', 'Weekly shell egg inventory data is not loaded in this environment yet.');
    }

    // Companion chart: trailing-4-week-average inventory vs. the same weeks a
    // year earlier (% Y/Y), over calendar time. Green above prior year, red below.
    const invYoYByDate = invDates.map(dt => {
      const parsed = parseAxisDate(dt);
      if (!parsed) return null;
      const dayOfYear = Math.floor((parsed.date - Date.UTC(parsed.year, 0, 1)) / 86400000) + 1;
      const s = Math.min(WEEK_SLOTS - 1, Math.max(0, Math.floor((dayOfYear - 1) / 7)));
      const cur = invByYear[parsed.year];
      const prev = invByYear[parsed.year - 1];
      if (!cur || !prev || s < 3) return null;
      let cs = 0;
      let ps = 0;
      for (let k = s - 3; k <= s; k += 1) {
        if (cur[k] == null || prev[k] == null) return null;
        cs += cur[k];
        ps += prev[k];
      }
      return ps ? (cs / ps - 1) * 100 : null;
    });
    if (document.getElementById('eggInventoryYoYChart') && invYoYByDate.some(v => v != null)) {
      registerRangeControl({
        chartId: 'eggInventoryYoYChart',
        options: ['1y', '2y', '3y', '5y', 'all'],
        defaultRange: '3y',
        renderer(range) {
          const { start, end } = getRangeSlice(invDates, range);
          renderBarChart(
            'eggInventoryYoYChart',
            invDates.slice(start, end),
            [dataset('4-wk avg Y/Y', invYoYByDate.slice(start, end), '#16a34a', {
              backgroundColor: ctx => (ctx.raw != null && ctx.raw < 0) ? '#dc2626' : '#16a34a'
            })],
            'Y/Y change',
            {
              maxTicks: 8,
              yTickCallback: value => `${value > 0 ? '+' : ''}${fmtNum(value, 0)}%`,
              tooltip: {
                callbacks: {
                  label(context) {
                    const v = context.parsed?.y;
                    if (v == null || !Number.isFinite(v)) return '';
                    return `${v > 0 ? '+' : ''}${fmtNum(v, 1)}% vs. prior year`;
                  }
                }
              }
            }
          );
        }
      });
    } else {
      showPlaceholder('eggInventoryYoYWrap', 'Weekly shell egg inventory data is not loaded in this environment yet.');
    }
  } else {
    showPlaceholder('eggInventoryWrap', 'Weekly shell egg inventory data is not loaded in this environment yet.');
    showPlaceholder('eggInventoryYoYWrap', 'Weekly shell egg inventory data is not loaded in this environment yet.');
  }

  registerRangeControl({
    chartId: 'tableLayersTrendChart',
    options: ['1y', '3y', '5y', '10y', 'all'],
    defaultRange: '5y',
    renderer(range) {
      const dates = D.nass_layers.dates_table;
      const values = D.nass_layers.table.map(v => v != null ? v : null);
      const estimate = (D.nass_layers.estimate || []).map(v => v != null ? v : null);
      const { start, end } = getRangeSlice(dates, range);
      renderEggLineChart(
        'tableLayersTrendChart',
        dates.slice(start, end),
        [
          dataset('Table-egg layers (USDA)', values.slice(start, end), '#a23508', { fill: false }),
          dataset('IAA Model Prediction', estimate.slice(start, end), DASH_COLORS.navy, { borderDash: [12, 7], borderWidth: 3.2, fill: false })
        ],
        'Hens',
        { yTickCallback: value => fmtMillionsAxis(value) }
      );
    }
  });

  registerRangeControl({
    chartId: 'turnoverChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: '3y',
    renderer(range) {
      const dates = D.nass_layer_disposition.dates_sales;
      const slaughter = D.nass_layer_disposition.sales.map(v => v / 1e6);
      const loss = alignValues(dates, D.nass_layer_disposition.dates_loss, D.nass_layer_disposition.loss).map(v => v != null ? v / 1e6 : null);
      const { start, end } = getRangeSlice(dates, range);
      renderBarChart(
        'turnoverChart',
        dates.slice(start, end),
        [
          dataset('Sold for slaughter', slaughter.slice(start, end), DASH_COLORS.navy, { backgroundColor: DASH_COLORS.navy, borderWidth: 1 }),
          dataset('Rendered, Died, Destroyed, Composted, or Disappeared', loss.slice(start, end), DASH_COLORS.sky, { backgroundColor: DASH_COLORS.sky, borderWidth: 1 })
        ],
        'Hens',
        {
          stacked: true,
          yTickCallback: value => fmtMillionsAxis(value * 1e6),
          tooltip: {
            callbacks: {
              title(items) {
                if (!items.length) return '';
                const total = items.reduce((sum, item) => sum + (item.parsed?.y || 0), 0);
                return [fmtTooltipDate(items[0].label), `Total: ${fmtNum(total, 1)}M`];
              },
              label(context) {
                const value = Number(context.parsed?.y || 0);
                return `${context.dataset.label}: ${fmtNum(value, 1)}M`;
              }
            }
          }
        }
      );
    }
  });

  registerRangeControl({
    chartId: 'turnoverRateChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: '3y',
    renderer(range) {
      const dates = D.nass_layer_disposition.dates_sales;
      const slaughter = D.nass_layer_disposition.sales;
      const loss = alignValues(dates, D.nass_layer_disposition.dates_loss, D.nass_layer_disposition.loss).map(v => v != null ? v : 0);
      const tableLayers = alignValues(dates, D.nass_layers.dates_table, D.nass_layers.table);
      const turnoverRate = dates.map((_, idx) => {
        const flock = tableLayers[idx];
        if (flock == null || flock <= 0) return null;
        return (((slaughter[idx] || 0) + (loss[idx] || 0)) / flock) * 100;
      });
      const { start, end } = getRangeSlice(dates, range);
      const chartLabels = dates.slice(start, end);
      const chartTurnover = dates.map((_, idx) => (slaughter[idx] || 0) + (loss[idx] || 0)).slice(start, end);
      const chartFlock = tableLayers.slice(start, end);
      const chartRates = turnoverRate.slice(start, end);
      const chartDataset = dataset('Flock turnover rate', chartRates, DASH_COLORS.orange, {
        backgroundColor: DASH_COLORS.orange,
        borderWidth: 1,
        totalTurnover: chartTurnover,
        flockSize: chartFlock
      });
      const [yMin, yMax] = range === 'all' ? [] : axisLimits(chartRates, 5, 14, 1);
      const chartExtra = {
        yMin,
        yMax,
        tooltip: {
          callbacks: {
            title(items) {
              if (!items.length) return '';
              return fmtTooltipDate(items[0].label);
            },
            label(context) {
              const value = Number(context.parsed?.y || 0);
              const totalTurnover = context.dataset.totalTurnover?.[context.dataIndex] || 0;
              const flockSize = context.dataset.flockSize?.[context.dataIndex] || 0;
              return [
                `${context.dataset.label}: ${fmtNum(value, 1)}%`,
                `Total Turnover: ${fmtNum(totalTurnover / 1e6, 1)}M`,
                `Total Flock Size: ${fmtNum(flockSize / 1e6, 1)}M`
              ];
            }
          }
        }
      };
      renderBarChart(
        'turnoverRateChart',
        chartLabels,
        [chartDataset],
        '% of flock',
        chartExtra
      );
    }
  });

  registerRangeControl({
    chartId: 'moltChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: 'all',
    renderer(range) {
      const dates = D.nass_layer_disposition.dates_molted;
      const beingMolted = D.nass_layer_disposition.being_molted_pct;
      const moltCompleted = alignValues(
        dates,
        D.nass_layer_disposition.dates_molt_completed || [],
        D.nass_layer_disposition.molt_completed_pct || []
      );
      const { start, end } = getRangeSlice(dates, range);
      renderLineChart(
        'moltChart',
        dates.slice(start, end),
        [
          dataset('Being molted', beingMolted.slice(start, end), DASH_COLORS.gold),
          dataset('Molt completed', moltCompleted.slice(start, end), DASH_COLORS.navy)
        ],
        '% of commercial egg-type layer flock'
      );
    }
  });

  if ((D.cage_free_composition.dates || []).length) {
    registerRangeControl({
      chartId: 'compositionChart',
      options: ['1y', '3y', 'all'],
      defaultRange: 'all',
      renderer(range) {
        const dates = D.cage_free_composition.dates;
        const { start, end } = getRangeSlice(dates, range);
        const [y2Min, y2Max] = axisLimits(D.cage_free_composition.cage_free_pct.slice(start, end), 15, 50, 5);
        renderEggStackedAreaChart(
          'compositionChart',
          dates.slice(start, end),
          [
            dataset('Organic', D.cage_free_composition.organic.slice(start, end).map(v => v != null ? v * 1e6 : null), '#D9F0C2', {
              stack: 'flock',
              fill: 'origin',
              order: 20,
              borderWidth: 1.6,
              pointRadius: 0,
              backgroundColor: '#D9F0C2'
            }),
            dataset('Non-Organic Cage-Free', D.cage_free_composition.non_organic_cage_free.slice(start, end).map(v => v != null ? v * 1e6 : null), DASH_COLORS.sky, {
              stack: 'flock',
              fill: '-1',
              order: 20,
              borderWidth: 1.6,
              pointRadius: 0,
              backgroundColor: '#8FCAE6'
            }),
            dataset('Conventional', D.cage_free_composition.conventional.slice(start, end).map(v => v != null ? v * 1e6 : null), DASH_COLORS.navy, {
              stack: 'flock',
              fill: '-1',
              order: 20,
              borderWidth: 1.6,
              pointRadius: 0,
              backgroundColor: '#013046'
            }),
            dataset('Cage-Free %', D.cage_free_composition.cage_free_pct.slice(start, end), DASH_COLORS.orange, {
              yAxisID: 'y2',
              order: 0,
              borderDash: [8, 6],
              borderWidth: 3.2,
              fill: false
            })
          ],
          'Hens',
          '% cage-free',
          { y2Min, y2Max, yTickCallback: value => fmtMillionsAxis(value) }
        );
      }
    });
  } else {
    showPlaceholder('compositionWrap', 'The AMS monthly cage-free PDF source is now wired into the pipeline, but this environment does not have any captured composition history yet. Once current or seeded monthly rows are loaded, this chart will render here.');
  }

  registerRangeControl({
    chartId: 'breederFlockChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: '3y',
    renderer(range) {
      const dates = D.nass_breeder_flock.dates;
      const breederLevels = D.nass_breeder_flock.egg_type.map(v => v != null ? v : null);
      const breederChange = breederLevels.map((value, idx) => idx === 0 || breederLevels[idx - 1] == null ? null : (value - breederLevels[idx - 1]));
      const { start, end } = getRangeSlice(dates, range);
      if (range === '5y' || range === 'all') {
        renderEggLineChart(
          'breederFlockChart',
          dates.slice(start, end),
          [dataset('Table-egg breeding flock', breederLevels.slice(start, end), DASH_COLORS.orange)],
          'Hens'
        );
        return;
      }
      const [y2Min, y2Max] = axisLimits(breederLevels.slice(start, end), 3250000, 5000000, 250000);
      renderMixedChart(
        'breederFlockChart',
        dates.slice(start, end),
        [
          dataset('Monthly change', breederChange.slice(start, end), DASH_COLORS.navy, { backgroundColor: DASH_COLORS.navy, type: 'bar', borderWidth: 1 }),
          dataset('Table-egg breeding flock', breederLevels.slice(start, end), DASH_COLORS.orange, { yAxisID: 'y2', type: 'line' })
        ],
        'Change (hens)',
        'Hens',
        { y2Min, y2Max }
      );
    }
  });

  insertRangeControls('chicksChart', []);
  {
    const map = buildYearMonthMap(D.nass_hatchery.dates_egg, D.nass_hatchery.egg_chicks.map(v => v / 1e6));
    const historyYears = [2021, 2022, 2023, 2024].filter(year => map[year]);
    const comparisonSets = [
      ...historyYears.map(year =>
        dataset(String(year), monthsForYear(map, year), 'rgba(154, 163, 171, 0.54)', {
          borderWidth: 1.8,
          backgroundColor: 'rgba(154, 163, 171, 0.54)',
          pointRadius: 0,
          pointHoverRadius: 0,
          order: 10,
          legendKey: 'history-egg-type-chicks',
          legendLabel: '2021-2024'
        })
      ),
      ...(map[2025] ? [dataset('2025', monthsForYear(map, 2025), DASH_COLORS.orange, {
        borderWidth: 4.2,
        order: 0
      })] : []),
      ...(map[2026] ? [dataset('2026', monthsForYear(map, 2026), DASH_COLORS.gold, {
        borderWidth: 4.2,
        pointRadius: 4,
        pointHoverRadius: 5,
        order: 0
      })] : [])
    ];
    const fallbackYears = [...historyYears, 2025, 2026].filter(year => map[year]).slice(-3);
    const [yMin, yMax] = axisLimits(comparisonSets.flatMap(set => set.data), 45, 65, 5);
    renderEggLineChart(
      'chicksChart',
      MON_SHORT,
      comparisonSets.length ? comparisonSets : fallbackYears.map(year => dataset(String(year), monthsForYear(map, year), DASH_COLORS.slate)),
      'Chicks',
      { maxTicks: 12, yMin, yMax, yTickCallback: value => fmtCompactMillions(value) }
    );
  }

  registerRangeControl({
    chartId: 'chicksTrendChart',
    options: ['1y', '3y', '5y', '10y', 'all'],
    defaultRange: '3y',
    renderer(range) {
      const dates = D.nass_hatchery.dates_egg;
      const values = D.nass_hatchery.egg_chicks.map(v => v / 1e6);
      const { start, end } = getRangeSlice(dates, range);
      const [yMin, yMax] = axisLimits(values.slice(start, end), 20, 65, 5);
      renderBarChart(
        'chicksTrendChart',
        dates.slice(start, end),
        [dataset('Egg-type chicks hatched', values.slice(start, end), '#a23508', {
          backgroundColor: '#a23508',
          borderWidth: 1
        })],
        'Chicks',
        { yMin, yMax, yTickCallback: value => fmtCompactMillions(value) }
      );
    }
  });

  registerRangeControl({
    chartId: 'pipelineChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: '3y',
    renderer(range) {
      const dates = D.nass_pullets.dates;
      const alignedTableLayers = alignValues(dates, D.nass_layers.dates_table, D.nass_layers.table);
      const pipeline = D.nass_pullets.values.map((value, idx) => value != null && alignedTableLayers[idx] ? (value / alignedTableLayers[idx]) * 100 : null);
      const { start, end } = getRangeSlice(dates, range);
      renderEggLineChart(
        'pipelineChart',
        dates.slice(start, end),
        [dataset('Pullets per 100 layers', pipeline.slice(start, end), DASH_COLORS.teal)],
        'Pullets / 100 layers'
      );
    }
  });

  /* Wholesale Prices — with Percent Change toggle */
  const wholesaleMode = { view: 'prices' };
  (function () {
    const wDates = D.egg_index.dates;
    if (!wDates.length) return;
    const lastDate = wDates[wDates.length - 1];
    wholesaleMode.baseMonth = '2026-01';

    /* USDA leaves out the undergrade price on days with too few sales. After two
       weeks without one, say so in the legend and under the chart; both clear
       themselves once USDA publishes a price again. */
    const undergradeSeries = D.egg_index.series.Undergrades || [];
    const lastUndergrade = latestNonNull(wDates, undergradeSeries).date;
    const undergradesStopped = !!lastUndergrade
      && (new Date(lastDate) - new Date(lastUndergrade)) / 86400000 > 14;
    const undergradeLabel = undergradesStopped ? `Undergrades (to ${fmtLongDateLabel(lastUndergrade)})` : 'Undergrades';
    const hasPrices = set => set.data.some(value => value != null);
    if (undergradesStopped) {
      const note = document.createElement('div');
      note.className = 'card-note';
      note.textContent = `Undergrades: USDA has had too few sales to report a price since ${fmtLongDateLabel(lastUndergrade)}.`;
      document.getElementById('wholesaleChart').closest('.card').appendChild(note);
    }

    function rebaseWholesale(values, dates, baseMonth) {
      var baseVal = null;
      for (var i = 0; i < dates.length; i++) {
        if (dates[i].startsWith(baseMonth) && values[i] != null) {
          baseVal = values[i]; break;
        }
      }
      if (!baseVal) return values;
      return values.map(function (v) {
        return v != null ? Math.round((v / baseVal - 1) * 100 * 100) / 100 : null;
      });
    }

    const wholesaleEndLabelPlugin = {
      id: 'wholesaleEndLabels',
      afterDatasetsDraw(chart) {
        const MIN_GAP = 13;
        const items = [];
        chart.data.datasets.forEach(function (ds, dsIdx) {
          const meta = chart.getDatasetMeta(dsIdx);
          if (meta.hidden) return;
          var lastIdx = -1;
          for (var i = ds.data.length - 1; i >= 0; i--) {
            if (ds.data[i] != null) { lastIdx = i; break; }
          }
          if (lastIdx === -1) return;
          const pt = meta.data[lastIdx];
          if (!pt) return;
          const v = ds.data[lastIdx];
          const sign = v > 0 ? '+' : '';
          items.push({ text: sign + v.toFixed(1) + '%', color: ds.borderColor || '#013046', x: pt.x, y: pt.y, drawY: pt.y });
        });
        items.sort(function (a, b) { return a.y - b.y; });
        for (var i = 1; i < items.length; i++) {
          var overlap = items[i - 1].drawY + MIN_GAP - items[i].drawY;
          if (overlap > 0) { items[i - 1].drawY -= overlap / 2; items[i].drawY += overlap / 2; }
        }
        for (var i = 1; i < items.length; i++) {
          var overlap = items[i - 1].drawY + MIN_GAP - items[i].drawY;
          if (overlap > 0) { items[i].drawY = items[i - 1].drawY + MIN_GAP; }
        }
        var ctx = chart.ctx;
        ctx.save();
        ctx.font = 'bold 11px Lexend, sans-serif';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        ctx.strokeStyle = '#faf8f5';
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        items.forEach(function (item) { ctx.strokeText(item.text, item.x + 6, item.drawY); });
        items.forEach(function (item) { ctx.fillStyle = item.color; ctx.fillText(item.text, item.x + 6, item.drawY); });
        ctx.restore();
      }
    };

    function renderWholesalePctChange() {
      const baseMonth = wholesaleMode.baseMonth;
      const cagedRolling = rollingAverage(D.egg_index.series.Caged || [], 5);
      const breakingStock = D.egg_index.series['Breaking Stock'] || [];
      var startIdx = 0;
      for (var i = 0; i < wDates.length; i++) {
        if (wDates[i] >= baseMonth) { startIdx = i; break; }
      }
      const slicedDates = wDates.slice(startIdx);
      const ds = [
        boostEggLineDataset(dataset('Wholesale Price', rebaseWholesale(cagedRolling.slice(startIdx), slicedDates, baseMonth), DASH_COLORS.orange)),
        boostEggLineDataset(dataset('Breaking Stock', rebaseWholesale(breakingStock.slice(startIdx), slicedDates, baseMonth), DASH_COLORS.sky)),
        boostEggLineDataset(dataset(undergradeLabel, rebaseWholesale(undergradeSeries.slice(startIdx), slicedDates, baseMonth), DASH_COLORS.teal))
      ].filter(hasPrices);
      var ctx = document.getElementById('wholesaleChart');
      if (!ctx) return;
      destroyChart('wholesaleChart');
      var opts = baseOptions('% Change', {
        chartId: 'wholesaleChart',
        tooltip: {
          callbacks: {
            label: function (context) {
              var v = context.parsed?.y;
              if (v == null || !Number.isFinite(v)) return context.dataset?.label || '';
              var sign = v > 0 ? '+' : '';
              return (context.dataset?.label ? context.dataset.label + ': ' : '') + sign + v.toFixed(1) + '%';
            }
          }
        }
      });
      opts.layout.padding.right = 62;
      charts['wholesaleChart'] = new Chart(ctx, {
        type: 'line',
        data: { labels: slicedDates, datasets: ds },
        options: opts,
        plugins: [wholesaleEndLabelPlugin]
      });
    }

    registerRangeControl({
      chartId: 'wholesaleChart',
      options: ['30d', '90d', '6m', '1y', 'all'],
      defaultRange: 'all',
      renderer(range) {
        if (wholesaleMode.view === 'pctChange') {
          renderWholesalePctChange();
          return;
        }
        const dates = wDates;
        const cagedRolling = rollingAverage(D.egg_index.series.Caged || [], 5);
        const breakingStock = D.egg_index.series['Breaking Stock'] || [];
        const { start, end } = getRangeSlice(dates, range);
        renderEggLineChart(
          'wholesaleChart',
          dates.slice(start, end),
          [
            dataset('Wholesale Price', cagedRolling.slice(start, end), DASH_COLORS.orange),
            dataset('Breaking Stock', breakingStock.slice(start, end), DASH_COLORS.sky),
            dataset(undergradeLabel, undergradeSeries.slice(start, end), DASH_COLORS.teal)
          ].filter(hasPrices),
          '¢ / dozen'
        );
      }
    });

    /* Add toggle buttons and base-month picker to toolbar */
    const toolbar = document.querySelector('.chart-toolbar[data-chart="wholesaleChart"]');
    if (!toolbar) return;
    const rangeControls = toolbar.querySelector('.range-controls[data-chart="wholesaleChart"]');
    const legend = toolbar.querySelector('.chart-legend');

    const pctBtn = document.createElement('button');
    pctBtn.type = 'button';
    pctBtn.className = 'range-btn wholesale-mode-btn';
    pctBtn.textContent = '% Change';

    const pricesBtn = document.createElement('button');
    pricesBtn.type = 'button';
    pricesBtn.className = 'range-btn wholesale-mode-btn';
    pricesBtn.textContent = 'Prices';
    pricesBtn.style.display = 'none';

    const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const minYear = 2025;
    const maxYear = parseInt(lastDate.slice(0, 4), 10);

    const baseWrap = document.createElement('div');
    baseWrap.className = 'base-month-control';
    baseWrap.style.display = 'none';

    const bLabel = document.createElement('span');
    bLabel.className = 'base-month-label';
    bLabel.textContent = 'Index date:';
    const monthSel = document.createElement('select');
    monthSel.className = 'base-month-select';
    MONTH_NAMES.forEach(function (name, i) {
      var opt = document.createElement('option');
      opt.value = String(i + 1).padStart(2, '0');
      opt.textContent = name;
      monthSel.appendChild(opt);
    });
    const yearSel = document.createElement('select');
    yearSel.className = 'base-month-select';
    for (var y = maxYear; y >= minYear; y--) {
      var opt = document.createElement('option');
      opt.value = String(y);
      opt.textContent = String(y);
      yearSel.appendChild(opt);
    }
    monthSel.value = wholesaleMode.baseMonth.slice(5, 7);
    yearSel.value = wholesaleMode.baseMonth.slice(0, 4);
    baseWrap.appendChild(bLabel);
    baseWrap.appendChild(monthSel);
    baseWrap.appendChild(yearSel);

    /* Insert into toolbar: [rangeControls] [pctBtn] [pricesBtn] [baseWrap] [legend] */
    toolbar.insertBefore(pctBtn, legend);
    toolbar.insertBefore(pricesBtn, legend);
    toolbar.insertBefore(baseWrap, legend);

    pctBtn.addEventListener('click', function () {
      wholesaleMode.view = 'pctChange';
      rangeControls.style.display = 'none';
      pctBtn.style.display = 'none';
      pricesBtn.style.display = '';
      baseWrap.style.display = '';
      renderWholesalePctChange();
    });

    pricesBtn.addEventListener('click', function () {
      wholesaleMode.view = 'prices';
      rangeControls.style.display = '';
      pctBtn.style.display = '';
      pricesBtn.style.display = 'none';
      baseWrap.style.display = 'none';
      chartRenderers['wholesaleChart'](chartRanges['wholesaleChart']);
    });

    function enforceMinMonth() {
      Array.from(monthSel.options).forEach(function (opt) {
        opt.disabled = (yearSel.value === '2025' && parseInt(opt.value, 10) < 2);
      });
      if (yearSel.value === '2025' && parseInt(monthSel.value, 10) < 2) {
        monthSel.value = '02';
      }
    }
    function onBaseChange() {
      enforceMinMonth();
      wholesaleMode.baseMonth = yearSel.value + '-' + monthSel.value;
      renderWholesalePctChange();
    }
    monthSel.addEventListener('change', onBaseChange);
    yearSel.addEventListener('change', onBaseChange);
    enforceMinMonth();
  })();

  registerRangeControl({
    chartId: 'eggPriceCompareChart',
    options: ['3y', '5y', '10y', 'all'],
    defaultRange: '5y',
    renderer(range) {
      const fredDates = D.fred_retail_egg?.dates || [];
      const fredValues = D.fred_retail_egg?.values || [];
      const { start, end } = getRangeSlice(fredDates, range);
      renderEggLineChart(
        'eggPriceCompareChart',
        fredDates.slice(start, end),
        [dataset('Price of Grade A, Large Eggs', fredValues.slice(start, end), '#a23508')],
        '$ / dozen',
        { yTickCallback: value => `$${fmtNum(value, 2)}` }
      );
    }
  });

  registerRangeControl({
    chartId: 'eggPriceSpreadChart',
    options: ['1y', '3y', '5y', 'all'],
    defaultRange: 'all',
    renderer(range) {
      const fredDates = D.fred_retail_egg?.dates || [];
      const fredValues = D.fred_retail_egg?.values || [];
      const nassByMonth = Object.fromEntries(D.nass_prices.dates_egg.map((date, idx) => [date, D.nass_prices.egg_doz[idx]]));
      const previousMonth = month => {
        if (!month || !/^\d{4}-\d{2}$/.test(month)) return null;
        const [yearStr, monthStr] = month.split('-');
        let year = Number(yearStr);
        let mon = Number(monthStr) - 1;
        if (mon === 0) {
          year -= 1;
          mon = 12;
        }
        return `${String(year).padStart(4, '0')}-${String(mon).padStart(2, '0')}`;
      };
      const spreadPairs = fredDates.map((date, idx) => {
        const retail = fredValues[idx];
        const prevNass = nassByMonth[previousMonth(date)];
        if (retail == null || prevNass == null) return null;
        return [date, retail - prevNass];
      }).filter(Boolean);
      const spreadDates = spreadPairs.map(([date]) => date);
      const spreadValues = spreadPairs.map(([, value]) => value);
      const spreadAvg = rollingAverage(spreadValues, 12);
      const { start, end } = getRangeSlice(spreadDates, range);
      renderEggLineChart(
        'eggPriceSpreadChart',
        spreadDates.slice(start, end),
        [dataset('12-month average', spreadAvg.slice(start, end), DASH_COLORS.navy)],
        '$ / dozen',
        { yTickCallback: value => `$${fmtNum(value, 2)}` }
      );
    }
  });

  if ((D.feed_index.dates || []).length) {
    registerRangeControl({
      chartId: 'feedIndexChart',
      options: ['30d', '60d', '3m', '6m', '1y', '3y', '5y', 'all'],
      defaultRange: '1y',
      renderer(range) {
        const dates = D.feed_index.dates;
        const { start, end } = getRangeSlice(dates, range);
        const baseMarkerValues = dates.map((date, idx) => (
          date === D.feed_index.base_date ? D.feed_index.index[idx] : null
        ));
        renderEggLineChart(
          'feedIndexChart',
          dates.slice(start, end),
          [
            dataset('Layer feed index', D.feed_index.index.slice(start, end), '#a23508', {
              order: 10
            }),
            dataset(`${fmtLongDateLabel(D.feed_index.base_date)} = 100`, baseMarkerValues.slice(start, end), DASH_COLORS.gold, {
              isMarker: true,
              showLine: false,
              borderWidth: 0,
              pointStyle: 'rectRot',
              pointRadius: 6,
              pointHoverRadius: 7,
              pointBackgroundColor: DASH_COLORS.gold,
              pointBorderColor: DASH_COLORS.gold,
              order: 0
            })
          ],
          'Index'
        );
      }
    });
  } else {
    showPlaceholder('feedIndexWrap', 'Feed cost inputs are not currently ingested in this environment, so this chart will populate once FRED data is loaded.');
  }

  if ((D.input_indices?.dates || []).length) {
    const iiDates = D.input_indices.dates;
    const iiBasePicker = { month: '2026-01' };

    function rebaseAsChange(seriesValues, dates, baseMonth) {
      var baseVal = null;
      for (var i = 0; i < dates.length; i++) {
        if (dates[i].startsWith(baseMonth) && seriesValues[i] != null) {
          baseVal = seriesValues[i];
          break;
        }
      }
      if (!baseVal) return seriesValues;
      return seriesValues.map(function (v) {
        return v != null ? Math.round((v / baseVal - 1) * 100 * 100) / 100 : null;
      });
    }

    const endLabelPlugin = {
      id: 'inputIndicesEndLabels',
      afterDatasetsDraw(chart) {
        const MIN_GAP = 13;
        const items = [];
        chart.data.datasets.forEach(function (ds, dsIdx) {
          const meta = chart.getDatasetMeta(dsIdx);
          if (meta.hidden) return;
          var lastIdx = -1;
          for (var i = ds.data.length - 1; i >= 0; i--) {
            if (ds.data[i] != null) { lastIdx = i; break; }
          }
          if (lastIdx === -1) return;
          const pt = meta.data[lastIdx];
          if (!pt) return;
          const v = ds.data[lastIdx];
          const sign = v > 0 ? '+' : '';
          items.push({
            text: sign + v.toFixed(1) + '%',
            color: ds.borderColor || '#013046',
            x: pt.x,
            y: pt.y,
            drawY: pt.y
          });
        });
        /* Sort by y and nudge overlapping labels apart */
        items.sort(function (a, b) { return a.y - b.y; });
        for (var i = 1; i < items.length; i++) {
          var overlap = items[i - 1].drawY + MIN_GAP - items[i].drawY;
          if (overlap > 0) {
            items[i - 1].drawY -= overlap / 2;
            items[i].drawY += overlap / 2;
          }
        }
        /* Second pass to fix any remaining overlaps after nudging */
        for (var i = 1; i < items.length; i++) {
          var overlap = items[i - 1].drawY + MIN_GAP - items[i].drawY;
          if (overlap > 0) {
            items[i].drawY = items[i - 1].drawY + MIN_GAP;
          }
        }
        const ctx = chart.ctx;
        ctx.save();
        ctx.font = 'bold 11px Lexend, sans-serif';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        ctx.strokeStyle = '#faf8f5';
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        items.forEach(function (item) {
          ctx.strokeText(item.text, item.x + 6, item.drawY);
        });
        items.forEach(function (item) {
          ctx.fillStyle = item.color;
          ctx.fillText(item.text, item.x + 6, item.drawY);
        });
        ctx.restore();
      }
    };

    function renderInputIndices() {
      const baseMonth = iiBasePicker.month;
      var startIdx = 0;
      for (var i = 0; i < iiDates.length; i++) {
        if (iiDates[i] >= baseMonth) { startIdx = i; break; }
      }
      const slicedDates = iiDates.slice(startIdx);
      const colorByLabel = {
        'Layer feed': DASH_COLORS.orange,
        Diesel: DASH_COLORS.navy,
        'Paperboard packaging': DASH_COLORS.teal,
        Electricity: DASH_COLORS.gold,
        'Anhydrous ammonia': DASH_COLORS.red,
        Urea: DASH_COLORS.slate,
        'Fertilizer (PPI)': DASH_COLORS.red
      };
      /* AMS ammonia/urea prices start Apr 2024; earlier index dates show the fertilizer PPI instead */
      const fert = D.input_indices.fertilizer;
      const hiddenLabels = {};
      if (fert) {
        if (baseMonth < fert.detail_start) {
          fert.detail.forEach(function (label) { hiddenLabels[label] = true; });
        } else if (fert.fallback) {
          hiddenLabels[fert.fallback] = true;
        }
      }
      const ctx = document.getElementById('dieselChart');
      if (!ctx) return;
      destroyChart('dieselChart');
      const ds = Object.keys(D.input_indices.series).filter(function (label) {
        return !hiddenLabels[label];
      }).map(function (label) {
        const raw = D.input_indices.series[label].slice(startIdx);
        const rebased = rebaseAsChange(raw, slicedDates, baseMonth);
        return boostEggLineDataset(dataset(label, rebased, colorByLabel[label] || DASH_COLORS.slate));
      });
      const opts = baseOptions('% Change', {
        chartId: 'dieselChart',
        tooltip: {
          callbacks: {
            label: function (context) {
              var v = context.parsed?.y;
              if (v == null || !Number.isFinite(v)) return context.dataset?.label || '';
              var sign = v > 0 ? '+' : '';
              var lbl = context.dataset?.label ? context.dataset.label + ': ' : '';
              return lbl + sign + v.toFixed(1) + '%';
            }
          }
        }
      });
      opts.layout.padding.right = 62;
      charts['dieselChart'] = new Chart(ctx, {
        type: 'line',
        data: { labels: slicedDates, datasets: ds },
        options: opts,
        plugins: [endLabelPlugin]
      });
    }

    /* Use registerRangeControl with no range options to create toolbar/legend */
    registerRangeControl({
      chartId: 'dieselChart',
      options: [],
      renderer: renderInputIndices
    });

    /* Base-month picker (two dropdowns: month + year) */
    const dieselToolbar = document.querySelector('.chart-toolbar[data-chart="dieselChart"]');
    if (dieselToolbar) {
      const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const minYear = 2023;
      const maxYear = parseInt(iiDates[iiDates.length - 1].slice(0, 4), 10);
      const baseWrap = document.createElement('div');
      baseWrap.className = 'base-month-control';
      const label = document.createElement('span');
      label.className = 'base-month-label';
      label.textContent = 'Index date:';
      const monthSel = document.createElement('select');
      monthSel.className = 'base-month-select';
      MONTH_NAMES.forEach((name, i) => {
        const opt = document.createElement('option');
        opt.value = String(i + 1).padStart(2, '0');
        opt.textContent = name;
        monthSel.appendChild(opt);
      });
      const yearSel = document.createElement('select');
      yearSel.className = 'base-month-select';
      for (let y = maxYear; y >= minYear; y--) {
        const opt = document.createElement('option');
        opt.value = String(y);
        opt.textContent = String(y);
        yearSel.appendChild(opt);
      }
      monthSel.value = iiBasePicker.month.slice(5, 7);
      yearSel.value = iiBasePicker.month.slice(0, 4);
      baseWrap.appendChild(label);
      baseWrap.appendChild(monthSel);
      baseWrap.appendChild(yearSel);
      dieselToolbar.insertBefore(baseWrap, dieselToolbar.querySelector('.chart-legend'));
      function onBaseChange() {
        iiBasePicker.month = yearSel.value + '-' + monthSel.value;
        renderInputIndices();
      }
      monthSel.addEventListener('change', onBaseChange);
      yearSel.addEventListener('change', onBaseChange);
    }
  } else {
    showPlaceholder('dieselWrap', 'Input index comparison data is not fully ingested in this environment yet. Once feed and FRED input series are loaded, this chart will populate.');
  }

  registerRangeControl({
    chartId: 'regionalEggChart',
    options: ['6m', '1y', 'all'],
    defaultRange: '1y',
    renderer(range) {
      const dates = D.regional_egg.dates;
      const { start, end } = getRangeSlice(dates, range);
      const regionalSets = Object.keys(D.regional_egg.series).map((key, idx) =>
        dataset(key, D.regional_egg.series[key].slice(start, end), DASH_COLORS.seq[idx % DASH_COLORS.seq.length])
      );
      renderEggLineChart(
        'regionalEggChart',
        dates.slice(start, end),
        regionalSets,
        '¢ / dozen'
      );
    }
  });

  if ((D.ers_trade_egg.dates || []).length) {
    registerRangeControl({
      chartId: 'eggImportsTradeChart',
      options: ['3y', '5y', '10y', 'all'],
      defaultRange: '3y',
      renderer(range) {
        const dates = D.ers_trade_egg.dates;
        const { start, end } = getRangeSlice(dates, range);
        renderBarChart(
          'eggImportsTradeChart',
          dates.slice(start, end),
          [
            dataset('Shell-egg imports', D.ers_trade_egg.import_shell_egg.slice(start, end), DASH_COLORS.navy, {
              backgroundColor: '#013046',
              borderWidth: 1
            }),
            dataset('Egg product imports', D.ers_trade_egg.import_egg_product.slice(start, end), DASH_COLORS.sky, {
              backgroundColor: DASH_COLORS.sky,
              borderWidth: 1
            })
          ],
          '1,000 dozen',
          { stacked: true }
        );
      }
    });

    const exportCountryData = D.ers_trade_egg.export_by_country || { dates: [], countries: {}, other: [] };
    const exportCountryNames = Object.keys(exportCountryData.countries || {});
    const hasExportCountryBreakdown = exportCountryNames.length > 0;
    const EXPORT_COUNTRY_COLORS = ['#013046', '#1F9EBC', '#F6851F', '#FDB714', '#8FCAE6'];
    const EXPORT_OTHER_COLOR = '#C7CDD1';
    const EXPORT_HATCHING_COLOR = '#FDB714';
    const exportTableEgg = D.ers_trade_egg.export_table_egg || [];
    const exportHatchingEgg = D.ers_trade_egg.export_hatching_egg || [];
    // Census splits out hatching eggs from 2012 on; earlier months cannot be separated.
    const firstHatchingSplit = exportHatchingEgg.findIndex(v => v != null);
    let eggExportViewMode = 'product';
    let includeHatchingEggs = false;

    // Exports for one partner, with or without its hatching eggs.
    function exportPartnerSeries(total, hatching) {
      if (includeHatchingEggs) return total;
      return total.map((v, i) => (v == null ? null : Math.max(0, v - ((hatching && hatching[i]) || 0))));
    }

    function renderEggExports(range) {
      const dates = D.ers_trade_egg.dates;
      const slice = getRangeSlice(dates, range);
      const end = slice.end;
      const start = includeHatchingEggs ? slice.start : Math.max(slice.start, firstHatchingSplit);

      const exportSub = document.querySelector('#exportsWrap .sub');
      if (exportSub) {
        exportSub.textContent = includeHatchingEggs
          ? 'Table eggs, egg products and fertilized hatching eggs'
          : 'Table eggs and egg products, excluding hatching eggs';
      }

      if (eggExportViewMode === 'country' && hasExportCountryBreakdown) {
        const hatchingByCountry = exportCountryData.hatching_countries || {};
        const partnerSeries = {};
        exportCountryNames.forEach(name => {
          partnerSeries[name] = exportPartnerSeries(exportCountryData.countries[name], hatchingByCountry[name]);
        });
        const longTail = exportPartnerSeries(exportCountryData.other || [], exportCountryData.hatching_other);

        // Rank candidate partners by combined exports over the visible range,
        // keep the top 5, and fold every other partner into "Other".
        const ranked = exportCountryNames.map(name => {
          const series = partnerSeries[name];
          let total = 0;
          for (let i = start; i < end; i++) {
            const v = series[i];
            if (v != null) total += v;
          }
          return { name, total };
        }).sort((a, b) => b.total - a.total);

        const topNames = ranked.slice(0, 5).map(r => r.name);
        const topSet = new Set(topNames);

        const otherSeries = dates.map((_, i) => {
          const baseOther = longTail[i];
          let sum = baseOther != null ? baseOther : 0;
          let seen = baseOther != null;
          exportCountryNames.forEach(name => {
            if (topSet.has(name)) return;
            const v = partnerSeries[name][i];
            if (v != null) { sum += v; seen = true; }
          });
          return seen ? sum : null;
        });

        const datasets = topNames.map((name, idx) => {
          const color = EXPORT_COUNTRY_COLORS[idx % EXPORT_COUNTRY_COLORS.length];
          return dataset(name, partnerSeries[name].slice(start, end), color, {
            backgroundColor: color,
            borderWidth: 1
          });
        });
        datasets.push(dataset('Other', otherSeries.slice(start, end), EXPORT_OTHER_COLOR, {
          backgroundColor: EXPORT_OTHER_COLOR,
          borderWidth: 1
        }));

        renderBarChart('eggExportsTradeChart', dates.slice(start, end), datasets, '1,000 dozen', { stacked: true });
        return;
      }

      const bar = (label, series, color) => dataset(label, series.slice(start, end), color, {
        backgroundColor: color,
        borderWidth: 1
      });
      const datasets = [
        bar('Table-egg exports', exportTableEgg, '#013046'),
        bar('Egg product exports', D.ers_trade_egg.export_egg_product, DASH_COLORS.sky)
      ];
      if (includeHatchingEggs) {
        datasets.push(bar('Hatching-egg exports', exportHatchingEgg, EXPORT_HATCHING_COLOR));
        if (start < firstHatchingSplit) {
          const unsplit = D.ers_trade_egg.export_shell_egg.map((v, i) => (exportHatchingEgg[i] == null ? v : null));
          datasets.unshift(bar('Shell eggs, not split before 2012', unsplit, EXPORT_OTHER_COLOR));
        }
      }
      renderBarChart('eggExportsTradeChart', dates.slice(start, end), datasets, '1,000 dozen', { stacked: true });
    }

    registerRangeControl({
      chartId: 'eggExportsTradeChart',
      options: ['3y', '5y', '10y', 'all'],
      defaultRange: '3y',
      renderer: renderEggExports
    });

    if (hasExportCountryBreakdown) {
      insertModeToggle(
        'eggExportsTradeChart',
        [
          { mode: 'product', label: 'By product' },
          { mode: 'country', label: 'By country' }
        ],
        'product',
        mode => {
          eggExportViewMode = mode;
          renderEggExports(chartRanges['eggExportsTradeChart'] || '3y');
        }
      );
    }

    const exportToolbar = document.querySelector('.chart-toolbar[data-chart="eggExportsTradeChart"]');
    if (exportToolbar && firstHatchingSplit >= 0) {
      const label = document.createElement('label');
      label.className = 'eu-penetration-toggle chart-switch';
      label.innerHTML = '<span>Include hatching eggs</span><input type="checkbox"><i aria-hidden="true"></i>';
      label.querySelector('input').addEventListener('change', event => {
        includeHatchingEggs = event.target.checked;
        renderEggExports(chartRanges['eggExportsTradeChart'] || '3y');
      });
      const modes = exportToolbar.querySelector('.mode-controls') || exportToolbar.querySelector('.range-controls');
      modes.insertAdjacentElement('afterend', label);
    }
  } else {
    showPlaceholder('importsWrap', 'ERS egg trade totals are not loaded in this environment yet. Run the ERS trade ingest and this chart will populate.');
    showPlaceholder('exportsWrap', 'ERS egg trade totals are not loaded in this environment yet. Run the ERS trade ingest and this chart will populate.');
  }

  renderEuPenetrationChart();
}

const eggDashboardFontReady = window.EGG_PDF_MODE && document.fonts
  ? document.fonts.ready.catch(() => {})
  : Promise.resolve();

eggDashboardFontReady.then(() => bootEggDashboard())
  .then(() => {
    window.__EGG_DASHBOARD_READY__ = true;
    window.dispatchEvent(new CustomEvent('egg-dashboard-ready'));
  })
  .catch(error => {
    console.error(error);
    window.__EGG_DASHBOARD_ERROR__ = error && error.message ? error.message : String(error);
    showPlaceholder('retailFeatureWrap', `Error loading egg dashboard: ${window.__EGG_DASHBOARD_ERROR__}`);
    window.dispatchEvent(new CustomEvent('egg-dashboard-error', { detail: window.__EGG_DASHBOARD_ERROR__ }));
  });

/* Chart extras for every card: a Download menu (image or data) and a text
   description for screen readers. Load after dashboard-common.js and before the
   page's own script, so the description plugin sees every chart.

   A chart can set two optional fields on its data object:
     exportLabels  names for the rows, when the axis labels are blank or shortened
     exportTable   { header, rows } to use instead of reading the datasets
   A dataset marked isMarker (a point drawn on another line) is left out of both. */
(function () {
  const SHARE_ADDRESS = 'innovateanimalag.org/egg-chartbook';
  const LOGO_SRC = 'assets/iaa-logo-with-navy-font-full-color.png';

  // Units where the axis title won't do: it names only what is counted on charts
  // that plot millions, and on others it repeats the series name.
  const UNITS = {
    turnoverChart: { y: 'million hens' },
    pulletClimbChart: { y: 'million' },
    chicksChart: { y: 'million chicks' },
    chicksTrendChart: { y: 'million' },
    compositionChart: { y: 'hens', y2: '' },
    breakersChart: { y: 'billion eggs', y2: '' },
    breederFlockChart: { y: 'hens', y2: 'hens' },
    eggInventoryYoYChart: { y: '%' },
    retailFeatureChart: { y: '%' },
    rolChart: { y: 'eggs per 100 layers per day' },
    pipelineChart: { y: '' },
    feedIndexChart: { y: '' },
    hpaiDetectionsChart: { y: '' },
    hpaiLayersChart: { y: 'birds' }
  };

  /* ---------- reading a chart ---------- */

  const cardOf = canvas => canvas.closest('.card');
  const textOf = (card, selector) => card.querySelector(selector)?.textContent.trim() || '';
  const axisOf = set => set.yAxisID || 'y';
  const isHelper = set => set.isMarker || String(set.label || '').startsWith('__');

  function unitFor(chart, axis) {
    return UNITS[chart.canvas.id]?.[axis] ?? (chart.options.scales[axis]?.title?.text || '');
  }

  function tidy(value) {
    if (value == null || !Number.isFinite(Number(value))) return '';
    return String(Number(Number(value).toPrecision(8)));
  }

  function tableFor(chart) {
    if (chart.data.exportTable) return chart.data.exportTable;
    const labels = chart.data.exportLabels || chart.data.labels;
    const sets = chart.data.datasets.filter(set => !isHelper(set));
    const period = chart.data.exportLabels ? 'Week'
      : labels.some(label => /^\d{4}-\d{2}-\d{2}$/.test(label)) ? 'Date' : 'Month';
    return {
      header: [period, ...sets.map(set => {
        const unit = unitFor(chart, axisOf(set));
        return unit ? `${set.label} (${unit})` : set.label;
      })],
      rows: labels.map((label, i) => [label, ...sets.map(set => tidy(set.data[i]))])
    };
  }

  /* ---------- screen-reader description ---------- */

  function sayNumber(value) {
    const abs = Math.abs(value);
    if (abs >= 1e6) return `${fmtNum(value / 1e6, 1)} million`;
    return fmtNum(value, abs >= 1000 || Number.isInteger(value) ? 0 : abs >= 10 ? 1 : 2);
  }

  function kindOf(chart) {
    const kinds = new Set(chart.data.datasets.map(set => set.type || chart.config.type));
    const name = kinds.size > 1 ? 'Combined bar and line chart' : kinds.has('bar') ? 'Bar chart' : 'Line chart';
    return chart.options.scales.y?.stacked ? `Stacked ${name.toLowerCase()}` : name;
  }

  function describe(chart) {
    const labels = chart.data.exportLabels || chart.data.labels;
    const say = i => fmtTooltipDate(labels[i]);
    const grouped = new Set();
    const series = [];
    chart.data.datasets.forEach(set => {
      if (isHelper(set)) return;
      if (set.legendKey) {
        if (!grouped.has(set.legendKey)) series.push(`${set.legendLabel} shown in gray for comparison`);
        grouped.add(set.legendKey);
        return;
      }
      const points = set.data.map((value, i) => ({ value, i })).filter(point => point.value != null);
      if (!points.length) return;
      const last = points[points.length - 1];
      const low = points.reduce((a, b) => (b.value < a.value ? b : a));
      const high = points.reduce((a, b) => (b.value > a.value ? b : a));
      const unit = unitFor(chart, axisOf(set));
      series.push(`${set.label}${unit ? ` (${unit})` : ''}: latest ${sayNumber(last.value)} in ${say(last.i)}`
        + (points.length > 1 ? `, low ${sayNumber(low.value)} in ${say(low.i)}, high ${sayNumber(high.value)} in ${say(high.i)}` : ''));
    });
    const card = cardOf(chart.canvas);
    return [
      `${textOf(card, 'h3')}. ${kindOf(chart)}`,
      textOf(card, '.sub'),
      `${say(0)} to ${say(labels.length - 1)}`,
      ...series
    ].filter(Boolean).map(part => part.replace(/\.$/, '')).join('. ') + '.';
  }

  if (window.Chart) {
    Chart.register({
      id: 'chartDescription',
      afterUpdate(chart) {
        const canvas = chart.canvas;
        // The EU chart writes its own description; export copies have no card.
        if (!canvas || !cardOf(canvas) || !chart.data.labels?.length) return;
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', describe(chart));
      }
    });
  }

  /* ---------- downloads ---------- */

  function save(blob, card, extension) {
    const updated = new Date(textOf(document, '#updatedStamp'));
    const stamp = Number.isNaN(updated.getTime()) ? '' : `-${updated.toLocaleDateString('en-CA')}`;
    const name = textOf(card, 'h3').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `iaa-${name}${stamp}.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }

  function csvBlob(chart) {
    const { header, rows } = tableFor(chart);
    const cell = value => (/[",\n]/.test(value) ? `"${String(value).replace(/"/g, '""')}"` : value);
    const lines = [header, ...rows].map(row => row.map(cell).join(','));
    // The leading mark makes Excel read symbols such as the cent sign correctly.
    return new Blob(['﻿' + lines.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
    });
  }

  function wrapText(ctx, text, maxWidth) {
    const lines = [];
    let line = '';
    text.split(/\s+/).forEach(word => {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    return line ? [...lines, line] : lines;
  }

  function legendItems(chart) {
    if (!document.getElementById(`legend-${chart.canvas.id}`)) return [];
    return chart.options.plugins.legend.labels.generateLabels(chart).filter(item => !item.hidden);
  }

  /* Redraw the chart at a fixed size, so the image is sharp and laid out the same
     way on any screen. Phones use a smaller layout, which suits their font sizes. */
  function redraw(chart, width, height, scale) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const { type, options, plugins } = chart.config._config;
    const copy = new Chart(canvas, {
      type,
      data: {
        labels: chart.data.labels?.slice(),
        datasets: chart.data.datasets.map(set => ({ ...set, data: set.data.slice() }))
      },
      options: {
        ...options,
        responsive: false,
        maintainAspectRatio: false,
        animation: false,
        devicePixelRatio: scale,
        plugins: { ...options.plugins, htmlLegend: undefined }
      },
      plugins
    });
    return { canvas, done: () => copy.destroy() };
  }

  async function pngBlob(chart, card) {
    const small = isMobileWidth();
    const size = small
      ? { width: 600, pad: 24, title: 20, sub: 13, legend: 12, source: 10, chart: 380, logo: 92 }
      : { width: 960, pad: 40, title: 28, sub: 16, legend: 14, source: 12, chart: 480, logo: 140 };
    const scale = 2400 / size.width;
    const inner = size.width - size.pad * 2;
    const font = (weight, px) => `${weight} ${px}px Lexend, sans-serif`;
    await Promise.all([400, 600, 700].map(weight => document.fonts.load(font(weight, 20))));
    const logo = await loadImage(LOGO_SRC);
    const logoHeight = size.logo * logo.height / logo.width;

    const page = document.createElement('canvas');
    const ctx = page.getContext('2d');

    // Measure the text first, because the height depends on how it wraps.
    ctx.font = font(700, size.title);
    const titleLines = wrapText(ctx, textOf(card, 'h3'), inner);
    ctx.font = font(400, size.sub);
    const subLines = wrapText(ctx, textOf(card, '.sub'), inner);
    ctx.font = font(400, size.source);
    const footLines = [
      ...wrapText(ctx, textOf(card, '.card-source'), inner - size.logo - size.pad),
      ...wrapText(ctx, textOf(card, '.card-note'), inner - size.logo - size.pad),
      SHARE_ADDRESS
    ];
    ctx.font = font(600, size.legend);
    const swatch = size.legend * 0.8;
    const rows = [[]];
    let rowWidth = 0;
    legendItems(chart).forEach(item => {
      const width = swatch * 1.6 + ctx.measureText(item.text).width + size.legend * 1.5;
      if (rowWidth && rowWidth + width > inner) {
        rows.push([]);
        rowWidth = 0;
      }
      rows[rows.length - 1].push({ text: item.text, color: item.fillStyle && item.fillStyle !== 'transparent' ? item.fillStyle : item.strokeStyle, x: rowWidth });
      rowWidth += width;
    });
    const legendRows = rows.filter(row => row.length);

    const titleHeight = titleLines.length * size.title * 1.25;
    const subHeight = subLines.length * size.sub * 1.45;
    const legendHeight = legendRows.length * size.legend * 1.7;
    const footHeight = Math.max(footLines.length * size.source * 1.5, logoHeight);
    const gap = size.pad * 0.4;
    const height = size.pad + titleHeight + subHeight + gap + legendHeight + gap + size.chart + gap + footHeight + size.pad * 0.75;

    page.width = 2400;
    page.height = Math.round(height * scale);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#fffcf7';
    ctx.fillRect(0, 0, size.width, height);
    ctx.textBaseline = 'top';

    let y = size.pad;
    const write = (lines, weight, px, color, leading) => {
      ctx.font = font(weight, px);
      ctx.fillStyle = color;
      lines.forEach(line => {
        ctx.fillText(line, size.pad, y);
        y += px * leading;
      });
    };
    write(titleLines, 700, size.title, DASH_COLORS.navy, 1.25);
    write(subLines, 400, size.sub, '#5e7381', 1.45);
    y += gap;
    ctx.font = font(600, size.legend);
    legendRows.forEach(row => {
      row.forEach(item => {
        ctx.fillStyle = item.color;
        ctx.fillRect(size.pad + item.x, y + size.legend * 0.12, swatch, swatch);
        ctx.fillStyle = '#5e7381';
        ctx.fillText(item.text, size.pad + item.x + swatch * 1.6, y);
      });
      y += size.legend * 1.7;
    });
    y += gap;

    const drawing = redraw(chart, inner, size.chart, scale);
    ctx.drawImage(drawing.canvas, size.pad, y, inner, size.chart);
    drawing.done();
    y += size.chart + gap;

    ctx.drawImage(logo, size.width - size.pad - size.logo, y + footHeight - logoHeight, size.logo, logoHeight);
    write(footLines, 400, size.source, '#5e7381', 1.5);

    return new Promise((resolve, reject) => {
      page.toBlob(blob => (blob ? resolve(blob) : reject(new Error('The image could not be created'))), 'image/png');
    });
  }

  /* ---------- the Download menu ---------- */

  const ICON = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 2v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function closeMenus(except) {
    document.querySelectorAll('.chart-download.is-open').forEach(menu => {
      if (menu === except) return;
      menu.classList.remove('is-open');
      menu.querySelector('.chart-download-toggle').setAttribute('aria-expanded', 'false');
    });
  }

  function addDownload(canvas) {
    const card = cardOf(canvas);
    const source = card?.querySelector('.card-source');
    if (!source || card.querySelector('.chart-download')) return;
    const title = textOf(card, 'h3');

    const menu = document.createElement('div');
    menu.className = 'chart-download';
    menu.innerHTML = `
      <button class="chart-download-toggle" type="button" aria-expanded="false">${ICON}<span>Download</span></button>
      <div class="chart-download-options">
        <button type="button" data-format="png"><strong>Image</strong><span>PNG for slides and documents</span></button>
        <button type="button" data-format="csv"><strong>Data</strong><span>CSV for Excel, dates shown</span></button>
      </div>`;
    const toggle = menu.querySelector('.chart-download-toggle');
    const label = toggle.querySelector('span');
    toggle.setAttribute('aria-label', `Download ${title}`);

    toggle.addEventListener('click', () => {
      closeMenus(menu);
      toggle.setAttribute('aria-expanded', String(menu.classList.toggle('is-open')));
    });
    menu.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      closeMenus();
      toggle.focus();
    });
    menu.querySelectorAll('[data-format]').forEach(button => button.addEventListener('click', async () => {
      const format = button.dataset.format;
      const chart = Chart.getChart(canvas);
      closeMenus();
      toggle.focus();
      if (!chart) return;
      try {
        save(format === 'png' ? await pngBlob(chart, card) : csvBlob(chart), card, format);
      } catch (error) {
        console.error(error);
        label.textContent = 'Download failed';
        setTimeout(() => { label.textContent = 'Download'; }, 3000);
      }
    }));

    const foot = document.createElement('div');
    foot.className = 'card-foot';
    source.before(foot);
    foot.append(source, menu);
  }

  document.addEventListener('click', event => {
    if (!event.target.closest('.chart-download')) closeMenus();
  });

  window.addEventListener('egg-dashboard-ready', () => {
    document.querySelectorAll('.card canvas').forEach(addDownload);
  });
})();

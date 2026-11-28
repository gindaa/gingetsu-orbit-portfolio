import { projectsData } from './data.js';
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs';

const currentTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);

let mermaidRenderSeq = 0;

function configureMermaid(theme) {
  const isDark = theme !== 'light';
  const textMain = isDark ? '#f8fafc' : '#0f172a';
  const textMuted = isDark ? '#94a3b8' : '#475569';
  const cardBg = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.94)';
  const borderColor = isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.18)';

  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    securityLevel: 'loose',
    flowchart: {
      nodeSpacing: 60,
      rankSpacing: 80,
      curve: 'basis'
    },
    themeVariables: {
      primaryColor: 'transparent',
      primaryTextColor: textMain,
      primaryBorderColor: 'transparent',
      lineColor: isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(15, 23, 42, 0.5)',
      clusterBkg: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(15, 23, 42, 0.03)',
      clusterBorder: isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(15, 23, 42, 0.35)',
      fontFamily: '"Space Grotesk", system-ui, sans-serif'
    },
    themeCSS: `
      .cluster rect {
        stroke-dasharray: 6 6 !important;
        stroke-width: 3px !important;
        stroke: ${isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(15, 23, 42, 0.35)'} !important;
        rx: 20px !important;
        ry: 20px !important;
      }
      .node rect, .node polygon, .node circle {
        fill: transparent !important;
        stroke: transparent !important;
      }
      .edgePath .path {
        stroke-width: 3px !important;
      }
      .edgeLabel, .edgeLabel span, .edgeLabel p {
        background-color: ${cardBg} !important;
        color: ${textMain} !important;
      }
      .edgeLabel {
        font-size: 1.2rem !important;
        font-weight: 700 !important;
        letter-spacing: 0.05em !important;
        padding: 10px 20px !important;
        border-radius: 20px !important;
        border: 2px solid ${borderColor} !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
      }
      .tech-icon {
        width: 5rem !important;
        height: 5rem !important;
        margin: 0 auto 1rem auto !important;
        opacity: ${isDark ? '0.78' : '0.88'} !important;
        transition: all 0.3s ease !important;
        filter: invert(${isDark ? 1 : 0}) !important;
        display: block !important;
      }
      .tech-icon.inline {
        display: inline-block !important;
        margin-bottom: 0 !important;
      }
      .node:hover .tech-icon {
        opacity: 1 !important;
        transform: scale(1.1) !important;
      }
      .node-title {
        font-weight: 700 !important;
        font-size: 1.8rem !important;
        color: ${textMain} !important;
        margin-bottom: 0.4rem !important;
      }
      .node-sub {
        font-size: 1.2rem !important;
        color: ${textMuted} !important;
      }
    `
  });
}

configureMermaid(currentTheme);

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderFeatureHighlights(highlights) {
  const section = document.getElementById('highlights-section');
  const grid = document.getElementById('project-highlights');
  if (!section || !grid) return;

  if (!highlights || highlights.length === 0) {
    section.style.display = 'none';
    return;
  }

  section.style.display = 'block';
  grid.innerHTML = '';
  grid.classList.toggle('count-3', highlights.length === 3);

  highlights.forEach((item) => {
    const card = createEl('article', 'highlight-card glass');
    const metric = createEl('span', 'highlight-metric', item.metric);
    const title = createEl('h3', 'highlight-title', item.title);
    const detail = createEl('p', 'highlight-detail', item.detail);
    card.append(metric, title, detail);
    grid.appendChild(card);
  });
}

const formatRp = (n) => `Rp ${Math.round(Number(n) || 0).toLocaleString('id-ID')}`;

function createKpiCard(labelText, initialValue) {
  const box = createEl('div', 'pg-kpi');
  const label = createEl('span', 'pg-kpi-label', labelText);
  const val = createEl('span', 'pg-kpi-val', initialValue || '—');
  box.append(label, val);
  return { box, val };
}

function buildHppWidget(container) {
  const recipes = [
    {
      name: 'Sanger Espresso Ice',
      sellingPrice: 22000,
      primaryLabel: 'Espresso Blend (1kg pack)',
      packPrice: 220000,
      packSize: 1000,
      unit: 'g',
      primaryQty: 18,
      extras: [
        { name: 'SKM Milk & Ice', qtyLabel: '45 ml + cup', cost: 2650 },
        { name: 'Cup + Lid + Straw', qtyLabel: '1 set', cost: 850 }
      ]
    },
    {
      name: 'Nasi Goreng Special',
      sellingPrice: 32000,
      primaryLabel: 'Ayam Fillet (1kg pack)',
      packPrice: 54000,
      packSize: 1000,
      unit: 'g',
      primaryQty: 90,
      extras: [
        { name: 'Beras + Bumbu + Telur', qtyLabel: '1 porsi', cost: 5400 },
        { name: 'Minyak & Gas', qtyLabel: 'estimasi', cost: 1100 }
      ]
    },
    {
      name: 'Dimsum Platter (4 pcs)',
      sellingPrice: 26000,
      primaryLabel: 'Dimsum Ayam (25 pcs/pack)',
      packPrice: 80000,
      packSize: 25,
      unit: 'pcs',
      primaryQty: 4,
      extras: [
        { name: 'Chili Oil & Mayo', qtyLabel: '30 ml', cost: 1100 },
        { name: 'Box & Garnish', qtyLabel: '1 set', cost: 900 }
      ]
    }
  ];

  let activeIdx = 0;
  let state = { ...recipes[0] };

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', 'LIVE HPP & MARGIN SIMULATOR'));
  const pills = createEl('div', 'pg-pills');
  const pillBtns = recipes.map((r, idx) => {
    const btn = createEl('button', 'pg-pill-btn', r.name);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
    btn.addEventListener('click', () => {
      activeIdx = idx;
      state = { ...recipes[idx] };
      pillBtns.forEach((b, j) => b.setAttribute('aria-pressed', j === idx ? 'true' : 'false'));
      syncInputs();
      renderOutputs();
    });
    pills.appendChild(btn);
    return btn;
  });
  topbar.appendChild(pills);

  const controls = createEl('div', 'pg-controls-grid');
  const sellField = createEl('div', 'pg-field');
  const sellLbl = createEl('label');
  const sellTxt = createEl('span', '', 'Selling Price');
  const sellVal = createEl('strong', '', '');
  sellLbl.append(sellTxt, sellVal);
  const sellRange = document.createElement('input');
  sellRange.type = 'range';
  sellRange.min = '10000';
  sellRange.max = '60000';
  sellRange.step = '1000';
  sellRange.setAttribute('aria-label', 'Selling Price in Rupiah');
  sellField.append(sellLbl, sellRange);

  const packField = createEl('div', 'pg-field');
  const packLbl = createEl('label');
  const packTxt = createEl('span', '', 'Pack Purchase Price');
  const packVal = createEl('strong', '', '');
  packLbl.append(packTxt, packVal);
  const packRange = document.createElement('input');
  packRange.type = 'range';
  packRange.min = '25000';
  packRange.max = '420000';
  packRange.step = '5000';
  packRange.setAttribute('aria-label', 'Primary Ingredient Pack Price in Rupiah');
  packField.append(packLbl, packRange);
  controls.append(sellField, packField);

  const statusRow = createEl('div', 'pg-topbar');
  const badge = createEl('span', 'pg-badge healthy', 'HEALTHY');
  const packNote = createEl('span', 'pg-footnote', '');
  statusRow.append(badge, packNote);

  const kpis = createEl('div', 'pg-kpi-row');
  const kpiHpp = createKpiCard('Total HPP / Portion');
  const kpiProfit = createKpiCard('Gross Profit');
  const kpiCost = createKpiCard('Food Cost / Margin');
  kpis.append(kpiHpp.box, kpiProfit.box, kpiCost.box);

  const tableWrap = createEl('div', 'pg-table-wrap');
  const table = createEl('table', 'pg-table');
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Ingredient', 'Usage', 'Unit Cost', 'Line Cost'].forEach((h) => headRow.appendChild(createEl('th', '', h)));
  thead.appendChild(headRow);
  const tbody = document.createElement('tbody');
  table.append(thead, tbody);
  tableWrap.appendChild(table);

  function syncInputs() {
    sellRange.value = String(state.sellingPrice);
    packRange.value = String(state.packPrice);
    packTxt.textContent = state.primaryLabel;
  }

  function renderOutputs() {
    sellVal.textContent = formatRp(state.sellingPrice);
    packVal.textContent = formatRp(state.packPrice);
    const unitCost = state.packPrice / state.packSize;
    const primaryLineCost = Math.round(unitCost * state.primaryQty);
    const extrasCost = state.extras.reduce((s, x) => s + x.cost, 0);
    const totalHPP = primaryLineCost + extrasCost;
    const grossProfit = state.sellingPrice - totalHPP;
    const foodCostPct = state.sellingPrice > 0 ? (totalHPP / state.sellingPrice) * 100 : 100;
    const marginPct = 100 - foodCostPct;

    let tier = 'healthy';
    let label = 'HEALTHY (<=35% HPP)';
    if (totalHPP > state.sellingPrice) {
      tier = 'loss';
      label = 'LOSS (HPP > PRICE)';
    } else if (foodCostPct > 45) {
      tier = 'warning';
      label = 'WARNING (>45% HPP)';
    } else if (foodCostPct > 35) {
      tier = 'moderate';
      label = 'MODERATE (35-45%)';
    }

    badge.className = `pg-badge ${tier}`;
    badge.textContent = label;
    packNote.textContent = `1 pack (${state.packSize} ${state.unit}) = ${formatRp(unitCost)}/${state.unit}`;

    kpiHpp.val.textContent = formatRp(totalHPP);
    kpiProfit.val.textContent = formatRp(grossProfit);
    kpiCost.val.textContent = `${foodCostPct.toFixed(1)}% / ${marginPct.toFixed(1)}%`;

    tbody.innerHTML = '';
    const rows = [
      [state.primaryLabel, `${state.primaryQty} ${state.unit}`, `${formatRp(unitCost)}/${state.unit}`, formatRp(primaryLineCost)],
      ...state.extras.map((ex) => [ex.name, ex.qtyLabel, 'Fixed', formatRp(ex.cost)])
    ];
    rows.forEach((cols) => {
      const tr = document.createElement('tr');
      cols.forEach((c) => tr.appendChild(createEl('td', '', c)));
      tbody.appendChild(tr);
    });
  }

  sellRange.addEventListener('input', () => {
    state.sellingPrice = Number(sellRange.value);
    renderOutputs();
  });
  packRange.addEventListener('input', () => {
    state.packPrice = Number(packRange.value);
    renderOutputs();
  });

  container.append(topbar, controls, statusRow, kpis, tableWrap);
  syncInputs();
  renderOutputs();
}

function buildStockWacWidget(container) {
  const items = [
    {
      name: 'Dimsum Ayam Pack',
      unit: 'pcs',
      currentQty: 18,
      lowThreshold: 25,
      currentWac: 3100,
      packSize: 25,
      defaultPacks: 2,
      defaultPackPrice: 82500,
      stations: ['DAPUR TIFA', 'SARAPAN TIFA'],
      duplicateName: 'Dimsum Ayam (Bar)'
    },
    {
      name: 'Espresso Arabica Blend',
      unit: 'g',
      currentQty: 650,
      lowThreshold: 500,
      currentWac: 215,
      packSize: 1000,
      defaultPacks: 2,
      defaultPackPrice: 230000,
      stations: ['BAR TIFA MESIN', 'BAR TIFA SARING'],
      duplicateName: 'Biji Kopi Espresso (Dapur)'
    },
    {
      name: 'Susu Kental Manis (Renteng)',
      unit: 'sachet',
      currentQty: 12,
      lowThreshold: 20,
      currentWac: 1550,
      packSize: 10,
      defaultPacks: 3,
      defaultPackPrice: 16500,
      stations: ['BAR TIFA SARING', 'CEMILAN TIFA'],
      duplicateName: 'SKM Sachet (Sarapan)'
    }
  ];

  let active = { ...items[0] };
  let packs = active.defaultPacks;
  let packPrice = active.defaultPackPrice;
  let merged = false;

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', 'RESTOCK, WAC & AUTO-MERGE SIMULATOR'));
  const pills = createEl('div', 'pg-pills');
  const pillBtns = items.map((item, idx) => {
    const btn = createEl('button', 'pg-pill-btn', item.name);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
    btn.addEventListener('click', () => {
      active = { ...items[idx] };
      packs = active.defaultPacks;
      packPrice = active.defaultPackPrice;
      merged = false;
      pillBtns.forEach((b, j) => b.setAttribute('aria-pressed', j === idx ? 'true' : 'false'));
      syncInputs();
      render();
    });
    pills.appendChild(btn);
    return btn;
  });
  topbar.appendChild(pills);

  const controls = createEl('div', 'pg-controls-grid');
  const qtyField = createEl('div', 'pg-field');
  const qtyLbl = createEl('label');
  const qtyTxt = createEl('span', '', 'Restock Packs');
  const qtyVal = createEl('strong', '', '');
  qtyLbl.append(qtyTxt, qtyVal);
  const qtyRange = document.createElement('input');
  qtyRange.type = 'range';
  qtyRange.min = '0';
  qtyRange.max = '10';
  qtyRange.step = '1';
  qtyRange.setAttribute('aria-label', 'Restock pack count');
  qtyField.append(qtyLbl, qtyRange);

  const priceField = createEl('div', 'pg-field');
  const priceLbl = createEl('label');
  const priceTxt = createEl('span', '', 'Price per Pack');
  const priceVal = createEl('strong', '', '');
  priceLbl.append(priceTxt, priceVal);
  const priceNum = document.createElement('input');
  priceNum.type = 'number';
  priceNum.step = '500';
  priceNum.min = '1000';
  priceNum.setAttribute('aria-label', 'Price per pack in Rupiah');
  priceField.append(priceLbl, priceNum);
  controls.append(qtyField, priceField);

  const kpis = createEl('div', 'pg-kpi-row');
  const kpiAdded = createKpiCard('New Total Stock');
  const kpiWac = createKpiCard('Updated WAC');
  const kpiStatus = createKpiCard('POS Low-Stock Gate');
  kpis.append(kpiAdded.box, kpiWac.box, kpiStatus.box);

  const mergeBox = createEl('div', 'pg-pipe-step');
  const mergeInfo = createEl('span', '', '');
  const mergeBtn = createEl('button', 'pg-pill-btn', 'Auto-Merge Duplicate');
  mergeBtn.type = 'button';
  mergeBtn.addEventListener('click', () => {
    merged = !merged;
    render();
  });
  mergeBox.append(mergeInfo, mergeBtn);

  const stationLine = createEl('div', 'pg-footnote', '');

  function syncInputs() {
    qtyRange.value = String(packs);
    priceNum.value = String(packPrice);
  }

  function render() {
    const addedQty = packs * active.packSize;
    const totalRestockCost = packs * packPrice;
    const bonusMergedQty = merged ? active.packSize : 0;
    const newStock = active.currentQty + addedQty + bonusMergedQty;
    const oldVal = active.currentQty * active.currentWac;
    const mergeVal = merged ? active.packSize * (active.currentWac * 0.95) : 0;
    const newWac = newStock > 0 ? (oldVal + totalRestockCost + mergeVal) / newStock : active.currentWac;

    qtyVal.textContent = `${packs} pack (+${addedQty} ${active.unit})`;
    priceVal.textContent = formatRp(packPrice);
    kpiAdded.val.textContent = `${newStock.toLocaleString('id-ID')} ${active.unit}`;
    kpiWac.val.textContent = `${formatRp(newWac)}/${active.unit}`;
    kpiStatus.val.textContent = newStock <= active.lowThreshold ? 'LOW STOCK ALERT' : 'HEALTHY STOCK';
    kpiStatus.val.style.color = newStock <= active.lowThreshold ? '#fb923c' : '#34d399';

    mergeBtn.setAttribute('aria-pressed', merged ? 'true' : 'false');
    mergeBtn.textContent = merged ? 'Merged & Re-linked' : 'Auto-Merge Duplicate';
    mergeInfo.textContent = merged
      ? `Merged "${active.duplicateName}" -> 1 canonical SKU`
      : `Duplicate detected: "${active.duplicateName}"`;
    stationLine.textContent = `Shared stations: ${active.stations.join(' • ')}${merged ? ' • +BAR/DAPUR' : ''}`;
  }

  qtyRange.addEventListener('input', () => {
    packs = Number(qtyRange.value);
    render();
  });
  priceNum.addEventListener('input', () => {
    packPrice = Math.max(1000, Number(priceNum.value) || 1000);
    render();
  });

  container.append(topbar, controls, kpis, mergeBox, stationLine);
  syncInputs();
  render();
}

function buildRegionalAuditWidget(container) {
  const regions = [
    { id: 'sumut', name: 'Sumatera Utara (Medan)', multiplier: 1.02, zone: 'Zona 2 Bapanas' },
    { id: 'dki', name: 'DKI Jakarta & Bodetabek', multiplier: 1.00, zone: 'Zona 1 Bapanas' },
    { id: 'jabar', name: 'Jawa Barat & Banten', multiplier: 0.96, zone: 'Zona 1 Bapanas' },
    { id: 'jateng', name: 'Jawa Tengah & DIY', multiplier: 0.90, zone: 'Zona 1 Bapanas' },
    { id: 'bali', name: 'Bali & NTB', multiplier: 1.04, zone: 'Zona 1 Bapanas' }
  ];

  const commodities = [
    { name: 'Daging Ayam Ras', unit: 'kg', agency: 'BI PIHPS', nationalTarget: 36500, storePrice: 43000, monthlyKg: 140 },
    { name: 'Telur Ayam Ras', unit: 'kg', agency: 'Bapanas HAP', nationalTarget: 28500, storePrice: 30200, monthlyKg: 95 },
    { name: 'Minyak Goreng Curah/Kita', unit: 'L', agency: 'Kemendag SP2KP', nationalTarget: 16800, storePrice: 17100, monthlyKg: 110 },
    { name: 'Kopi Arabica Gayo Roastery', unit: 'kg', agency: 'AEKI Horeca', nationalTarget: 195000, storePrice: 235000, monthlyKg: 28 }
  ];

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', '38-PROVINCE PRICE BENCHMARK AUDIT'));

  const field = createEl('div', 'pg-field');
  field.style.minWidth = '210px';
  const select = document.createElement('select');
  select.setAttribute('aria-label', 'Select Indonesian Province Benchmark');
  regions.forEach((r, idx) => {
    const opt = document.createElement('option');
    opt.value = String(idx);
    opt.textContent = r.name;
    select.appendChild(opt);
  });
  field.appendChild(select);
  topbar.appendChild(field);

  const kpis = createEl('div', 'pg-kpi-row');
  const kpiZone = createKpiCard('Statutory Zone');
  const kpiFlagged = createKpiCard('Overpaying Items');
  const kpiSavings = createKpiCard('Monthly Savings Oppty');
  kpis.append(kpiZone.box, kpiFlagged.box, kpiSavings.box);

  const tableWrap = createEl('div', 'pg-table-wrap');
  const table = createEl('table', 'pg-table');
  const thead = document.createElement('thead');
  const hrow = document.createElement('tr');
  ['Commodity', 'Store Price', 'Official Target', 'Variance'].forEach((h) => hrow.appendChild(createEl('th', '', h)));
  thead.appendChild(hrow);
  const tbody = document.createElement('tbody');
  table.append(thead, tbody);
  tableWrap.appendChild(table);

  const note = createEl('div', 'pg-footnote', '');

  function render() {
    const region = regions[Number(select.value) || 0];
    kpiZone.val.textContent = `${region.zone} (${region.multiplier.toFixed(2)}x)`;
    let flaggedCount = 0;
    let totalSavings = 0;
    tbody.innerHTML = '';

    commodities.forEach((c) => {
      const target = Math.round(c.nationalTarget * region.multiplier);
      const diffPct = ((c.storePrice - target) / target) * 100;
      let statusCls = 'healthy';
      let statusTxt = `${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}% OK`;
      if (diffPct > 12) {
        statusCls = 'loss';
        statusTxt = `+${diffPct.toFixed(1)}% OVERPAY`;
        flaggedCount += 1;
        totalSavings += Math.max(0, c.storePrice - target) * c.monthlyKg;
      } else if (diffPct > 4) {
        statusCls = 'moderate';
        statusTxt = `+${diffPct.toFixed(1)}% DRIFT`;
        totalSavings += Math.max(0, c.storePrice - target) * c.monthlyKg;
      }

      const tr = document.createElement('tr');
      const tdName = createEl('td', '');
      tdName.appendChild(createEl('strong', '', c.name));
      tdName.appendChild(createEl('div', 'pg-footnote', c.agency));

      const tdStore = createEl('td', '', `${formatRp(c.storePrice)}/${c.unit}`);
      const tdTarget = createEl('td', '', `${formatRp(target)}/${c.unit}`);
      const tdVar = createEl('td', '');
      tdVar.appendChild(createEl('span', `pg-badge ${statusCls}`, statusTxt));

      tr.append(tdName, tdStore, tdTarget, tdVar);
      tbody.appendChild(tr);
    });

    kpiFlagged.val.textContent = `${flaggedCount} of ${commodities.length}`;
    kpiSavings.val.textContent = formatRp(totalSavings);
    note.textContent = `Evaluated against ${region.name} regional multiplier (${region.multiplier}x). Overpaying alerts trigger automatically inside Expense & Restock forms.`;
  }

  select.addEventListener('change', render);
  container.append(topbar, kpis, tableWrap, note);
  render();
}

function buildOfflineKdsWidget(container) {
  let isOffline = false;
  let isPaidReceipt = true;

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', 'OFFLINE OUTBOX & ESC/POS TICKET SIMULATOR'));

  const pills = createEl('div', 'pg-pills');
  const onlineBtn = createEl('button', 'pg-pill-btn', 'Wi-Fi Online (SSE)');
  onlineBtn.type = 'button';
  const offlineBtn = createEl('button', 'pg-pill-btn', 'Wi-Fi Dropped (Offline)');
  offlineBtn.type = 'button';
  const receiptBtn = createEl('button', 'pg-pill-btn', 'Receipt: LUNAS / PAID');
  receiptBtn.type = 'button';
  pills.append(onlineBtn, offlineBtn, receiptBtn);
  topbar.appendChild(pills);

  const pipeline = createEl('div', 'pg-pipeline');
  const receiptPre = createEl('pre', 'pg-receipt', '');

  function render() {
    onlineBtn.setAttribute('aria-pressed', !isOffline ? 'true' : 'false');
    offlineBtn.setAttribute('aria-pressed', isOffline ? 'true' : 'false');
    receiptBtn.setAttribute('aria-pressed', isPaidReceipt ? 'true' : 'false');
    receiptBtn.textContent = isPaidReceipt ? 'Print: LUNAS / PAID' : 'Print: TAGIHAN / BILL';

    const steps = isOffline
      ? [
          ['1. Local PouchDB / IndexedDB', 'SAVED <2ms (OFFLINE)', 'healthy'],
          ['2. Offline Outbox Queue', 'QUEUED • Idempotency-Key: 9f4c-82a1', 'moderate'],
          ['3. Go SSE Ring Buffer', 'WAITING RECONNECT (Last-Event-ID: 154)', 'warning'],
          ['4. RawBT / Local ESC/POS', 'PRINTED ON LOCAL TABLET PRINTER', 'healthy']
        ]
      : [
          ['1. Local PouchDB / IndexedDB', 'HOT CACHE SYNCED (<2ms)', 'healthy'],
          ['2. Go / Gin ACID Commit', 'HTTP 201 • STOCK DEDUCTED', 'healthy'],
          ['3. SSE Order Broadcaster', 'REPLAYED seq #155 -> BAR & DAPUR', 'healthy'],
          ['4. Unified Station Printer', '1 COMBINED TICKET (NO DUPLICATE SLIPS)', 'healthy']
        ];

    pipeline.innerHTML = '';
    steps.forEach(([label, status, badgeType]) => {
      const row = createEl('div', 'pg-pipe-step');
      row.append(createEl('span', '', label), createEl('span', `pg-badge ${badgeType}`, status));
      pipeline.appendChild(row);
    });

    receiptPre.textContent = isPaidReceipt
      ? [
          '*** BAR & BEVERAGES (UNIFIED) ***',
          'Table #08   |   Order #598687',
          '--------------------------------',
          '2x Sanger Espresso Ice   Rp 44.000',
          '   [Note: Less Ice, Less Sugar]',
          '1x Nasi Goreng Special   Rp 32.000',
          '--------------------------------',
          'TOTAL (Incl. Tax)        Rp 76.000',
          '*** LUNAS / PAID [QRIS] ***'
        ].join('\n')
      : [
          '*** TAGIHAN / BILL ***',
          'Belum Dibayar - Bukan Bukti Bayar',
          'Table #08   |   Order #598687',
          '--------------------------------',
          '2x Sanger Espresso Ice   Rp 44.000',
          '1x Nasi Goreng Special   Rp 32.000',
          '--------------------------------',
          'TOTAL TAGIHAN            Rp 76.000'
        ].join('\n');
  }

  onlineBtn.addEventListener('click', () => { isOffline = false; render(); });
  offlineBtn.addEventListener('click', () => { isOffline = true; render(); });
  receiptBtn.addEventListener('click', () => { isPaidReceipt = !isPaidReceipt; render(); });

  container.append(topbar, pipeline, receiptPre);
  render();
}

function buildCashbonFirewallWidget(container) {
  let salary = 3500000;
  let unpaid = 750000;
  let requestAmt = 800000;
  let isExternalOpex = true;

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', '50% CASHBON CAP & OPEX FIREWALL'));
  const pills = createEl('div', 'pg-pills');
  const cafeBtn = createEl('button', 'pg-pill-btn', 'Expense: Cafe OPEX');
  cafeBtn.type = 'button';
  const extBtn = createEl('button', 'pg-pill-btn', 'Expense: External Non-Cafe');
  extBtn.type = 'button';
  pills.append(cafeBtn, extBtn);
  topbar.appendChild(pills);

  const controls = createEl('div', 'pg-controls-grid');
  const salField = createEl('div', 'pg-field');
  const salLbl = createEl('label');
  const salVal = createEl('strong', '', '');
  salLbl.append(createEl('span', '', 'Monthly Base Salary'), salVal);
  const salRange = document.createElement('input');
  salRange.type = 'range';
  salRange.min = '2000000';
  salRange.max = '6000000';
  salRange.step = '250000';
  salRange.value = String(salary);
  salRange.setAttribute('aria-label', 'Monthly Base Salary');
  salField.append(salLbl, salRange);

  const reqField = createEl('div', 'pg-field');
  const reqLbl = createEl('label');
  const reqVal = createEl('strong', '', '');
  reqLbl.append(createEl('span', '', 'New Cashbon Request'), reqVal);
  const reqRange = document.createElement('input');
  reqRange.type = 'range';
  reqRange.min = '100000';
  reqRange.max = '2000000';
  reqRange.step = '100000';
  reqRange.value = String(requestAmt);
  reqRange.setAttribute('aria-label', 'New Cashbon Request');
  reqField.append(reqLbl, reqRange);
  controls.append(salField, reqField);

  const meterWrap = createEl('div', 'pg-field');
  const meterHeader = createEl('label');
  const meterText = createEl('span', '', '50% Salary Cap Utilization');
  const gateBadge = createEl('span', 'pg-badge healthy', 'APPROVED');
  meterHeader.append(meterText, gateBadge);
  const meter = createEl('div', 'pg-meter');
  const meterFill = createEl('div', 'pg-meter-fill');
  meter.appendChild(meterFill);
  meterWrap.append(meterHeader, meter);

  const kpis = createEl('div', 'pg-kpi-row');
  const kpiCap = createKpiCard('Max 50% Cap (Unpaid: 750k)');
  const kpiDrawer = createKpiCard('Shift Drawer Expected Cash');
  const kpiProfit = createKpiCard('Cafe Net Profit Impact');
  kpis.append(kpiCap.box, kpiDrawer.box, kpiProfit.box);

  const note = createEl('div', 'pg-footnote', '');

  function render() {
    cafeBtn.setAttribute('aria-pressed', !isExternalOpex ? 'true' : 'false');
    extBtn.setAttribute('aria-pressed', isExternalOpex ? 'true' : 'false');

    const maxCap = salary * 0.5;
    const projected = unpaid + requestAmt;
    const utilPct = Math.min(100, (projected / maxCap) * 100);
    const allowed = projected <= maxCap;

    salVal.textContent = formatRp(salary);
    reqVal.textContent = formatRp(requestAmt);
    meterText.textContent = `Projected Unpaid: ${formatRp(projected)} / ${formatRp(maxCap)} (${((projected / salary) * 100).toFixed(0)}% of salary)`;
    meterFill.style.width = `${utilPct}%`;
    meterFill.style.backgroundColor = allowed ? '#10b981' : '#ef4444';

    gateBadge.className = `pg-badge ${allowed ? 'healthy' : 'loss'}`;
    gateBadge.textContent = allowed ? 'WITHIN 50% CAP' : 'BLOCKED (>50% CAP)';

    const remaining = Math.max(0, maxCap - unpaid);
    kpiCap.val.textContent = `${formatRp(remaining)} left`;

    // Demonstrate drawer vs P&L firewall for a Rp 500.000 register payout
    const samplePayout = 500000;
    const baseDrawer = 4200000;
    kpiDrawer.val.textContent = `${formatRp(baseDrawer - samplePayout)} (-500k)`;
    kpiProfit.val.textContent = isExternalOpex ? 'Rp 0 (Isolated)' : '-Rp 500.000 (OPEX)';
    note.textContent = isExternalOpex
      ? 'External Non-Cafe payout: physical Shift Cash Drawer drops by Rp 500.000 so cashiers balance to the rupiah, while Cafe OPEX & Net Profit stay untouched.'
      : 'Cafe OPEX payout: deducts from both Shift Cash Drawer and Cafe Net Profit in Financial Reports.';
  }

  salRange.addEventListener('input', () => { salary = Number(salRange.value); render(); });
  reqRange.addEventListener('input', () => { requestAmt = Number(reqRange.value); render(); });
  cafeBtn.addEventListener('click', () => { isExternalOpex = false; render(); });
  extBtn.addEventListener('click', () => { isExternalOpex = true; render(); });

  container.append(topbar, controls, meterWrap, kpis, note);
  render();
}

// --------------------------------------------------------
// Parallax Vault Interactive Simulators (Construction ERP)
// --------------------------------------------------------
function buildPvMcBillingWidget(container) {
  let contractValue = 2_400_000_000;
  let dpPct = 20;
  let priorBilledPct = 35;
  let physicalPct = 62;

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', 'LIVE SIMULATOR // DELTA MC & DP RECOUPMENT'));
  const statusBadge = createEl('span', 'pg-badge healthy', 'VALID MC TERMIN');
  topbar.appendChild(statusBadge);

  const controls = createEl('div', 'pg-controls-grid');

  const fContract = createEl('div', 'pg-field');
  const lContract = createEl('label', '', 'Contract RAB Ceiling (Rp)');
  const vContract = createEl('span', '', formatRp(contractValue));
  lContract.appendChild(vContract);
  const rContract = document.createElement('input');
  rContract.type = 'range';
  rContract.min = '1000000000';
  rContract.max = '6000000000';
  rContract.step = '200000000';
  rContract.value = String(contractValue);
  fContract.append(lContract, rContract);

  const fDp = createEl('div', 'pg-field');
  const lDp = createEl('label', '', 'Down Payment (Uang Muka)');
  const vDp = createEl('span', '', `${dpPct}%`);
  lDp.appendChild(vDp);
  const rDp = document.createElement('input');
  rDp.type = 'range';
  rDp.min = '0';
  rDp.max = '30';
  rDp.step = '5';
  rDp.value = String(dpPct);
  fDp.append(lDp, rDp);

  const fPrior = createEl('div', 'pg-field');
  const lPrior = createEl('label', '', 'Prior MC Billed Cumulative');
  const vPrior = createEl('span', '', `${priorBilledPct}%`);
  lPrior.appendChild(vPrior);
  const rPrior = document.createElement('input');
  rPrior.type = 'range';
  rPrior.min = '0';
  rPrior.max = '85';
  rPrior.step = '5';
  rPrior.value = String(priorBilledPct);
  fPrior.append(lPrior, rPrior);

  const fPhys = createEl('div', 'pg-field');
  const lPhys = createEl('label', '', 'Verified Field Physical Progress');
  const vPhys = createEl('span', '', `${physicalPct}%`);
  lPhys.appendChild(vPhys);
  const rPhys = document.createElement('input');
  rPhys.type = 'range';
  rPhys.min = '0';
  rPhys.max = '105';
  rPhys.step = '1';
  rPhys.value = String(physicalPct);
  fPhys.append(lPhys, rPhys);

  controls.append(fContract, fDp, fPrior, fPhys);

  const kpis = createEl('div', 'pg-kpi-row');
  const kDelta = createKpiCard('Billable Delta Progress', '0%');
  const kGross = createKpiCard('Gross MC Subtotal', formatRp(0));
  const kPayable = createKpiCard('Net Payable (+PPN 11%)', formatRp(0));
  kpis.append(kDelta.box, kGross.box, kPayable.box);

  const ledger = createEl('div', 'pg-pipeline');
  const note = createEl('p', 'pg-footnote', '');

  function render() {
    vContract.textContent = formatRp(contractValue);
    vDp.textContent = `${dpPct}%`;
    vPrior.textContent = `${priorBilledPct}%`;
    vPhys.textContent = `${physicalPct}%`;

    const overCap = physicalPct > 100;
    const clampedPhys = Math.min(100, physicalPct);
    const rawDelta = clampedPhys - priorBilledPct;
    const billableDelta = Math.max(0, rawDelta);

    const grossMc = Math.round(contractValue * (billableDelta / 100));
    const dpRecoup = Math.round(grossMc * (dpPct / 100));
    const retention5 = Math.round(grossMc * 0.05);
    const netDpp = Math.max(0, grossMc - dpRecoup - retention5);
    const ppn11 = Math.round(netDpp * 0.11);
    const grandTotal = netDpp + ppn11;

    if (overCap) {
      statusBadge.className = 'pg-badge loss';
      statusBadge.textContent = 'BLOCKED: EXCEEDS 100% CEILING';
    } else if (rawDelta <= 0) {
      statusBadge.className = 'pg-badge warning';
      statusBadge.textContent = 'BLOCKED: NO BILLABLE DELTA';
    } else {
      statusBadge.className = 'pg-badge healthy';
      statusBadge.textContent = `VALID MC TERMIN (+${billableDelta}%)`;
    }

    kDelta.val.textContent = `+${billableDelta}%`;
    kGross.val.textContent = formatRp(grossMc);
    kPayable.val.textContent = formatRp(grandTotal);

    ledger.innerHTML = '';
    [
      [`1. Gross MC Work Value (${billableDelta}% delta)`, formatRp(grossMc)],
      [`2. Proportional DP Recoupment (${dpPct}%)`, `- ${formatRp(dpRecoup)}`],
      ['3. 5% Retention Holdback (BAST-2)', `- ${formatRp(retention5)}`],
      ['4. Net DPP + PPN 11%', `${formatRp(netDpp)} + ${formatRp(ppn11)}`]
    ].forEach(([lbl, val]) => {
      const row = createEl('div', 'pg-pipe-step');
      row.appendChild(createEl('span', '', lbl));
      row.appendChild(createEl('strong', '', val));
      ledger.appendChild(row);
    });

    note.textContent = overCap
      ? 'computePreviouslyBilledByWorkItem() + server invoice gate blocks cumulative billing > 100% until an official CCO/Addendum increases WBS ceiling.'
      : rawDelta <= 0
        ? 'Cannot issue MC invoice: field physical progress must strictly exceed prior cumulative billed %.'
        : `Prior ${priorBilledPct}% already billed -> only ${billableDelta}% incremental progress is invoiced with automatic DP recoupment & 5% retention holdback.`;
  }

  rContract.addEventListener('input', () => { contractValue = Number(rContract.value); render(); });
  rDp.addEventListener('input', () => { dpPct = Number(rDp.value); render(); });
  rPrior.addEventListener('input', () => { priorBilledPct = Number(rPrior.value); render(); });
  rPhys.addEventListener('input', () => { physicalPct = Number(rPhys.value); render(); });

  container.append(topbar, controls, kpis, ledger, note);
  render();
}

function buildPvModeSwitcherWidget(container) {
  let mode = 'SIMPLE';
  let canViewBudget = true;
  let hasLegacyData = false;

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', 'LIVE SIMULATOR // WORKSPACE MODE ENGINE'));
  const badge = createEl('span', 'pg-badge moderate', '⚡ MODE RINGKAS (SIMPLE)');
  topbar.appendChild(badge);

  const pills = createEl('div', 'pg-pills');
  const btnSimple = createEl('button', 'pg-pill-btn', '⚡ Ringkas (Renovation)');
  const btnDetail = createEl('button', 'pg-pill-btn', '🏗️ Detail (Construction)');
  const btnBudget = createEl('button', 'pg-pill-btn', 'PM / Finance View');
  const btnLegacy = createEl('button', 'pg-pill-btn', 'Has Existing WBS/STA Data');
  [btnSimple, btnDetail, btnBudget, btnLegacy].forEach((b) => { b.type = 'button'; });
  pills.append(btnSimple, btnDetail, btnBudget, btnLegacy);

  const grid = createEl('div', 'pg-table-wrap');
  const table = createEl('table', 'pg-table');
  const thead = document.createElement('thead');
  thead.innerHTML = '<tr><th>Hub Workspace Module</th><th>Visibility</th><th>Landing Behavior</th></tr>';
  const tbody = document.createElement('tbody');
  table.append(thead, tbody);
  grid.appendChild(table);

  const note = createEl('p', 'pg-footnote', '');

  function render() {
    const isSimple = mode === 'SIMPLE';
    btnSimple.setAttribute('aria-pressed', String(isSimple));
    btnDetail.setAttribute('aria-pressed', String(!isSimple));
    btnBudget.setAttribute('aria-pressed', String(canViewBudget));
    btnLegacy.setAttribute('aria-pressed', String(hasLegacyData));

    badge.className = `pg-badge ${isSimple ? 'moderate' : 'healthy'}`;
    badge.textContent = isSimple ? '⚡ MODE RINGKAS (SIMPLE)' : '🏗️ MODE DETAIL (DETAIL)';

    const defaultTab = isSimple
      ? (canViewBudget ? 'Keuangan & Dana' : 'Tugas & Checklist')
      : (!canViewBudget ? 'WBS & Tugas' : (hasLegacyData ? 'WBS / RAB & RAPP' : 'Ringkasan & Budget'));

    const modules = [
      ['Keuangan & Request Dana', canViewBudget, isSimple && canViewBudget ? 'DEFAULT TAB' : 'Active tab'],
      ['Tugas & Checklist / WBS', true, defaultTab === 'WBS & Tugas' || defaultTab === 'Tugas & Checklist' || defaultTab === 'WBS / RAB & RAPP' ? 'DEFAULT TAB' : 'Active tab'],
      ['Foto Progres & Dokumen', true, 'Active tab'],
      ['Segmen / STA Corridor', !isSimple || hasLegacyData, isSimple && hasLegacyData ? 'Preserved (has data)' : (!isSimple ? 'Standard Detail' : 'Hidden cleanly')],
      ['Material Stock & RAPP 4-Pilar', !isSimple || hasLegacyData, isSimple && hasLegacyData ? 'Preserved (has data)' : (!isSimple ? 'Standard Detail' : 'Hidden cleanly')],
      ['Armada & Excavator HM Logs', !isSimple || hasLegacyData, isSimple && hasLegacyData ? 'Preserved (has data)' : (!isSimple ? 'Standard Detail' : 'Hidden cleanly')],
      ['Invoice Klien (MC & Retensi)', canViewBudget && (!isSimple || hasLegacyData), isSimple && !hasLegacyData ? 'Hidden cleanly' : (canViewBudget ? 'Billing active' : 'Redacted')]
    ];

    tbody.innerHTML = '';
    modules.forEach(([name, shown, behavior]) => {
      const tr = document.createElement('tr');
      const tdName = createEl('td', '', name);
      const tdVis = document.createElement('td');
      const b = createEl('span', `pg-badge ${shown ? 'healthy' : 'warning'}`, shown ? 'SHOWN' : 'HIDDEN');
      tdVis.appendChild(b);
      const tdBeh = createEl('td', '', behavior);
      tr.append(tdName, tdVis, tdBeh);
      tbody.appendChild(tr);
    });

    note.textContent = isSimple && hasLegacyData
      ? 'Non-destructive preservation: switching a live construction contract to SIMPLE hides unused tabs while keeping existing WBS, STA, and invoice modules accessible.'
      : isSimple
        ? 'Calm workspace: opens directly on Keuangan & Dana and Checklist tasks without forcing RAB/AHSP import modals.'
        : 'Full construction execution workspace active: RAPP 4-Pilar, Import RAB/AHSP, STA corridors, SPK Subkon, and MC Invoicing.';
  }

  btnSimple.addEventListener('click', () => { mode = 'SIMPLE'; render(); });
  btnDetail.addEventListener('click', () => { mode = 'DETAIL'; render(); });
  btnBudget.addEventListener('click', () => { canViewBudget = !canViewBudget; render(); });
  btnLegacy.addEventListener('click', () => { hasLegacyData = !hasLegacyData; render(); });

  container.append(topbar, pills, grid, note);
  render();
}

function buildPvRbacScopeWidget(container) {
  const roles = [
    {
      id: 'ADMIN',
      label: 'Director / Finance',
      scope: 'FULL_COMPANY (All Projects)',
      unitPricing: 'VISIBLE (RAB, RAPP & Margins)',
      commercialDocs: 'ALLOWED (Kontrak, Invoice, SPK)',
      consumables: 'ALL MATERIALS + WAREHOUSE',
      lifecycle: 'Permanent Corporate Account',
      riskCls: 'healthy',
      summary: 'Full financial oversight across projects, contract revisions, and executive audit logs.'
    },
    {
      id: 'PM',
      label: 'Project Manager',
      scope: 'ASSIGNED_PROJECTS ONLY (Fail-Closed)',
      unitPricing: 'VISIBLE (Within Assigned Projects)',
      commercialDocs: 'ALLOWED (Scoped Project Only)',
      consumables: 'ASSIGNED PROJECT STOCKS',
      lifecycle: 'Scoped by UserProjectAssignment',
      riskCls: 'healthy',
      summary: 'Strictly blocked (403) from unassigned projects; manages WBS packages, STA progress, and team invites.'
    },
    {
      id: 'PELAKSANA',
      label: 'Site Pelaksana',
      scope: 'ASSIGNED_ONLY (Division / WBS Package)',
      unitPricing: 'REDACTED (calcDetails Stripped)',
      commercialDocs: '403 BLOCKED (No Kontrak / RAB / SPK)',
      consumables: 'BBM_SOLAR + SPARE_PART ONLY (When >=1 Pkg)',
      lifecycle: 'Permanent Field Account',
      riskCls: 'moderate',
      summary: 'Sees 0 unassigned WBS rows and zero Rupiah unit rates while retaining full photo/volume reporting & fuel stock visibility.'
    },
    {
      id: 'TEMP_SUBKON',
      label: 'Temp Mandor / Subkon',
      scope: 'SINGLE WORK PACKAGE / STA ONLY',
      unitPricing: 'REDACTED (0 Price Keys in SSR & JSON)',
      commercialDocs: '403 BLOCKED (Strict Isolation)',
      consumables: 'PACKAGE MATERIALS + SHARED FUEL',
      lifecycle: 'AUTO-REVOKED ON SELESAI / EXPIRY',
      riskCls: 'loss',
      summary: 'Onboarded via QR/WA invite link for one division/WBS package; access expires automatically when the project completes.'
    }
  ];

  let selectedRoleIdx = 2;

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', 'SECURITY SIMULATOR // FAIL-CLOSED RBAC'));
  const badge = createEl('span', 'pg-badge moderate', 'ASSIGNED_ONLY');
  topbar.appendChild(badge);

  const pills = createEl('div', 'pg-pills');
  const roleBtns = roles.map((r, idx) => {
    const btn = createEl('button', 'pg-pill-btn', r.label);
    btn.type = 'button';
    btn.addEventListener('click', () => { selectedRoleIdx = idx; render(); });
    pills.appendChild(btn);
    return btn;
  });

  const pipeline = createEl('div', 'pg-pipeline');
  const note = createEl('p', 'pg-footnote', '');

  function render() {
    const r = roles[selectedRoleIdx];
    roleBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === selectedRoleIdx)));
    badge.className = `pg-badge ${r.riskCls}`;
    badge.textContent = r.scope;

    pipeline.innerHTML = '';
    [
      ['Project & WBS Scope', r.scope],
      ['RAB / RAPP Unit Prices', r.unitPricing],
      ['Commercial Docs (KONTRAK/RAB/INVOICE)', r.commercialDocs],
      ['Shared Consumables (BBM_SOLAR / SPARE_PART)', r.consumables],
      ['Session Lifecycle Guard', r.lifecycle]
    ].forEach(([k, v]) => {
      const row = createEl('div', 'pg-pipe-step');
      row.appendChild(createEl('span', '', k));
      row.appendChild(createEl('strong', '', v));
      pipeline.appendChild(row);
    });

    note.textContent = r.summary;
  }

  container.append(topbar, pills, pipeline, note);
  render();
}

function buildPvFieldOutboxWidget(container) {
  let isOnline = false;
  let seq = 1;
  let mediaMb = 4.2;
  let queue = [
    { id: 'crid-01', store: 'reports', label: 'STA 02+400 Timemark Photo + Volume (+12 m3)', status: 'PENDING', retries: 0 },
    { id: 'crid-02', store: 'checkins', label: 'GPS Selfie Check-In (-6.238, 107.001)', status: 'PENDING', retries: 0 }
  ];

  const topbar = createEl('div', 'pg-topbar');
  topbar.appendChild(createEl('span', 'pg-title', 'FIELD PWA SIMULATOR // INDEXEDDB V2 OUTBOX'));
  const netBadge = createEl('span', 'pg-badge warning', '0-BAR SITE OFFLINE');
  topbar.appendChild(netBadge);

  const pills = createEl('div', 'pg-pills');
  const btnNet = createEl('button', 'pg-pill-btn', 'Signal: Offline');
  const btnPhoto = createEl('button', 'pg-pill-btn', '+ Queue STA Photo Log');
  const btnHm = createEl('button', 'pg-pill-btn', '+ Log Excavator HM');
  const btn401 = createEl('button', 'pg-pill-btn', 'Simulate 401 Expiry');
  const btnSync = createEl('button', 'pg-pill-btn', 'Flush & Lock DB');
  [btnNet, btnPhoto, btnHm, btn401, btnSync].forEach((b) => { b.type = 'button'; });
  pills.append(btnNet, btnPhoto, btnHm, btn401, btnSync);

  const meterWrap = createEl('div', '');
  const meterTrack = createEl('div', 'pg-meter');
  const meterFill = createEl('div', 'pg-meter-fill');
  meterTrack.appendChild(meterFill);
  const meterCap = createEl('p', 'pg-footnote', '');
  meterCap.style.marginTop = '0.35rem';
  meterWrap.append(meterTrack, meterCap);

  const listWrap = createEl('div', 'pg-pipeline');
  const note = createEl('p', 'pg-footnote', '');

  function render() {
    netBadge.className = `pg-badge ${isOnline ? 'healthy' : 'warning'}`;
    netBadge.textContent = isOnline ? '4G SITE SIGNAL ONLINE' : '0-BAR SITE OFFLINE';
    btnNet.textContent = isOnline ? 'Signal: 4G Online' : 'Signal: Offline';
    btnNet.setAttribute('aria-pressed', String(isOnline));

    const pct = Math.min(100, (mediaMb / 25) * 100);
    meterFill.style.width = `${pct.toFixed(1)}%`;
    meterFill.style.backgroundColor = pct > 80 ? '#fb923c' : '#38bdf8';
    meterCap.textContent = `IDB v2 Media Storage Quota: ${mediaMb.toFixed(1)} MB / 25.0 MB (Max 25 queued items)`;

    listWrap.innerHTML = '';
    if (queue.length === 0) {
      const empty = createEl('div', 'pg-pipe-step');
      empty.appendChild(createEl('span', '', 'All IndexedDB reports & check-ins flushed with zero duplicates.'));
      empty.appendChild(createEl('strong', '', '0 PENDING'));
      listWrap.appendChild(empty);
    } else {
      queue.slice(0, 4).forEach((item) => {
        const row = createEl('div', 'pg-pipe-step');
        row.appendChild(createEl('span', '', `[${item.store}] ${item.label} (${item.id})`));
        const stCls = item.status === 'SYNCED' ? 'healthy' : (item.status === 'AUTH_REQUIRED' ? 'loss' : 'moderate');
        row.appendChild(createEl('span', `pg-badge ${stCls}`, item.status));
        listWrap.appendChild(row);
      });
    }

    const authPaused = queue.some((q) => q.status === 'AUTH_REQUIRED');
    note.textContent = authPaused
      ? '401 session expiry detected: sync paused into AUTH_REQUIRED state without deleting queued site evidence until user re-authenticates.'
      : 'Each queued item carries a unique clientRequestId so PostgreSQL FOR UPDATE handlers deduplicate retries cleanly.';
  }

  btnNet.addEventListener('click', () => { isOnline = !isOnline; render(); });
  btnPhoto.addEventListener('click', () => {
    if (queue.length >= 25 || mediaMb >= 23.5) return;
    seq += 1;
    mediaMb += 2.4;
    queue.unshift({
      id: `crid-0${seq}`,
      store: 'reports',
      label: `Compressed Timemark Concrete Pour #${seq}`,
      status: isOnline ? 'SYNCED' : 'PENDING'
    });
    render();
  });
  btnHm.addEventListener('click', () => {
    if (queue.length >= 25) return;
    seq += 1;
    mediaMb += 0.8;
    queue.unshift({
      id: `crid-0${seq}`,
      store: 'reports',
      label: `Excavator PC200 HM 1,242 -> 1,248.5h`,
      status: isOnline ? 'SYNCED' : 'PENDING'
    });
    render();
  });
  btn401.addEventListener('click', () => {
    if (queue.length === 0) {
      queue.push({ id: `crid-0${++seq}`, store: 'checkins', label: 'Offline Field Report', status: 'AUTH_REQUIRED' });
    } else {
      queue = queue.map((q) => (q.status === 'PENDING' ? { ...q, status: 'AUTH_REQUIRED' } : q));
    }
    render();
  });
  btnSync.addEventListener('click', () => {
    isOnline = true;
    queue = [];
    mediaMb = 0;
    render();
  });

  container.append(topbar, pills, meterWrap, listWrap, note);
  render();
}

function renderFeatureShowcase(featureShowcase, { screenshots = [], projectTitle = '', onInspectScreenshot = null } = {}) {
  const section = document.getElementById('feature-showcase-section');
  const subtitleEl = section?.querySelector('.feature-showcase-subtitle');
  const tablist = document.getElementById('feature-tablist');
  const panelsWrap = document.getElementById('feature-panels');
  if (!section || !tablist || !panelsWrap) return;

  if (!featureShowcase || !Array.isArray(featureShowcase.modules) || featureShowcase.modules.length === 0) {
    section.style.display = 'none';
    return;
  }

  section.style.display = 'block';
  if (subtitleEl && featureShowcase.subtitle) {
    subtitleEl.textContent = featureShowcase.subtitle;
  }
  tablist.innerHTML = '';
  panelsWrap.innerHTML = '';

  const tabs = [];
  const panels = [];
  const widgetBuilders = {
    'hpp-calculator': buildHppWidget,
    'stock-wac': buildStockWacWidget,
    'regional-audit': buildRegionalAuditWidget,
    'offline-kds': buildOfflineKdsWidget,
    'cashbon-firewall': buildCashbonFirewallWidget,
    'pv-mc-billing': buildPvMcBillingWidget,
    'pv-mode-switcher': buildPvModeSwitcherWidget,
    'pv-rbac-scope': buildPvRbacScopeWidget,
    'pv-field-outbox': buildPvFieldOutboxWidget
  };

  let activeIndex = Math.max(0, featureShowcase.modules.findIndex((m) => m.id === featureShowcase.defaultTab));

  function selectTab(nextIdx, { moveFocus = false, scrollTab = true } = {}) {
    activeIndex = (nextIdx + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const isSelected = i === activeIndex;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      tab.toggleAttribute('focusgroupstart', isSelected);
      const panel = panels[i];
      if (isSelected) {
        panel.removeAttribute('hidden');
        panel.tabIndex = 0;
      } else {
        panel.hidden = 'until-found';
        panel.removeAttribute('tabindex');
      }
    });

    const activeTab = tabs[activeIndex];
    if (moveFocus) activeTab.focus();
    if (scrollTab) {
      try {
        activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
      } catch {
        activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }
  }

  featureShowcase.modules.forEach((mod, idx) => {
    const isInitial = idx === activeIndex;
    const tab = createEl('button', 'feature-tab', mod.tabLabel);
    tab.type = 'button';
    tab.id = `ftab-${mod.id}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(isInitial));
    tab.tabIndex = isInitial ? 0 : -1;
    if (isInitial) tab.setAttribute('focusgroupstart', '');

    tab.addEventListener('click', () => selectTab(idx));
    tablist.appendChild(tab);
    tabs.push(tab);

    const panel = createEl('div', '');
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    if (isInitial) {
      panel.tabIndex = 0;
    } else {
      panel.hidden = 'until-found';
    }

    const inner = createEl('div', 'feature-panel-inner');
    const copyCol = createEl('div', 'feature-panel-copy');
    copyCol.appendChild(createEl('div', 'section-eyebrow', mod.eyebrow));
    copyCol.appendChild(createEl('h3', 'feature-panel-title', mod.title));
    copyCol.appendChild(createEl('p', 'feature-panel-pain', mod.painSolved));

    const capList = createEl('ul', 'feature-cap-list');
    (mod.capabilities || []).forEach((cap) => {
      const li = document.createElement('li');
      li.appendChild(createEl('strong', '', cap.label));
      li.appendChild(document.createTextNode(cap.detail));
      capList.appendChild(li);
    });
    copyCol.appendChild(capList);

    const stageCol = createEl('div', 'feature-panel-stage');

    const matchedShot = Number.isInteger(mod.screenshotIndex) ? screenshots[mod.screenshotIndex] : null;
    if (matchedShot) {
      const previewCard = createEl('div', 'feature-shot-preview');
      const chromeBar = createEl('div', 'browser-chrome');
      const dots = createEl('div', 'browser-dots');
      dots.append(createEl('span'), createEl('span'), createEl('span'));
      const urlPill = createEl('span', 'browser-url', matchedShot.urlLabel || mod.tabLabel);
      const expandHint = createEl('span', 'browser-zoom-hint', 'Real App UI ↗');
      chromeBar.append(dots, urlPill, expandHint);

      const shotBtn = createEl('button', 'feature-shot-btn');
      shotBtn.type = 'button';
      shotBtn.setAttribute('aria-label', `Inspect full-resolution screenshot: ${matchedShot.title}`);

      const shotImg = document.createElement('img');
      shotImg.src = matchedShot.src;
      shotImg.alt = `${projectTitle} — ${matchedShot.title}`;
      if (matchedShot.width && matchedShot.height) {
        shotImg.width = matchedShot.width;
        shotImg.height = matchedShot.height;
      }
      shotImg.loading = 'lazy';

      const pill = createEl('span', 'screen-hover-pill', 'Inspect Full Screen');
      shotBtn.append(shotImg, pill);
      shotBtn.addEventListener('click', () => {
        if (typeof onInspectScreenshot === 'function') {
          onInspectScreenshot(mod.screenshotIndex);
        }
      });

      previewCard.append(chromeBar, shotBtn);
      stageCol.appendChild(previewCard);
    }

    const widgetCol = createEl('div', 'playground-card');
    const builder = widgetBuilders[mod.widgetType];
    if (builder) builder(widgetCol);
    stageCol.appendChild(widgetCol);

    inner.append(copyCol, stageCol);
    panel.appendChild(inner);
    panelsWrap.appendChild(panel);
    panels.push(panel);
  });

  // Keyboard navigation (selection follows focus across all browsers)
  tablist.addEventListener('keydown', (e) => {
    const currentIdx = tabs.indexOf(document.activeElement);
    if (currentIdx === -1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectTab(currentIdx + 1, { moveFocus: true });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab(currentIdx - 1, { moveFocus: true });
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectTab(0, { moveFocus: true });
    } else if (e.key === 'End') {
      e.preventDefault();
      selectTab(tabs.length - 1, { moveFocus: true });
    }
  });

  // Sync tab selection if browser Find-in-Page reveals a hidden="until-found" panel
  panelsWrap.addEventListener('beforematch', (e) => {
    const matchedPanel = e.target.closest('[role="tabpanel"]');
    const idx = panels.indexOf(matchedPanel);
    if (idx !== -1) selectTab(idx);
  });

  // Scrollability edge fade fallback when scroll-driven animations are unsupported
  if (!CSS.supports('animation-timeline', 'scroll()') && tabs.length > 1) {
    const first = tabs[0];
    const last = tabs[tabs.length - 1];
    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        tablist.classList.toggle(target === first ? 'more-start' : 'more-end', intersectionRatio < 1);
      }
    }, { root: tablist, threshold: 1, rootMargin: '1px' });
    observer.observe(first);
    observer.observe(last);
  }
}

function setupShowcaseAndLightbox(screenshots, projectTitle, { showcaseOrder } = {}) {
  const section = document.getElementById('showcase-section');
  const track = document.getElementById('showcase-track');
  const markersNav = document.getElementById('showcase-markers');
  const statusEl = document.getElementById('showcase-status');
  const counterEl = document.getElementById('showcase-counter');
  const prevBtn = document.getElementById('showcase-prev');
  const nextBtn = document.getElementById('showcase-next');
  const controlsWrap = section?.querySelector('.showcase-controls');

  const lightbox = document.getElementById('screenshot-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbBadge = document.getElementById('lightbox-badge');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  if (!section || !track || !screenshots || screenshots.length === 0) {
    if (section) section.style.display = 'none';
    return;
  }

  const orderedIndices = Array.isArray(showcaseOrder) && showcaseOrder.length === screenshots.length
    ? showcaseOrder
    : screenshots.map((_, i) => i);

  section.style.display = 'block';
  track.innerHTML = '';
  markersNav.innerHTML = '';

  const total = orderedIndices.length;
  const isLooping = total >= 3;
  track.classList.toggle('is-looping', isLooping);

  if (total === 1) {
    if (controlsWrap) controlsWrap.style.display = 'none';
    markersNav.style.display = 'none';
  } else {
    if (controlsWrap) controlsWrap.style.display = 'flex';
    markersNav.style.display = 'flex';
  }

  const formatPad = (n) => String(n).padStart(2, '0');
  const slides = [];
  const markers = [];

  orderedIndices.forEach((origIdx, idx) => {
    const shot = screenshots[origIdx];
    const slide = createEl('div', 'showcase-slide');
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${idx + 1} of ${total}`);
    slide.dataset.index = String(idx);
    slide.dataset.markerName = `View screenshot ${idx + 1}: ${shot.title}`;

    const isMobile = shot.device === 'mobile';
    const frame = createEl('div', `device-frame ${isMobile ? 'mobile' : 'desktop'}`);

    if (!isMobile) {
      const chromeBar = createEl('div', 'browser-chrome');
      const dots = createEl('div', 'browser-dots');
      dots.append(createEl('span'), createEl('span'), createEl('span'));
      const urlPill = createEl('span', 'browser-url', shot.urlLabel || projectTitle.toLowerCase());
      const zoomHint = createEl('span', 'browser-zoom-hint', 'Expand ↗');
      chromeBar.append(dots, urlPill, zoomHint);
      frame.appendChild(chromeBar);
    } else {
      const notchBar = createEl('div', 'mobile-chrome');
      notchBar.appendChild(createEl('span', 'mobile-speaker'));
      frame.appendChild(notchBar);
    }

    const triggerBtn = createEl('button', 'showcase-trigger');
    triggerBtn.type = 'button';
    triggerBtn.setAttribute('aria-label', `Inspect full-resolution screenshot: ${shot.title}`);

    const imgWrap = createEl('div', 'device-screen');
    const img = document.createElement('img');
    img.src = shot.src;
    img.alt = `${projectTitle} — ${shot.title}`;
    if (shot.width && shot.height) {
      img.width = shot.width;
      img.height = shot.height;
    }
    if (idx === 0) {
      img.setAttribute('fetchpriority', 'high');
    } else {
      img.loading = 'lazy';
      img.setAttribute('fetchpriority', 'low');
    }

    const hoverOverlay = createEl('span', 'screen-hover-pill', 'Click to Inspect Full View');
    imgWrap.append(img, hoverOverlay);
    triggerBtn.appendChild(imgWrap);
    triggerBtn.addEventListener('click', () => openLightbox(origIdx));

    frame.appendChild(triggerBtn);

    const captionBlock = createEl('div', 'showcase-caption');
    const badge = createEl('span', 'showcase-badge', shot.badge);
    const title = createEl('h3', 'showcase-slide-title', shot.title);
    const desc = createEl('p', 'showcase-slide-desc', shot.caption);
    captionBlock.append(badge, title, desc);

    slide.append(frame, captionBlock);
    track.appendChild(slide);
    slides.push(slide);

    const marker = createEl('button', 'showcase-marker-btn');
    marker.type = 'button';
    marker.setAttribute('aria-label', slide.dataset.markerName);
    marker.title = shot.title;
    marker.addEventListener('click', () => navigateToIndex(idx, { viaMarker: true }));
    markersNav.appendChild(marker);
    markers.push(marker);
  });

  if (isLooping && !CSS.supports('order: sibling-count()')) {
    track.style.setProperty('--children-count', String(total));
  }

  let settledIndex = 0;
  let activeMarkerIndex = 0;
  let pendingTargetIndex = null;
  let pendingTargetScrollLeft = null;
  let queuedDirection = null;
  let isCompensating = false;
  let scrollRafId = null;
  let scrollFallbackTimer = null;

  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getSlideCenter = (slide) => slide.offsetLeft + slide.offsetWidth / 2;
  const getTrackCenter = () => track.scrollLeft + track.clientWidth / 2;

  function findNearestIndex() {
    const center = getTrackCenter();
    let bestIdx = settledIndex;
    let bestDist = Infinity;
    slides.forEach((s, i) => {
      const dist = Math.abs(getSlideCenter(s) - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    });
    return bestIdx;
  }

  function updateVisualMarkers(idx) {
    activeMarkerIndex = idx;
    markers.forEach((btn, i) => {
      if (i === idx) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    if (counterEl) {
      counterEl.textContent = `${formatPad(idx + 1)} / ${formatPad(total)}`;
    }
  }

  function updateFiniteButtons(idx) {
    if (isLooping || total <= 1) return;
    const prevWasFocused = document.activeElement === prevBtn;
    const nextWasFocused = document.activeElement === nextBtn;
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === total - 1;
    if (prevBtn.disabled && prevWasFocused && !nextBtn.disabled) nextBtn.focus();
    else if (nextBtn.disabled && nextWasFocused && !prevBtn.disabled) prevBtn.focus();
  }

  function applyParkingWithCompensation(nextCurrentValue, { lockOverflow = true } = {}) {
    const anchorSlide = slides[settledIndex];
    const beforeOffset = anchorSlide.offsetLeft;
    const prevSnap = track.style.scrollSnapType;
    const prevBehavior = track.style.scrollBehavior;

    isCompensating = true;
    track.style.scrollSnapType = 'none';
    track.style.scrollBehavior = 'auto';
    if (lockOverflow) track.style.overflowX = 'hidden';

    if (nextCurrentValue === null) {
      track.style.removeProperty('--current');
    } else {
      track.style.setProperty('--current', String(nextCurrentValue));
    }

    const afterOffset = anchorSlide.offsetLeft;
    const delta = afterOffset - beforeOffset;
    if (delta !== 0) {
      track.scrollLeft += delta;
    }

    track.style.scrollSnapType = prevSnap;
    track.style.scrollBehavior = prevBehavior;

    if (lockOverflow) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          track.style.overflowX = '';
          isCompensating = false;
        });
      });
    } else {
      isCompensating = false;
    }
  }

  function scrollSlideByDelta(targetIdx) {
    const targetSlide = slides[targetIdx];
    const delta = getSlideCenter(targetSlide) - getTrackCenter();
    pendingTargetIndex = targetIdx;
    pendingTargetScrollLeft = Math.round(track.scrollLeft);
    updateVisualMarkers(targetIdx);

    if (Math.abs(delta) < 2) {
      handleScrollSettled({ announce: true });
      return;
    }

    track.scrollBy({
      left: delta,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
  }

  function navigateToIndex(targetIdx, { viaMarker = false } = {}) {
    if (viaMarker && isLooping && targetIdx !== settledIndex) {
      // Clear parked order so markers always travel sequentially without wrapping backward
      applyParkingWithCompensation(null, { lockOverflow: false });
    }
    scrollSlideByDelta(targetIdx);
  }

  function navigateByDirection(dir) {
    if (total <= 1) return;
    if (isLooping && track.style.getPropertyValue('--current') === '') {
      queuedDirection = dir;
      return;
    }

    const baseIdx = pendingTargetIndex !== null ? pendingTargetIndex : settledIndex;
    let nextIdx = baseIdx + dir;
    if (isLooping) {
      nextIdx = (nextIdx + total) % total;
    } else {
      nextIdx = Math.max(0, Math.min(total - 1, nextIdx));
    }
    scrollSlideByDelta(nextIdx);
  }

  function handleScrollSettled({ announce = true } = {}) {
    if (isCompensating) return;

    if (
      pendingTargetIndex !== null &&
      pendingTargetScrollLeft !== null &&
      Math.round(track.scrollLeft) === pendingTargetScrollLeft
    ) {
      return;
    }

    const nearest = findNearestIndex();
    const changed = nearest !== settledIndex;
    settledIndex = nearest;
    pendingTargetIndex = null;
    pendingTargetScrollLeft = null;

    if (isLooping) {
      const hasQueued = queuedDirection !== null;
      applyParkingWithCompensation(settledIndex, { lockOverflow: !hasQueued });
    }

    updateVisualMarkers(settledIndex);
    updateFiniteButtons(settledIndex);

    if (announce && changed && statusEl) {
      const shot = screenshots[orderedIndices[settledIndex]];
      statusEl.textContent = `Showing screenshot ${settledIndex + 1} of ${total}: ${shot.title}`;
    }

    if (queuedDirection !== null) {
      const dir = queuedDirection;
      queuedDirection = null;
      navigateByDirection(dir);
    }
  }

  // Initial silent sync (compensate scrollLeft for parked :last-child so slide 0 is centered)
  if (isLooping) {
    applyParkingWithCompensation(0, { lockOverflow: false });
  }
  updateVisualMarkers(0);
  updateFiniteButtons(0);

  prevBtn?.addEventListener('click', () => navigateByDirection(-1));
  nextBtn?.addEventListener('click', () => navigateByDirection(1));

  track.addEventListener('scroll', () => {
    if (isCompensating) return;
    if (pendingTargetIndex === null) {
      if (scrollRafId === null) {
        scrollRafId = requestAnimationFrame(() => {
          scrollRafId = null;
          const nearest = findNearestIndex();
          if (nearest !== activeMarkerIndex) {
            updateVisualMarkers(nearest);
          }
        });
      }
    }
    if (!('onscrollend' in window)) {
      clearTimeout(scrollFallbackTimer);
      scrollFallbackTimer = setTimeout(() => handleScrollSettled({ announce: true }), 140);
    }
  }, { passive: true });

  if ('onscrollend' in window) {
    track.addEventListener('scrollend', () => handleScrollSettled({ announce: true }));
  }

  // Native Top-Layer Lightbox Logic
  let lightboxIndex = 0;

  function renderLightboxSlide(idx) {
    lightboxIndex = (idx + total) % total;
    const shot = screenshots[lightboxIndex];
    lbImg.src = shot.src;
    lbImg.alt = `${projectTitle} — ${shot.title}`;
    lbImg.className = shot.device === 'mobile' ? 'is-mobile' : '';
    lbBadge.textContent = shot.badge || '';
    lbTitle.textContent = shot.title;
    lbCaption.textContent = shot.caption || '';
    lbCounter.textContent = `${formatPad(lightboxIndex + 1)} / ${formatPad(total)}`;
    if (lbPrev) lbPrev.style.display = total > 1 ? 'inline-flex' : 'none';
    if (lbNext) lbNext.style.display = total > 1 ? 'inline-flex' : 'none';
  }

  function openLightbox(idx) {
    if (!lightbox || typeof lightbox.showModal !== 'function') return;
    renderLightboxSlide(idx);
    lightbox.showModal();
  }

  lbPrev?.addEventListener('click', () => renderLightboxSlide(lightboxIndex - 1));
  lbNext?.addEventListener('click', () => renderLightboxSlide(lightboxIndex + 1));

  lightbox?.addEventListener('keydown', (e) => {
    if (!lightbox.open || total <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      renderLightboxSlide(lightboxIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      renderLightboxSlide(lightboxIndex + 1);
    }
  });

  lightbox?.addEventListener('close', () => {
    lightbox.returnValue = '';
  });

    if (lightbox && !('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = lightbox.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    lightbox.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
    lightbox.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) lightbox.close();
      pressedOutside = false;
    });
  }

  return { openLightbox };
}

const PROJECT_ALIASES = {
  babysheduler: 'babyscheduler'
};

document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const rawId = urlParams.get('id');
  const projectId = PROJECT_ALIASES[rawId] || rawId;

  const project = projectsData[projectId];

  if (project) {
    document.title = `${project.title} — PT Gingetsu Orbit System`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', `${project.title}: ${project.subtitle}`);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${project.title} — PT Gingetsu Orbit System`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', project.subtitle);

    document.getElementById('project-title').textContent = project.title;
    document.getElementById('project-subtitle').textContent = project.subtitle;
    document.getElementById('project-description').innerHTML = project.description;
    document.getElementById('project-role').textContent = project.role;
    document.getElementById('project-year').textContent = project.year;
    document.getElementById('banner-text').textContent = project.title;

    // Banner Background
    const banner = document.getElementById('project-banner');
    const bannerText = document.getElementById('banner-text');
    banner.style.background = project.accentGradient;

    if (project.image) {
      let logoOverlay = document.getElementById('banner-logo-overlay');
      if (!logoOverlay) {
        logoOverlay = document.createElement('div');
        logoOverlay.id = 'banner-logo-overlay';
        logoOverlay.style.position = 'absolute';
        banner.appendChild(logoOverlay);
      }
      banner.style.position = 'relative';
      logoOverlay.style.inset = '24px 32px';
      logoOverlay.style.background = `url('${project.image}') center / contain no-repeat`;

      if (project.invertLogo) {
        logoOverlay.style.filter = 'brightness(0) invert(1)';
        logoOverlay.style.opacity = '0.92';
      } else {
        logoOverlay.style.filter = 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.35))';
        logoOverlay.style.opacity = '1';
      }
      bannerText.style.display = 'none';
    } else {
      const logoOverlay = document.getElementById('banner-logo-overlay');
      if (logoOverlay) logoOverlay.remove();
      bannerText.style.display = 'block';
    }

    // Tech Stack
    const techContainer = document.getElementById('project-tech');
    if (techContainer && project.techStack) {
      techContainer.innerHTML = '';
      techContainer.style.display = 'flex';
      techContainer.style.flexWrap = 'wrap';
      techContainer.style.gap = '0.5rem';
      project.techStack.forEach(tech => {
        const span = createEl('span', 'tech-pill', tech);
        techContainer.appendChild(span);
      });
    }

    // Key Feature Highlights, Unique Feature Showcase & Interactive Product Showcase
    renderFeatureHighlights(project.featureHighlights);
    const showcaseApi = setupShowcaseAndLightbox(project.screenshots, project.title, {
      showcaseOrder: project.showcaseOrder
    });
    renderFeatureShowcase(project.featureShowcase, {
      screenshots: project.screenshots || [],
      projectTitle: project.title,
      onInspectScreenshot: showcaseApi?.openLightbox
    });

    // Tags
    const tagsContainer = document.getElementById('project-tags');
    if (tagsContainer && project.tags) {
      tagsContainer.innerHTML = '';
      tagsContainer.style.display = 'flex';
      tagsContainer.style.flexWrap = 'wrap';
      tagsContainer.style.gap = '0.5rem';
      project.tags.forEach(tag => {
        const span = createEl('span', 'tech-pill', tag);
        tagsContainer.appendChild(span);
      });
    }

    // Architecture Diagram (Mermaid Topology)
    const archSection = document.getElementById('architecture-section');
    const archToggle = document.getElementById('architecture-toggle');
    const archToggleIcon = document.getElementById('architecture-toggle-icon');
    const archWrapper = document.getElementById('architecture-wrapper');
    const archContainer = document.getElementById('project-architecture');

    if (project.architectureMermaid) {
      archSection.style.display = 'block';
      archContainer.style.display = 'block';
      archContainer.style.textAlign = 'center';
      archContainer.style.overflowX = 'auto';
      archContainer.style.paddingBottom = '1rem';

      let isArchOpen = true;
      archToggle.addEventListener('click', () => {
        isArchOpen = !isArchOpen;
        if (isArchOpen) {
          archWrapper.style.gridTemplateRows = '1fr';
          archWrapper.style.opacity = '1';
          archContainer.style.transform = 'translateY(0)';
          archToggleIcon.style.transform = 'rotate(0deg)';
        } else {
          archWrapper.style.gridTemplateRows = '0fr';
          archWrapper.style.opacity = '0';
          archContainer.style.transform = 'translateY(-15px)';
          archToggleIcon.style.transform = 'rotate(-90deg)';
        }
      });

      const renderMermaid = async () => {
        archContainer.innerHTML = '';
        let mermaidData = project.architectureMermaid;
        if (window.innerWidth <= 900) {
          mermaidData = mermaidData.replace('graph LR', 'graph TD');
        }

        try {
          const graphId = `mermaid-arch-${++mermaidRenderSeq}`;
          const { svg } = await mermaid.render(graphId, mermaidData);
          archContainer.innerHTML = svg;
        } catch (err) {
          console.error('Mermaid parsing failed', err);
        }
      };

      await renderMermaid();

      // Re-initialize and re-render diagram cleanly whenever theme toggles
      const themeObserver = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.attributeName === 'data-theme') {
            configureMermaid(document.documentElement.getAttribute('data-theme') || 'dark');
            if (isArchOpen) renderMermaid();
          }
        }
      });
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (isArchOpen) renderMermaid();
        }, 300);
      });
    } else {
      archSection.style.display = 'none';
    }

    // Live Link or Private Access
    const linkBtn = document.getElementById('project-live-link');
    if (project.liveLink && project.liveLink === '#') {
      linkBtn.style.display = 'inline-flex';
      linkBtn.href = `mailto:gin@gingetsuorbit.id?subject=Private Demo Request: ${project.title}`;

      const textSpan = document.getElementById('project-live-link-text');
      if (textSpan) {
        textSpan.innerHTML = `
          <div class="morph-wrapper">
            <span class="morph-original">Request Private Demo 🔒</span>
            <span class="morph-hover">Under NDA - Request Access</span>
          </div>
        `;
      }
    } else if (project.liveLink && project.liveLink !== '#') {
      linkBtn.style.display = 'inline-flex';
      linkBtn.href = project.liveLink;

      const textSpan = document.getElementById('project-live-link-text');
      const displayUrl = project.liveLink.replace(/^https?:\/\//, '');

      if (textSpan) {
        textSpan.innerHTML = `
          <div class="morph-wrapper">
            <span class="morph-original">Visit Live Site</span>
            <span class="morph-hover">${displayUrl}</span>
          </div>
        `;
      }
    } else {
      linkBtn.style.display = 'none';
    }

    // Play Store Link
    const playStoreBtn = document.getElementById('project-playstore-link');
    if (project.playStoreLink) {
      playStoreBtn.style.display = 'inline-flex';
      playStoreBtn.href = project.playStoreLink;
    } else {
      playStoreBtn.style.display = 'none';
    }

    // iOS Link
    const iosBtn = document.getElementById('project-ios-link');
    if (project.iosLink) {
      iosBtn.style.display = 'inline-flex';
      iosBtn.href = project.iosLink;
    } else {
      iosBtn.style.display = 'none';
    }

    // Direct B2B Inquiry Link
    const inquireBtn = document.getElementById('project-inquire-link');
    if (inquireBtn) {
      const msg = encodeURIComponent(`Hi Gin, I reviewed the ${project.title} case study and would like to discuss building a similar system for my business.`);
      inquireBtn.href = `https://wa.me/6287748476477?text=${msg}`;
    }
  } else {
    document.getElementById('project-title').textContent = 'Project Not Found';
    document.getElementById('project-subtitle').textContent = 'Return to home to view available projects.';
    document.getElementById('project-description').textContent = '';
    document.getElementById('project-live-link').style.display = 'none';
    document.getElementById('project-architecture').style.display = 'none';
  }
});

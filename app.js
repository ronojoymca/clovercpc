// Clover CPC Operational Value Dashboard Logic

// Raw spreadsheet data with KPA Pillars & Streams bifurcation
const KPI_DATA = [
  {
    "kpa": "Reservations",
    "softwareEval": "Enquiry Call/In-Bound",
    "financialValue": "Converts enquiries into bookings",
    "monthlyValueStr": "2,50,000–5,00,000",
    "minVal": 250000,
    "maxVal": 500000,
    "pillar": "revenue",
    "stream": "rooms"
  },
  {
    "kpa": "Reservations",
    "softwareEval": "Out Bound Call",
    "financialValue": "Generates repeat guests & upselling",
    "monthlyValueStr": "75,000–2,00,000",
    "minVal": 75000,
    "maxVal": 200000,
    "pillar": "revenue",
    "stream": "rooms"
  },
  {
    "kpa": "Reservations",
    "softwareEval": "Quotation",
    "financialValue": "Higher conversion of group/corporate bookings",
    "monthlyValueStr": "50,000–1,50,000",
    "minVal": 50000,
    "maxVal": 150000,
    "pillar": "revenue",
    "stream": "rooms"
  },
  {
    "kpa": "Reservations",
    "softwareEval": "Reservation",
    "financialValue": "Prevents double booking & lost inventory",
    "monthlyValueStr": "1,00,000–3,00,000",
    "minVal": 100000,
    "maxVal": 300000,
    "pillar": "velocity",
    "stream": "rooms"
  },
  {
    "kpa": "Payment Collection",
    "softwareEval": "AR Collections",
    "financialValue": "Improves reviews and repeat business",
    "monthlyValueStr": "50,000–1,50,000",
    "minVal": 50000,
    "maxVal": 150000,
    "pillar": "leakage",
    "stream": "finance"
  },
  {
    "kpa": "Payment Collection",
    "softwareEval": "Collection Allocation",
    "financialValue": "Captures restaurant sales accurately",
    "monthlyValueStr": "40,000–1,20,000",
    "minVal": 40000,
    "maxVal": 120000,
    "pillar": "velocity",
    "stream": "finance",
    "fileLocation": "https://ap.wps.com/cms/module/common/loadPlatform/?sid=cbCaekiKCcpOD02m&v=v2"
  },
  {
    "kpa": "Food Order",
    "softwareEval": "Guest Enquiry",
    "financialValue": "Reduces complaints & improves repeat F&B business",
    "monthlyValueStr": "20,000–80,000",
    "minVal": 20000,
    "maxVal": 80000,
    "pillar": "velocity",
    "stream": "f&b"
  },
  {
    "kpa": "Food Order",
    "softwareEval": "Raising of KOT",
    "financialValue": "Faster cash inflow and fewer bad debts",
    "monthlyValueStr": "1,00,000–4,00,000",
    "minVal": 100000,
    "maxVal": 400000,
    "pillar": "velocity",
    "stream": "f&b"
  },
  {
    "kpa": "Food Order",
    "softwareEval": "Delivery On Time",
    "financialValue": "Recovery of overdue receivables",
    "monthlyValueStr": "50,000–2,00,000",
    "minVal": 50000,
    "maxVal": 200000,
    "pillar": "velocity",
    "stream": "f&b"
  },
  {
    "kpa": "Food Bill",
    "softwareEval": "Collection Follow Up",
    "financialValue": "Accurate accounting, avoids disputes",
    "monthlyValueStr": "20,000–75,000",
    "minVal": 20000,
    "maxVal": 75000,
    "pillar": "leakage",
    "stream": "f&b"
  },
  {
    "kpa": "Food Bill",
    "softwareEval": "Payment Collection",
    "financialValue": "Improves working capital",
    "monthlyValueStr": "1,00,000–5,00,000",
    "minVal": 100000,
    "maxVal": 500000,
    "pillar": "revenue",
    "stream": "f&b"
  },
  {
    "kpa": "Food Bill",
    "softwareEval": "Payment Allocation",
    "financialValue": "Prevents reconciliation errors",
    "monthlyValueStr": "25,000–75,000",
    "minVal": 25000,
    "maxVal": 75000,
    "pillar": "leakage",
    "stream": "f&b"
  },
  {
    "kpa": "Internal Audit",
    "softwareEval": "Income Audit",
    "financialValue": "Detects revenue leakage",
    "monthlyValueStr": "50,000–2,00,000",
    "minVal": 50000,
    "maxVal": 200000,
    "pillar": "leakage",
    "stream": "finance"
  },
  {
    "kpa": "Internal Audit",
    "softwareEval": "Stock Audit",
    "financialValue": "Reduces pilferage and wastage",
    "monthlyValueStr": "50,000–1,50,000",
    "minVal": 50000,
    "maxVal": 150000,
    "pillar": "leakage",
    "stream": "finance"
  },
  {
    "kpa": "Internal Audit",
    "softwareEval": "Room rate audit",
    "financialValue": "Ensures correct pricing",
    "monthlyValueStr": "1,00,000–3,00,000",
    "minVal": 100000,
    "maxVal": 300000,
    "pillar": "leakage",
    "stream": "finance"
  },
  {
    "kpa": "Internal Audit",
    "softwareEval": "KOT Audit",
    "financialValue": "Prevents F&B revenue loss",
    "monthlyValueStr": "30,000–1,00,000",
    "minVal": 30000,
    "maxVal": 100000,
    "pillar": "leakage",
    "stream": "finance"
  },
  {
    "kpa": "Billing",
    "softwareEval": "Raising of Bill/Invoice",
    "financialValue": "Ensures timely revenue recognition",
    "monthlyValueStr": "50,000–2,00,000",
    "minVal": 50000,
    "maxVal": 200000,
    "pillar": "velocity",
    "stream": "finance"
  },
  {
    "kpa": "Accounts",
    "softwareEval": "Bill Submission",
    "financialValue": "Faster payment from corporates",
    "monthlyValueStr": "25,000–1,00,000",
    "minVal": 25000,
    "maxVal": 100000,
    "pillar": "velocity",
    "stream": "finance"
  },
  {
    "kpa": "Accounts",
    "softwareEval": "Bank Reconciliation",
    "financialValue": "Detects missing deposits and fraud",
    "monthlyValueStr": "25,000–1,00,000",
    "minVal": 25000,
    "maxVal": 100000,
    "pillar": "leakage",
    "stream": "finance"
  },
  {
    "kpa": "Accounts",
    "softwareEval": "Cash Disbursements",
    "financialValue": "Prevents duplicate or unauthorized payments",
    "monthlyValueStr": "20,000–75,000",
    "minVal": 20000,
    "maxVal": 75000,
    "pillar": "leakage",
    "stream": "finance"
  },
  {
    "kpa": "H.R.",
    "softwareEval": "Rolling of Offers",
    "financialValue": "Increases occupancy during lean periods",
    "monthlyValueStr": "2,00,000–8,00,000",
    "minVal": 200000,
    "maxVal": 800000,
    "pillar": "revenue",
    "stream": "hr"
  },
  {
    "kpa": "H.R.",
    "softwareEval": "Joining Letter",
    "financialValue": "Faster hiring, legal compliance",
    "monthlyValueStr": "10,000–50,000",
    "minVal": 10000,
    "maxVal": 50000,
    "pillar": "velocity",
    "stream": "hr"
  },
  {
    "kpa": "H.R.",
    "softwareEval": "Attendance",
    "financialValue": "Controls salary leakage and overtime",
    "monthlyValueStr": "50,000–2,00,000",
    "minVal": 50000,
    "maxVal": 200000,
    "pillar": "leakage",
    "stream": "hr"
  },
  {
    "kpa": "MIS Report",
    "softwareEval": "Reservation/Booking Report",
    "financialValue": "Better demand planning",
    "monthlyValueStr": "25,000–1,00,000",
    "minVal": 25000,
    "maxVal": 100000,
    "pillar": "velocity",
    "stream": "rooms"
  },
  {
    "kpa": "MIS Report",
    "softwareEval": "Revenue Report",
    "financialValue": "Improves pricing decisions",
    "monthlyValueStr": "50,000–2,00,000",
    "minVal": 50000,
    "maxVal": 200000,
    "pillar": "velocity",
    "stream": "rooms"
  },
  {
    "kpa": "MIS Report",
    "softwareEval": "Receivable Report",
    "financialValue": "Accelerates collections",
    "monthlyValueStr": "50,000–2,00,000",
    "minVal": 50000,
    "maxVal": 200000,
    "pillar": "velocity",
    "stream": "rooms"
  },
  {
    "kpa": "MIS Report",
    "softwareEval": "Occupancy/ARR etc.",
    "financialValue": "Optimizes revenue management",
    "monthlyValueStr": "2,00,000–10,00,000",
    "minVal": 200000,
    "maxVal": 1000000,
    "pillar": "revenue",
    "stream": "rooms"
  },
  {
    "kpa": "MIS Report",
    "softwareEval": "Dash Board",
    "financialValue": "Faster management decisions across departments",
    "monthlyValueStr": "1,00,000–5,00,000",
    "minVal": 100000,
    "maxVal": 500000,
    "pillar": "velocity",
    "stream": "rooms"
  },
  {
    "kpa": "Outer Exposure",
    "softwareEval": "Customer onboarding and business in ₹",
    "financialValue": "Faster hotel onboarding, reduced implementation time, quicker revenue realization, lower migration cost, increased customer acquisition capacity",
    "monthlyValueStr": "100000-250000",
    "minVal": 100000,
    "maxVal": 250000,
    "pillar": "velocity",
    "stream": "rooms",
    "fileLocation": "https://ap.wps.com/cms/docs/d/cbCaen7SFLw7KqpO"
  },
  {
    "kpa": "Software Evaluation",
    "softwareEval": "Clover CPC replacing pms and channel manager benefits in ₹",
    "financialValue": "Eliminates multiple software subscriptions, increases direct bookings, prevents revenue leakage, improves occupancy, automates operations, reduces manpower requirements",
    "monthlyValueStr": "2,50,000–5,00,000",
    "minVal": 250000,
    "maxVal": 500000,
    "pillar": "revenue",
    "stream": "rooms"
  }
];

// App State
const state = {
  theme: 'light',
  currentTab: 'overview',
  searchQuery: '',
  filterKPA: 'all',
  
  // ROI Calculator Parameters
  roiRooms: 80,
  roiARR: 4500,
  roiOccupancy: 65,
  roiLicenseCost: 35000, // Monthly licensing cost of Clover CPC in ₹
  selectedKPAs: ["Reservations", "Payment Collection", "Food Order", "Food Bill", "Internal Audit", "Billing", "Accounts", "H.R.", "MIS Report", "Outer Exposure", "Software Evaluation"],
  
  // Real-time Simulation Status
  simulationActive: false,
  simTimer: null,
  simulatedLogs: [],
  simAccumulatedValue: 0
};

// DOM Elements cache
let elements = {};

function initDOMElements() {
  elements = {
    body: document.body,
    navLinks: document.querySelectorAll('.top-nav-link'),
    views: document.querySelectorAll('.dashboard-view'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    
    // Global Header stats
    headerMinVal: document.getElementById('header-min-val'),
    headerMaxVal: document.getElementById('header-max-val'),
    headerTotalProcesses: document.getElementById('header-total-processes'),
    headerShieldVal: document.getElementById('header-shield-val'),
    simToggle: document.getElementById('sim-toggle'),
    
    // Matrix inputs
    searchInput: document.getElementById('matrix-search'),
    filterSelect: document.getElementById('matrix-filter'),
    matrixContainer: document.getElementById('matrix-accordion-container'),
    
    // ROI Calculator inputs
    inputRooms: document.getElementById('roi-rooms'),
    valRooms: document.getElementById('roi-rooms-val'),
    inputARR: document.getElementById('roi-arr'),
    valARR: document.getElementById('roi-arr-val'),
    inputOccupancy: document.getElementById('roi-occupancy'),
    valOccupancy: document.getElementById('roi-occupancy-val'),
    inputLicense: document.getElementById('roi-license'),
    valLicense: document.getElementById('roi-license-val'),
    selectionTiles: document.querySelectorAll('.tile-checkbox'),
    
    // ROI Calculator results
    resultMonthlySavings: document.getElementById('res-monthly-savings'),
    resultYearlySavings: document.getElementById('res-yearly-savings'),
    resultLicenseCost: document.getElementById('res-license-cost'),
    resultNetProfit: document.getElementById('res-net-profit'),
    gaugeVal: document.getElementById('gauge-val'),
    gaugeFill: document.getElementById('gauge-fill'),
    
    // Live Simulation panel
    simLogsContainer: document.getElementById('sim-logs-container'),
    simLogList: document.getElementById('sim-log-list'),
    
    // Mobile Drawer
    menuToggleBtn: document.getElementById('menu-toggle-btn'),
    navMenu: document.querySelector('.top-nav-menu'),
    
    // Status indicators (System status simulation)
    simStatusDot: document.getElementById('sim-status-dot'),
    simStatusDesc: document.getElementById('sim-status-desc'),
    simStatusBadge: document.getElementById('sim-status-badge')
  };
}

// Format Currency in Indian Rupees Format
function formatINR(number) {
  const rounded = Math.round(number);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(rounded);
}

// Formatting large numbers with L/K notation
function formatLargeINR(number) {
  if (number >= 100000) {
    return `₹${(number / 100000).toFixed(2)}L`;
  } else if (number >= 1000) {
    return `₹${(number / 1000).toFixed(0)}K`;
  }
  return `₹${number}`;
}

// Calculate Summary Statistics for Header
function calculateOverallMetrics() {
  let minSum = 0;
  let maxSum = 0;
  let leakageMinSum = 0;
  let leakageMaxSum = 0;
  
  KPI_DATA.forEach(item => {
    minSum += item.minVal;
    maxSum += item.maxVal;
    
    if (item.pillar === 'leakage') {
      leakageMinSum += item.minVal;
      leakageMaxSum += item.maxVal;
    }
  });

  if (state.simulationActive) {
    minSum += state.simAccumulatedValue;
    maxSum += state.simAccumulatedValue;
    leakageMinSum += state.simAccumulatedValue * 0.4; // 40% of simulation value goes to leakage prevention
    leakageMaxSum += state.simAccumulatedValue * 0.4;
  }
  
  elements.headerMinVal.textContent = formatLargeINR(minSum);
  elements.headerMaxVal.textContent = formatLargeINR(maxSum);
  elements.headerTotalProcesses.textContent = KPI_DATA.length;
  elements.headerShieldVal.textContent = formatLargeINR(leakageMinSum) + ' - ' + formatLargeINR(leakageMaxSum);
  
  // Calculate value pillars and update Overview tab
  updateValuePillarsWidget(minSum, maxSum);
}

// Update the Pillars progress bar indicators in Overview tab
function updateValuePillarsWidget(totalMin, totalMax) {
  let revSum = 0;
  let leakSum = 0;
  let velSum = 0;
  
  KPI_DATA.forEach(item => {
    const avgVal = (item.minVal + item.maxVal) / 2;
    if (item.pillar === 'revenue') {
      revSum += avgVal;
    } else if (item.pillar === 'leakage') {
      leakSum += avgVal;
    } else if (item.pillar === 'velocity') {
      velSum += avgVal;
    }
  });
  
  const totalAvg = revSum + leakSum + velSum;
  
  const revPct = totalAvg > 0 ? (revSum / totalAvg) * 100 : 0;
  const leakPct = totalAvg > 0 ? (leakSum / totalAvg) * 100 : 0;
  const velPct = totalAvg > 0 ? (velSum / totalAvg) * 100 : 0;
  
  const p1Val = document.getElementById('pillar-revenue-val');
  const p1Bar = document.getElementById('pillar-revenue-bar');
  const p2Val = document.getElementById('pillar-leakage-val');
  const p2Bar = document.getElementById('pillar-leakage-bar');
  const p3Val = document.getElementById('pillar-velocity-val');
  const p3Bar = document.getElementById('pillar-velocity-bar');
  
  if (p1Val && p1Bar) {
    p1Val.textContent = formatLargeINR(revSum) + ` (${revPct.toFixed(0)}%)`;
    p1Bar.style.width = revPct + '%';
  }
  if (p2Val && p2Bar) {
    p2Val.textContent = formatLargeINR(leakSum) + ` (${leakPct.toFixed(0)}%)`;
    p2Bar.style.width = leakPct + '%';
  }
  if (p3Val && p3Bar) {
    p3Val.textContent = formatLargeINR(velSum) + ` (${velPct.toFixed(0)}%)`;
    p3Bar.style.width = velPct + '%';
  }
}

// --- Render Operations Matrix Tab ---
function renderOperationsMatrix() {
  if (!elements.matrixContainer) return;
  
  // Group KPI DATA by KPA
  const groupedData = {};
  
  KPI_DATA.forEach(item => {
    const matchesSearch = 
      item.kpa.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      item.softwareEval.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      item.financialValue.toLowerCase().includes(state.searchQuery.toLowerCase());
      
    const matchesKPA = state.filterKPA === 'all' || item.kpa === state.filterKPA;
    
    if (matchesSearch && matchesKPA) {
      if (!groupedData[item.kpa]) {
        groupedData[item.kpa] = [];
      }
      groupedData[item.kpa].push(item);
    }
  });

  elements.matrixContainer.innerHTML = '';
  
  const kpas = Object.keys(groupedData);
  if (kpas.length === 0) {
    elements.matrixContainer.innerHTML = `
      <div style="padding: 40px; text-align: center; color: var(--text-muted);">
        No operational records found matching your search.
      </div>
    `;
    return;
  }
  
  kpas.forEach((kpaName, index) => {
    const items = groupedData[kpaName];
    
    // Calculate total values for this KPA
    let minKpaVal = 0;
    let maxKpaVal = 0;
    items.forEach(it => {
      minKpaVal += it.minVal;
      maxKpaVal += it.maxVal;
    });
    
    // Construct accordion row
    const accordionId = `kpa-acc-${index}`;
    const card = document.createElement('div');
    card.className = 'accordion-item';
    card.id = `card-${kpaName.replace(/\s+/g, '-').replace(/[./]/g, '')}`;
    
    let tableRowsHtml = '';
    items.forEach(it => {
      let docBtnHtml = '-';
      if (it.fileLocation) {
        docBtnHtml = `<a href="${it.fileLocation}" target="_blank" class="doc-link">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:12px; height:12px; display:inline; margin-right:4px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          View Doc
        </a>`;
      }
      
      const pillarBadgeColor = it.pillar === 'revenue' ? 'var(--accent-gold)' : it.pillar === 'leakage' ? 'var(--accent-emerald)' : '#438da8';
      
      tableRowsHtml += `
        <tr id="row-${it.softwareEval.replace(/\s+/g, '-').replace(/[./]/g, '')}">
          <td class="process-name">${it.softwareEval}</td>
          <td>${it.financialValue}</td>
          <td>
            <span style="font-size:0.75rem; font-weight:700; color:${pillarBadgeColor}; text-transform:uppercase; border:1px solid currentColor; padding:2px 6px; border-radius:4px;">
              ${it.pillar}
            </span>
          </td>
          <td class="val-badge" style="font-weight:700;">${it.monthlyValueStr}</td>
          <td>${docBtnHtml}</td>
        </tr>
      `;
    });
    
    card.innerHTML = `
      <div class="accordion-trigger" data-target="${accordionId}">
        <div class="trigger-info">
          <div class="trigger-title-group">
            <span class="trigger-title">${kpaName}</span>
            <span style="font-size:0.8rem; color:var(--text-muted);">Monitoring ${items.length} operational indicators</span>
          </div>
        </div>
        <div class="trigger-meta">
          <span class="trigger-badge">${kpaName}</span>
          <div class="trigger-val">
            <div style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase;">Financial Value</div>
            <div class="trigger-val-num">${formatLargeINR(minKpaVal)} - ${formatLargeINR(maxKpaVal)}</div>
          </div>
          <svg class="trigger-arrow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      <div class="accordion-drawer" id="${accordionId}">
        <div style="padding: 16px 24px 24px; overflow-x: auto;">
          <table class="matrix-table">
            <thead>
              <tr>
                <th style="width: 25%;">Process Indicators</th>
                <th style="width: 35%;">Financial Value Created</th>
                <th style="width: 15%;">Value Pillar</th>
                <th style="width: 15%;">Est. Monthly Savings (₹)</th>
                <th style="width: 10%;">Attachments</th>
              </tr>
            </thead>
            <tbody>
              ${tableRowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `;
    
    elements.matrixContainer.appendChild(card);
    
    // Add Click handler for accordion
    const header = card.querySelector('.accordion-trigger');
    header.addEventListener('click', () => {
      const targetId = header.getAttribute('data-target');
      const body = document.getElementById(targetId);
      const isExpanded = card.classList.contains('expanded');
      
      if (isExpanded) {
        card.classList.remove('expanded');
        body.style.maxHeight = '0px';
      } else {
        card.classList.add('expanded');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

// Populate KPA Filters
function populateKpaFilters() {
  if (!elements.filterSelect) return;
  const uniqueKPAs = [...new Set(KPI_DATA.map(item => item.kpa))];
  
  elements.filterSelect.innerHTML = '<option value="all">All Operational Areas</option>';
  uniqueKPAs.forEach(kpa => {
    const opt = document.createElement('option');
    opt.value = kpa;
    opt.textContent = kpa;
    elements.filterSelect.appendChild(opt);
  });
}

// Setup ROI tiles checklist listeners
function setupRoiTiles() {
  elements.selectionTiles.forEach(tile => {
    const checkbox = tile.querySelector('input[type="checkbox"]');
    const area = tile.getAttribute('data-area');
    
    if (state.selectedKPAs.includes(area)) {
      checkbox.checked = true;
      tile.classList.add('checked');
    } else {
      checkbox.checked = false;
      tile.classList.remove('checked');
    }
    
    tile.addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT') return;
      checkbox.checked = !checkbox.checked;
      toggleKpaSelection(area, checkbox.checked, tile);
    });
    
    checkbox.addEventListener('change', () => {
      toggleKpaSelection(area, checkbox.checked, tile);
    });
  });
}

function toggleKpaSelection(area, isChecked, tileElement) {
  if (isChecked) {
    tileElement.classList.add('checked');
    if (!state.selectedKPAs.includes(area)) {
      state.selectedKPAs.push(area);
    }
  } else {
    tileElement.classList.remove('checked');
    state.selectedKPAs = state.selectedKPAs.filter(item => item !== area);
  }
  recalculateROI();
}

function recalculateROI() {
  const rooms = state.roiRooms;
  const arr = state.roiARR;
  const occupancy = state.roiOccupancy / 100;
  const licenseCost = state.roiLicenseCost;
  
  // Reference scales: 100 rooms, 4500 ARR, 65% occupancy
  const scaleMultiplier = (rooms / 100) * (occupancy / 0.65) * (arr / 4500);
  
  let totalMinMonthly = 0;
  let totalMaxMonthly = 0;
  
  KPI_DATA.forEach(item => {
    if (state.selectedKPAs.includes(item.kpa)) {
      totalMinMonthly += item.minVal;
      totalMaxMonthly += item.maxVal;
    }
  });
  
  const avgBaseMonthlySavings = (totalMinMonthly + totalMaxMonthly) / 2;
  const scaledMonthlySavings = avgBaseMonthlySavings * scaleMultiplier;
  
  const yearlySavings = scaledMonthlySavings * 12;
  const yearlyLicenseCost = licenseCost * 12;
  const netYearlyProfit = yearlySavings - yearlyLicenseCost;
  
  let roiPercentage = 0;
  if (yearlyLicenseCost > 0) {
    roiPercentage = (netYearlyProfit / yearlyLicenseCost) * 100;
  }
  
  // Update DOM values
  elements.resultMonthlySavings.textContent = formatINR(scaledMonthlySavings);
  elements.resultYearlySavings.textContent = formatINR(yearlySavings);
  elements.resultLicenseCost.textContent = formatINR(yearlyLicenseCost);
  
  elements.resultNetProfit.textContent = formatINR(netYearlyProfit);
  if (netYearlyProfit >= 0) {
    elements.resultNetProfit.className = "box-val highlight";
    elements.resultNetProfit.style.color = "var(--accent-emerald)";
  } else {
    elements.resultNetProfit.className = "box-val highlight";
    elements.resultNetProfit.style.color = "var(--accent-rose)";
  }
  
  updateGauge(roiPercentage);
  
  // Update Overview Donut Chart when recalculations occur
  if (state.currentTab === 'overview') {
    renderCharts();
  }
}

function updateGauge(roiPercent) {
  let clampedPercent = Math.max(-100, Math.min(1000, roiPercent));
  elements.gaugeVal.textContent = clampedPercent.toFixed(0) + '%';
  
  let percentageOfMax = Math.max(0, Math.min(100, (clampedPercent / 1000) * 100));
  let rotationDeg = -135 + (percentageOfMax * 1.8);
  elements.gaugeFill.style.transform = `rotate(${rotationDeg}deg)`;
}

// Setup Sliders
function initRoiSliders() {
  elements.inputRooms.addEventListener('input', (e) => {
    state.roiRooms = parseInt(e.target.value, 10);
    elements.valRooms.textContent = state.roiRooms;
    recalculateROI();
  });
  
  elements.inputARR.addEventListener('input', (e) => {
    state.roiARR = parseInt(e.target.value, 10);
    elements.valARR.textContent = '₹' + state.roiARR.toLocaleString('en-IN');
    recalculateROI();
  });
  
  elements.inputOccupancy.addEventListener('input', (e) => {
    state.roiOccupancy = parseInt(e.target.value, 10);
    elements.valOccupancy.textContent = state.roiOccupancy + '%';
    recalculateROI();
  });
  
  elements.inputLicense.addEventListener('input', (e) => {
    state.roiLicenseCost = parseInt(e.target.value, 10);
    elements.valLicense.textContent = formatINR(state.roiLicenseCost);
    recalculateROI();
  });
  
  // Set initial labels
  elements.valRooms.textContent = state.roiRooms;
  elements.valARR.textContent = '₹' + state.roiARR.toLocaleString('en-IN');
  elements.valOccupancy.textContent = state.roiOccupancy + '%';
  elements.valLicense.textContent = formatINR(state.roiLicenseCost);
}

// --- Chart.js Visualizations ---
let distributionChart = null;
let streamDonutChart = null;

function renderCharts() {
  // Extract KPA stats
  const kpaSummaries = {};
  KPI_DATA.forEach(item => {
    if (!kpaSummaries[item.kpa]) {
      kpaSummaries[item.kpa] = { min: 0, max: 0 };
    }
    kpaSummaries[item.kpa].min += item.minVal;
    kpaSummaries[item.kpa].max += item.maxVal;
  });
  
  const labels = Object.keys(kpaSummaries);
  const minData = labels.map(l => kpaSummaries[l].min);
  const maxData = labels.map(l => kpaSummaries[l].max);
  
  // Extract Business Stream stats
  const streamSums = { rooms: 0, "f&b": 0, finance: 0, hr: 0 };
  KPI_DATA.forEach(item => {
    if (state.selectedKPAs.includes(item.kpa)) {
      const avgVal = (item.minVal + item.maxVal) / 2;
      streamSums[item.stream] += avgVal;
    }
  });
  
  const streamLabels = ['Rooms Operations', 'F&B Operations', 'Finance & Audit', 'HR & Admin'];
  const streamData = [streamSums.rooms, streamSums["f&b"], streamSums.finance, streamSums.hr];
  
  const isDark = state.theme === 'dark';
  const textColor = isDark ? '#f3f5f0' : '#0f342b';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 52, 43, 0.08)';
  
  // Chart 1: Value Distribution Bar Chart
  const distCtx = document.getElementById('valueDistributionChart').getContext('2d');
  if (distributionChart) distributionChart.destroy();
  
  distributionChart = new Chart(distCtx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Min Monthly Value (₹)',
          data: minData,
          backgroundColor: isDark ? 'rgba(197, 146, 46, 0.4)' : 'rgba(197, 146, 46, 0.65)',
          borderColor: 'rgb(197, 146, 46)',
          borderWidth: 1,
          borderRadius: 4
        },
        {
          label: 'Max Monthly Value (₹)',
          data: maxData,
          backgroundColor: isDark ? 'rgba(30, 107, 82, 0.4)' : 'rgba(30, 107, 82, 0.65)',
          borderColor: 'rgb(30, 107, 82)',
          borderWidth: 1,
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: textColor, font: { family: 'Plus Jakarta Sans', weight: 'bold' } }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.dataset.label + ': ' + formatINR(context.raw);
            }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: textColor, font: { family: 'Plus Jakarta Sans' } },
          grid: { color: gridColor }
        },
        y: {
          ticks: {
            color: textColor,
            font: { family: 'Plus Jakarta Sans' },
            callback: function(value) { return formatLargeINR(value); }
          },
          grid: { color: gridColor }
        }
      }
    }
  });
  
  // Chart 2: Donut Chart for Business Stream Share
  const donutCtx = document.getElementById('streamDonutChart').getContext('2d');
  if (streamDonutChart) streamDonutChart.destroy();
  
  streamDonutChart = new Chart(donutCtx, {
    type: 'doughnut',
    data: {
      labels: streamLabels,
      datasets: [{
        data: streamData,
        backgroundColor: [
          '#c5922e', // Gold
          '#1e6b52', // Emerald Green
          '#438da8', // Steel Blue
          '#a83232'  // Rose Red
        ],
        borderColor: isDark ? '#121e1a' : '#ffffff',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: textColor,
            font: { family: 'Plus Jakarta Sans', size: 10, weight: 'bold' },
            boxWidth: 12
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const totalVal = streamData.reduce((a, b) => a + b, 0);
              const percent = totalVal > 0 ? ((context.raw / totalVal) * 100).toFixed(0) : 0;
              return context.label + ': ' + formatINR(context.raw) + ' (' + percent + '%)';
            }
          }
        }
      },
      cutout: '65%'
    }
  });
}

// --- Live Activity Simulator ---
function startLiveSimulation() {
  if (state.simTimer) clearInterval(state.simTimer);
  
  elements.simLogsContainer.style.display = 'flex';
  
  // Set status indicator row to active
  if (elements.simStatusDot) elements.simStatusDot.className = 'status-dot active';
  if (elements.simStatusDesc) elements.simStatusDesc.textContent = 'Active - Mocking real-time booking conversion and leakage audits';
  if (elements.simStatusBadge) elements.simStatusBadge.className = 'status-right-badge success';
  if (elements.simStatusBadge) elements.simStatusBadge.textContent = 'Simulating';
  
  state.simTimer = setInterval(() => {
    const randomIndex = Math.floor(Math.random() * (KPI_DATA.length - 1)); // Avoid evaluation totals
    const record = KPI_DATA[randomIndex];
    
    // Simulate transaction value (between minVal and maxVal)
    const simulatedVal = Math.floor(Math.random() * (record.maxVal - record.minVal + 1)) + record.minVal;
    
    // Add to accumulated values
    state.simAccumulatedValue += simulatedVal * 0.04;
    calculateOverallMetrics();
    
    // Flash corresponding DOM row if currently in Matrix tab
    const rowId = `row-${record.softwareEval.replace(/\s+/g, '-').replace(/[./]/g, '')}`;
    const rowElement = document.getElementById(rowId);
    if (rowElement) {
      rowElement.classList.add('flash-update');
      setTimeout(() => rowElement.classList.remove('flash-update'), 1200);
    }
    
    // Log simulation log entry
    const timeStr = new Date().toLocaleTimeString();
    const logText = `${record.softwareEval} (${record.kpa})`;
    
    const logItem = {
      time: timeStr,
      text: logText,
      value: simulatedVal
    };
    
    state.simulatedLogs.unshift(logItem);
    if (state.simulatedLogs.length > 5) state.simulatedLogs.pop();
    
    renderSimLogs();
  }, 4000);
}

function stopLiveSimulation() {
  if (state.simTimer) {
    clearInterval(state.simTimer);
    state.simTimer = null;
  }
  elements.simLogsContainer.style.display = 'none';
  state.simulatedLogs = [];
  state.simAccumulatedValue = 0;
  calculateOverallMetrics();
  
  // Reset status row
  if (elements.simStatusDot) elements.simStatusDot.className = 'status-dot warn';
  if (elements.simStatusDesc) elements.simStatusDesc.textContent = 'Idle - Click Live Activity Simulator switch on top right to start';
  if (elements.simStatusBadge) elements.simStatusBadge.className = 'status-right-badge';
  if (elements.simStatusBadge) elements.simStatusBadge.textContent = 'Offline';
}

function renderSimLogs() {
  elements.simLogList.innerHTML = '';
  state.simulatedLogs.forEach(log => {
    const li = document.createElement('div');
    li.className = 'sim-item';
    li.innerHTML = `
      <div class="sim-item-meta">
        <span style="font-size:0.7rem; color:var(--text-muted);">${log.time}</span>
        <div class="sim-item-dot" style="background-color: var(--accent-gold);"></div>
        <span class="sim-item-text" style="color:var(--text-primary);">${log.text}</span>
      </div>
      <span class="sim-item-val" style="color:var(--accent-emerald); font-weight:700;">+${formatLargeINR(log.value)}</span>
    `;
    elements.simLogList.appendChild(li);
  });
}

// --- Navigation Tabs switching ---
function setupNavigation() {
  elements.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      elements.navLinks.forEach(l => l.parentElement.classList.remove('active'));
      link.parentElement.classList.add('active');
      
      const targetTab = link.getAttribute('data-tab');
      state.currentTab = targetTab;
      
      elements.views.forEach(view => {
        if (view.id === `${targetTab}-tab-view`) {
          view.classList.add('active');
        } else {
          view.classList.remove('active');
        }
      });
      
      if (targetTab === 'overview') {
        renderCharts();
      } else if (targetTab === 'matrix') {
        renderOperationsMatrix();
      }
      
      // Close mobile dropdown menu if active
      if (elements.navMenu.classList.contains('active')) {
        elements.navMenu.classList.remove('active');
      }
    });
  });
  
  // Mobile Hamburger toggler
  elements.menuToggleBtn.addEventListener('click', () => {
    elements.navMenu.classList.toggle('active');
  });
}

// --- Search and Matrix filters ---
function setupMatrixFilters() {
  if (!elements.searchInput) return;
  
  elements.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderOperationsMatrix();
    if (state.searchQuery) {
      document.querySelectorAll('.accordion-item').forEach(card => {
        card.classList.add('expanded');
        const body = card.querySelector('.accordion-drawer');
        if (body) body.style.maxHeight = body.scrollHeight + 'px';
      });
    }
  });
  
  elements.filterSelect.addEventListener('change', (e) => {
    state.filterKPA = e.target.value;
    renderOperationsMatrix();
  });
}

// --- Theme Toggler ---
function setupThemeToggle() {
  elements.themeToggleBtn.addEventListener('click', () => {
    const isLight = state.theme === 'light';
    if (isLight) {
      state.theme = 'dark';
      elements.body.setAttribute('data-theme', 'dark');
      elements.themeToggleBtn.innerHTML = `
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:14px; height:14px; display:inline; margin-right:4px;">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Light Mode
      `;
    } else {
      state.theme = 'light';
      elements.body.removeAttribute('data-theme');
      elements.themeToggleBtn.innerHTML = `
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:14px; height:14px; display:inline; margin-right:4px;">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
        Dark Mode
      `;
    }
    renderCharts();
  });
}

// --- Live Simulator Switch ---
function setupLiveSimulatorSwitch() {
  elements.simToggle.addEventListener('change', (e) => {
    state.simulationActive = e.target.checked;
    if (state.simulationActive) {
      startLiveSimulation();
    } else {
      stopLiveSimulation();
    }
  });
}

// --- Initialize Application ---
window.addEventListener('DOMContentLoaded', () => {
  initDOMElements();
  setupNavigation();
  setupThemeToggle();
  populateKpaFilters();
  renderOperationsMatrix();
  
  // ROI Calculator setup
  setupRoiTiles();
  initRoiSliders();
  recalculateROI();
  
  // Matrix Filters
  setupMatrixFilters();
  
  // Charts Load
  renderCharts();
  
  // Overall Metrics Load
  calculateOverallMetrics();
  
  // Live Simulator setup
  setupLiveSimulatorSwitch();

  // Quick Action Buttons
  const btnRoi = document.getElementById('btn-quick-roi');
  const btnMatrix = document.getElementById('btn-quick-matrix');
  if (btnRoi) {
    btnRoi.addEventListener('click', () => {
      const link = document.querySelector('.top-nav-link[data-tab="roi"]');
      if (link) link.click();
    });
  }
  if (btnMatrix) {
    btnMatrix.addEventListener('click', () => {
      const link = document.querySelector('.top-nav-link[data-tab="matrix"]');
      if (link) link.click();
    });
  }

  // Export PDF Button Click
  const btnExportPdf = document.getElementById('btn-export-pdf');
  if (btnExportPdf) {
    btnExportPdf.addEventListener('click', () => {
      window.print();
    });
  }
});

// print event listeners for expanding accordions
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('.accordion-item').forEach(card => {
    card.classList.add('expanded');
    const body = card.querySelector('.accordion-drawer');
    if (body) body.style.maxHeight = 'none';
  });
});

window.addEventListener('afterprint', () => {
  renderOperationsMatrix();
});

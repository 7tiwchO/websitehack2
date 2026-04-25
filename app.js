// Carthago IQ - Main Application
(function() {
  'use strict';
  let currentPage = 'dashboard';
  let selectedInstitution = INSTITUTIONS[2]; // ISET Nabeul

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSidebar();
    renderPage('dashboard');
    lucide.createIcons();
  });

  function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', e => {
        e.preventDefault();
        const page = item.dataset.page;
        if (page) navigateTo(page);
      });
    });
  }

  function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggle = document.getElementById('sidebarToggle');
    const overlay = document.getElementById('sidebarOverlay');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    toggle.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
    mobileBtn.addEventListener('click', () => { sidebar.classList.add('mobile-open'); overlay.classList.add('active'); });
    overlay.addEventListener('click', () => { sidebar.classList.remove('mobile-open'); overlay.classList.remove('active'); });
  }

  function navigateTo(page, data) {
    if (data) selectedInstitution = data;
    currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navEl = document.querySelector('[data-page="'+page+'"]');
    if (navEl) navEl.classList.add('active');
    const names = { dashboard:'HQ Dashboard', institution:'Institution', forecasts:'Forecasts', alerts:'Alerts & Anomalies', reports:'Reports', assistant:'AI Assistant' };
    document.getElementById('breadcrumbCurrent').textContent = names[page] || page;
    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('sidebarOverlay').classList.remove('active');
    renderPage(page);
  }

  function renderPage(page) {
    const container = document.getElementById('pageContainer');
    const renderers = { dashboard: renderDashboard, institution: renderInstitution, forecasts: renderForecasts, alerts: renderAlerts, reports: renderReports, assistant: renderAssistant };
    container.innerHTML = '';
    const div = document.createElement('div');
    div.className = 'page active';
    div.innerHTML = (renderers[page] || renderers.dashboard)();
    container.appendChild(div);
    lucide.createIcons();
    setTimeout(() => initPageInteractions(page), 50);
  }

  function getScoreClass(score) { return score >= 75 ? 'good' : score >= 60 ? 'warning' : 'danger'; }
  
  function getTrendIcon(val, prev, inverse) {
    const up = inverse ? val < prev : val > prev;
    const down = inverse ? val > prev : val < prev;
    if (up) return '<span class="kpi-trend up"><i data-lucide="trending-up" style="width:16px;height:16px"></i> +'+ Math.abs(val-prev) +'</span>';
    if (down) return '<span class="kpi-trend down"><i data-lucide="trending-down" style="width:16px;height:16px"></i> '+ (val-prev) +'</span>';
    return '<span class="kpi-trend" style="color:var(--text-muted)">→ 0</span>';
  }

  // ===== DASHBOARD PAGE =====
  function renderDashboard() {
    const kpis = Object.values(SYSTEM_KPIS);
    
    let kpisHtml = '';
    kpis.forEach(k => {
      kpisHtml += '<div class="kpi-card ' + k.color + '">' +
        '<div class="kpi-label">' + k.label + '</div>' +
        '<div class="kpi-value ' + k.color + '" data-count="' + k.value + '">' + k.value + k.unit + '</div>' +
        getTrendIcon(k.value, k.prev, k.inverse) +
        '</div>';
    });

    let tableHtml = '';
    let sortedInst = [...INSTITUTIONS].sort((a,b) => b.score - a.score);
    sortedInst.forEach(inst => {
      let trendChar = inst.trend === 'up' ? '↑' : inst.trend === 'down' ? '↓' : '→';
      let trendColor = inst.trend === 'up' ? 'var(--accent-emerald)' : inst.trend === 'down' ? 'var(--accent-rose)' : 'var(--text-muted)';
      tableHtml += '<tr data-inst-id="' + inst.id + '" class="inst-row">' +
        '<td><div class="inst-name">' + inst.name + '</div><div class="inst-region">' + inst.region + '</div></td>' +
        '<td><span class="score-badge ' + getScoreClass(inst.score) + '">' + inst.score + '</span></td>' +
        '<td>' + inst.success + '%</td>' +
        '<td style="color:' + (inst.dropout > 15 ? 'var(--accent-rose)' : 'var(--text-primary)') + '">' + inst.dropout + '%</td>' +
        '<td>' + inst.employability + '%</td>' +
        '<td><span style="color:' + trendColor + '">' + trendChar + '</span></td>' +
        '</tr>';
    });

    let alertsHtml = '';
    let activeAlerts = ALERTS.filter(a => a.status === 'open');
    activeAlerts.slice(0,4).forEach(a => {
      alertsHtml += '<div class="alert-card ' + a.severity + '">' +
        '<div class="alert-header"><span class="alert-severity ' + a.severity + '">' + a.severity + '</span><span class="alert-time">' + a.time + '</span></div>' +
        '<div class="alert-title">' + a.title + '</div>' +
        '<div class="alert-meta"><span class="alert-tag">' + a.institution + '</span><span class="alert-tag">' + a.kpi + ': ' + a.value + '</span></div>' +
        '</div>';
    });

    return '<div class="page-header">' +
      '<h1 class="page-title">HQ Dashboard</h1>' +
      '<p class="page-subtitle">University of Carthage — System-wide intelligence overview</p>' +
      '</div>' +
      '<div class="kpi-grid">' + kpisHtml + '</div>' +
      '<div class="grid-3">' +
      '<div class="card">' +
      '<div class="card-header"><span class="card-title"><i data-lucide="building-2"></i> Institution Rankings</span></div>' +
      '<div class="card-body" style="padding:0">' +
      '<table class="data-table">' +
      '<thead><tr><th>Institution</th><th>Score</th><th>Success</th><th>Dropout</th><th>Employ.</th><th>Trend</th></tr></thead>' +
      '<tbody>' + tableHtml + '</tbody>' +
      '</table></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:20px">' +
      '<div class="card" style="flex:1">' +
      '<div class="card-header"><span class="card-title"><i data-lucide="bell-ring"></i> AI Alerts</span><span class="badge badge-danger">' + activeAlerts.length + ' active</span></div>' +
      '<div class="card-body"><div class="alert-feed">' + alertsHtml + '</div></div>' +
      '</div></div></div>' +
      '<div class="grid-2">' +
      '<div class="card">' +
      '<div class="card-header"><span class="card-title"><i data-lucide="trending-up"></i> System Trends</span></div>' +
      '<div class="card-body"><div class="chart-container"><canvas id="trendChart"></canvas></div></div>' +
      '</div>' +
      '<div class="card">' +
      '<div class="card-header"><span class="card-title"><i data-lucide="radar"></i> Top vs Bottom Comparison</span></div>' +
      '<div class="card-body"><div class="chart-container"><canvas id="radarChart"></canvas></div></div>' +
      '</div></div>';
  }

  // ===== INSTITUTION PAGE =====
  function renderInstitution() {
    const inst = selectedInstitution;
    const domains = Object.entries(INSTITUTION_DOMAINS);
    return '<div class="page-header" style="display:flex;align-items:center;gap:20px;margin-bottom:24px"><div>' +
      '<h1 class="page-title">' + inst.fullName + '</h1>' +
      '<p class="page-subtitle">' + inst.region + ' — ' + inst.students.toLocaleString() + ' students — Composite Score: <span class="score-badge ' + getScoreClass(inst.score) + '" style="font-size:0.9rem">' + inst.score + '/100</span></p>' +
      '</div></div>' +
      '<div class="tabs" id="domainTabs">' +
      domains.map(function(entry, i) { return '<button class="tab ' + (i===0?'active':'') + '" data-domain="' + entry[0] + '">' + entry[1].label + '</button>'; }).join('') +
      '</div>' +
      '<div id="domainContent">' + renderDomainContent(domains[0][0], domains[0][1]) + '</div>';
  }

  function renderDomainContent(key, domain) {
    var kpiCards = domain.kpis.map(function(k) {
      var pct = k.unit === '%' ? k.value : (k.value / k.target * 100);
      var cls = pct >= 70 ? 'emerald' : pct >= 50 ? 'amber' : 'rose';
      var diff = k.value - k.prev;
      var sign = diff >= 0 ? '+' : '';
      var trendDir = diff >= 0 ? 'up' : 'down';
      var trendIcon = diff >= 0 ? 'trending-up' : 'trending-down';
      return '<div class="kpi-card ' + cls + '">' +
        '<div class="kpi-label">' + k.name + '</div>' +
        '<div class="kpi-value ' + cls + '">' + k.value + k.unit + '</div>' +
        '<div class="kpi-trend ' + trendDir + '"><i data-lucide="' + trendIcon + '" style="width:16px;height:16px"></i> ' + sign + diff + k.unit + ' vs last semester</div>' +
        '<div style="margin-top:10px"><div style="display:flex;justify-content:space-between;font-size:0.7rem;color:var(--text-muted);margin-bottom:4px"><span>Progress</span><span>Target: ' + k.target + k.unit + '</span></div>' +
        '<div class="mini-bar" style="width:100%"><div class="mini-bar-fill" style="width:' + Math.min(pct,100) + '%;background:var(--accent-' + cls + ')"></div></div></div></div>';
    }).join('');

    return '<div class="kpi-grid">' + kpiCards + '</div>' +
      '<div class="grid-2">' +
      '<div class="card"><div class="card-header"><span class="card-title"><i data-lucide="bar-chart-3"></i> Peer Comparison</span></div>' +
      '<div class="card-body"><div class="chart-container"><canvas id="peerChart"></canvas></div></div></div>' +
      '<div class="card"><div class="card-header"><span class="card-title"><i data-lucide="bot"></i> AI Insight</span></div>' +
      '<div class="card-body"><div class="ai-insight">' +
      '<div class="ai-insight-header"><div class="ai-insight-icon"><i data-lucide="sparkles"></i></div><span class="ai-insight-label">AI Analysis</span></div>' +
      '<p class="ai-insight-text">' + getAIInsight(key) + '</p>' +
      '<div class="ai-insight-action" onclick="window._nav(\'assistant\')"><i data-lucide="message-circle" style="width:14px;height:14px"></i> Ask AI for more details</div>' +
      '</div></div></div></div>';
  }

  function getAIInsight(domain) {
    var insights = {
      academic: 'ISET Nabeul shows a 68% module failure rate concentrated in IT Fundamentals (L1) and Database Systems (L2). This pattern mirrors ISET Bizerte in 2022, which saw dropout reach 28% the following semester. Immediate intervention recommended: deploy 4 teaching assistants and implement weekly tutoring sessions for the 3 affected cohorts before week 12.',
      employment: 'Employability at 48% is 14 points below the technology cluster average. Analysis shows only 42% of students complete an internship — compared to 78% at ENSI. The gap is primarily due to insufficient industry partnerships in the Nabeul region. Recommend establishing 5 new partnerships with Cap Bon industrial zone companies.',
      finance: 'Budget utilization at 76% is concerning with only one quarter remaining. Equipment budget is 45% unspent — 320K DT at risk of year-end clawback. Infrastructure maintenance has been deferred for 2 consecutive years, creating a growing facilities debt estimated at 180K DT.',
      research: 'Research output of 28 publications represents a 27% increase year-over-year, but remains 44% below the technology cluster leader (ENIT at 67). The new partnership with University of Sfax shows early promise — 6 joint papers submitted in Q1 alone. Recommend allocating 80K DT to formalize the collaboration.'
    };
    return insights[domain] || insights.academic;
  }

  // ===== FORECASTS PAGE =====
  function renderForecasts() {
    return '<div class="page-header"><h1 class="page-title">AI Forecasts</h1>' +
      '<p class="page-subtitle">Predictive analytics with confidence intervals and intervention simulation</p></div>' +
      '<div class="stats-row">' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--accent-rose)">3</div><div class="stat-label">Institutions at Risk</div></div>' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--accent-amber)">26%</div><div class="stat-label">Projected Peak Dropout</div></div>' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--accent-emerald)">85%</div><div class="stat-label">Model Confidence</div></div>' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--accent-violet)">3,600</div><div class="stat-label">Students Saveable</div></div>' +
      '</div>' +
      '<div class="grid-2">' +
      '<div class="card"><div class="card-header"><span class="card-title"><i data-lucide="trending-up"></i> Dropout Forecast</span>' +
      '<div class="card-actions">' +
      '<button class="card-action-btn active" data-forecast="isetNabeul">ISET Nabeul</button>' +
      '<button class="card-action-btn" data-forecast="isetBizerte">ISET Bizerte</button>' +
      '<button class="card-action-btn" data-forecast="enit">ENIT</button>' +
      '</div></div>' +
      '<div class="card-body"><div class="chart-container"><canvas id="forecastChart"></canvas></div></div></div>' +
      '<div class="card"><div class="card-header"><span class="card-title"><i data-lucide="sliders-horizontal"></i> Intervention Simulator</span></div>' +
      '<div class="card-body">' +
      '<div class="slider-group"><div class="slider-label"><span>Tutoring Investment</span><span id="tutorVal">250K DT</span></div>' +
      '<input type="range" id="tutorSlider" min="0" max="500" value="250" step="50"></div>' +
      '<div class="slider-group"><div class="slider-label"><span>Additional Teaching Staff</span><span id="staffVal">4</span></div>' +
      '<input type="range" id="staffSlider" min="0" max="10" value="4" step="1"></div>' +
      '<div class="slider-group"><div class="slider-label"><span>Student Support Programs</span><span id="supportVal">3</span></div>' +
      '<input type="range" id="supportSlider" min="0" max="8" value="3" step="1"></div>' +
      '<div class="ai-insight" style="margin-top:20px"><div class="ai-insight-header"><div class="ai-insight-icon"><i data-lucide="sparkles"></i></div>' +
      '<span class="ai-insight-label">Projected Impact</span></div>' +
      '<p class="ai-insight-text" id="impactText">With current intervention levels, the AI projects a <strong>6-point reduction</strong> in dropout rate at ISET Nabeul (from 22% to 16%). ' +
      'Estimated cost: 370K DT. Cost per student retained: 1,542 DT. ROI: 3.2x based on recovered tuition value.</p></div>' +
      '</div></div></div>' +
      '<div class="card"><div class="card-header"><span class="card-title"><i data-lucide="list-ordered"></i> Key Risk Drivers</span></div>' +
      '<div class="card-body"><div class="alert-feed">' +
      '<div class="alert-card warning" style="border-left-color:var(--accent-rose)"><div class="alert-title" style="color:var(--accent-rose)">68% Module Failure Rate</div><div class="alert-desc">IT Fundamentals and Database Systems — primary dropout predictor with 0.72 correlation coefficient</div></div>' +
      '<div class="alert-card warning" style="border-left-color:var(--accent-amber)"><div class="alert-title" style="color:var(--accent-amber)">Attendance Below 60%</div><div class="alert-desc">342 students averaging under 60% attendance — 3.4x more likely to drop out within 2 semesters</div></div>' +
      '<div class="alert-card warning" style="border-left-color:var(--accent-blue)"><div class="alert-title" style="color:var(--accent-blue)">Scholarship Interruption</div><div class="alert-desc">87 students lost scholarship eligibility this semester — historically 40% of these students withdraw</div></div>' +
      '</div></div></div>';
  }

  // ===== ALERTS PAGE =====
  function renderAlerts() {
    var openCount = ALERTS.filter(function(a) { return a.status === 'open'; }).length;
    var critCount = ALERTS.filter(function(a) { return a.severity === 'danger'; }).length;
    var resolvedCount = ALERTS.filter(function(a) { return a.status === 'resolved'; }).length;

    var alertCards = ALERTS.map(function(a) {
      return '<div class="alert-card ' + a.severity + '">' +
        '<div class="alert-header"><span class="alert-severity ' + a.severity + '">' + a.severity.toUpperCase() + '</span><span class="alert-time">' + a.time + '</span></div>' +
        '<div class="alert-title">' + a.title + '</div>' +
        '<div class="alert-desc">' + a.desc + '</div>' +
        '<div class="ai-insight" style="margin-top:12px;padding:12px"><div class="ai-insight-header"><div class="ai-insight-icon"><i data-lucide="sparkles"></i></div><span class="ai-insight-label">Recommended Action</span></div>' +
        '<p class="ai-insight-text">' + a.action + '</p></div>' +
        '<div class="alert-meta"><span class="alert-tag">' + a.institution + '</span><span class="alert-tag">' + a.kpi + ': ' + a.value + '</span>' +
        '<span class="alert-tag">' + a.deviation + '</span>' +
        '<span class="badge badge-' + (a.status==='open'?'warning':'success') + '" style="margin-left:auto">' + a.status + '</span></div></div>';
    }).join('');

    return '<div class="page-header"><h1 class="page-title">Alerts & Anomalies</h1>' +
      '<p class="page-subtitle">AI-detected anomalies with explanations and recommended actions</p></div>' +
      '<div class="stats-row">' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--accent-amber)">' + ALERTS.length + '</div><div class="stat-label">Total Alerts</div></div>' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--accent-rose)">' + critCount + '</div><div class="stat-label">Critical</div></div>' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--accent-blue)">' + openCount + '</div><div class="stat-label">Open</div></div>' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--accent-emerald)">' + resolvedCount + '</div><div class="stat-label">Resolved</div></div>' +
      '</div>' +
      '<div class="alert-feed">' + alertCards + '</div>';
  }

  // ===== REPORTS PAGE =====
  function renderReports() {
    var reportItems = REPORTS.map(function(r) {
      var iconClass = r.type === 'pdf' ? 'pdf' : 'pptx';
      var iconName = r.type === 'pdf' ? 'file-text' : 'presentation';
      return '<div class="report-item">' +
        '<div class="report-icon ' + iconClass + '"><i data-lucide="' + iconName + '"></i></div>' +
        '<div class="report-info"><div class="report-title">' + r.title + '</div>' +
        '<div class="report-meta">' + r.institution + ' • ' + r.date + ' • <span class="badge badge-success">' + r.status + '</span></div>' +
        '</div><button class="report-btn"><i data-lucide="download" style="width:14px;height:14px"></i> Download</button></div>';
    }).join('');

    return '<div class="page-header" style="display:flex;justify-content:space-between;align-items:flex-start">' +
      '<div><h1 class="page-title">Reports Center</h1>' +
      '<p class="page-subtitle">AI-generated reports with executive summaries</p></div>' +
      '<button class="generate-btn" id="generateReportBtn"><i data-lucide="sparkles" style="width:18px;height:18px"></i> Generate New Report</button></div>' +
      '<div class="grid-3"><div class="card"><div class="card-header"><span class="card-title"><i data-lucide="files"></i> Available Reports</span></div>' +
      '<div class="card-body"><div class="report-list">' + reportItems + '</div></div></div>' +
      '<div class="card"><div class="card-header"><span class="card-title"><i data-lucide="eye"></i> Preview</span></div>' +
      '<div class="card-body"><div id="reportPreview">' +
      '<div class="ai-insight"><div class="ai-insight-header"><div class="ai-insight-icon"><i data-lucide="sparkles"></i></div>' +
      '<span class="ai-insight-label">AI Executive Summary</span></div>' +
      '<p class="ai-insight-text">' + REPORTS[0].summary + '</p>' +
      '<div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border)">' +
      '<div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:8px">KEY METRICS</div>' +
      '<div class="kpi-grid" style="grid-template-columns:1fr 1fr">' +
      '<div class="kpi-card blue" style="padding:12px"><div class="kpi-label">System Score</div><div class="kpi-value blue" style="font-size:1.4rem">68/100</div></div>' +
      '<div class="kpi-card emerald" style="padding:12px"><div class="kpi-label">Improvement</div><div class="kpi-value emerald" style="font-size:1.4rem">+3pts</div></div>' +
      '</div></div></div></div></div></div></div>';
  }

  // ===== ASSISTANT PAGE =====
  function renderAssistant() {
    var suggestions = [
      'Which institutions are over budget?',
      'Show me dropout trends',
      'Which is the best performing institution?',
      'Explain the employability gap'
    ];

    var chipHtml = suggestions.map(function(s) {
      return '<button class="chip" data-query="' + s + '">' + s + '</button>';
    }).join('');

    var messagesHtml = CHAT_MESSAGES.map(function(m) {
      return '<div class="chat-msg ' + m.role + '">' +
        '<div class="chat-avatar">' + (m.role === 'ai' ? 'IQ' : 'RC') + '</div>' +
        '<div class="chat-bubble">' + m.text + '</div></div>';
    }).join('');

    return '<div class="chat-container">' +
      '<div class="suggested-chips">' + chipHtml + '</div>' +
      '<div class="chat-messages" id="chatMessages">' + messagesHtml + '</div>' +
      '<div class="chat-input-area">' +
      '<input type="text" class="chat-input" id="chatInput" placeholder="Ask anything about any institution or KPI...">' +
      '<button class="chat-send" id="chatSendBtn"><i data-lucide="send" style="width:20px;height:20px"></i></button>' +
      '</div></div>';
  }

  // ===== PAGE INTERACTIONS =====
  function initPageInteractions(page) {
    if (page === 'dashboard') {
      createTrendChart('trendChart');
      createRadarChart('radarChart');
      // Institution row click
      document.querySelectorAll('.inst-row').forEach(function(row) {
        row.addEventListener('click', function() {
          var id = parseInt(this.dataset.instId);
          var inst = INSTITUTIONS.find(function(i) { return i.id === id; });
          if (inst) { selectedInstitution = inst; navigateTo('institution'); }
        });
      });
    }
    if (page === 'institution') {
      var labels = INSTITUTIONS.map(function(i) { return i.name; });
      var scores = INSTITUTIONS.map(function(i) { return i.score; });
      createBarChart('peerChart', labels, scores, null, 'Composite Score');
      // Domain tabs
      document.querySelectorAll('#domainTabs .tab').forEach(function(tab) {
        tab.addEventListener('click', function() {
          document.querySelectorAll('#domainTabs .tab').forEach(function(t) { t.classList.remove('active'); });
          this.classList.add('active');
          var key = this.dataset.domain;
          var domain = INSTITUTION_DOMAINS[key];
          if (domain) {
            document.getElementById('domainContent').innerHTML = renderDomainContent(key, domain);
            lucide.createIcons();
            var labels2 = INSTITUTIONS.map(function(i) { return i.name; });
            var scores2 = INSTITUTIONS.map(function(i) { return i.score; });
            createBarChart('peerChart', labels2, scores2, null, 'Composite Score');
          }
        });
      });
    }
    if (page === 'forecasts') {
      createForecastChart('forecastChart', 'isetNabeul');
      // Forecast buttons
      document.querySelectorAll('[data-forecast]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          document.querySelectorAll('[data-forecast]').forEach(function(b) { b.classList.remove('active'); });
          this.classList.add('active');
          createForecastChart('forecastChart', this.dataset.forecast);
        });
      });
      // Sliders
      var tutorSlider = document.getElementById('tutorSlider');
      var staffSlider = document.getElementById('staffSlider');
      var supportSlider = document.getElementById('supportSlider');
      function updateImpact() {
        var tutor = parseInt(tutorSlider.value);
        var staff = parseInt(staffSlider.value);
        var support = parseInt(supportSlider.value);
        document.getElementById('tutorVal').textContent = tutor + 'K DT';
        document.getElementById('staffVal').textContent = staff;
        document.getElementById('supportVal').textContent = support;
        var reduction = Math.round(tutor * 0.012 + staff * 0.8 + support * 0.5);
        var cost = tutor + staff * 30 + support * 20;
        var newRate = Math.max(8, 22 - reduction);
        var studentsRetained = Math.round(reduction * 42);
        var costPerStudent = studentsRetained > 0 ? Math.round(cost * 1000 / studentsRetained) : 0;
        var roi = costPerStudent > 0 ? (2800 / costPerStudent).toFixed(1) : '0';
        document.getElementById('impactText').innerHTML = 'With current intervention levels, the AI projects a <strong>' + reduction + '-point reduction</strong> in dropout rate at ISET Nabeul (from 22% to ' + newRate + '%). ' +
          'Estimated cost: ' + cost + 'K DT. Students retained: ~' + studentsRetained + '. Cost per student retained: ' + costPerStudent + ' DT. ROI: ' + roi + 'x based on recovered tuition value.';
      }
      if (tutorSlider) tutorSlider.addEventListener('input', updateImpact);
      if (staffSlider) staffSlider.addEventListener('input', updateImpact);
      if (supportSlider) supportSlider.addEventListener('input', updateImpact);
    }
    if (page === 'assistant') {
      var chatInput = document.getElementById('chatInput');
      var chatSend = document.getElementById('chatSendBtn');
      var chatMessages = document.getElementById('chatMessages');

      function sendMessage(text) {
        if (!text || !text.trim()) return;
        // Add user message
        var userDiv = document.createElement('div');
        userDiv.className = 'chat-msg user';
        userDiv.innerHTML = '<div class="chat-avatar">RC</div><div class="chat-bubble">' + text + '</div>';
        chatMessages.appendChild(userDiv);
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Find matching response
        var response = CHAT_RESPONSES['default'];
        var lowerText = text.toLowerCase();
        if (lowerText.indexOf('budget') !== -1 || lowerText.indexOf('over budget') !== -1) response = CHAT_RESPONSES['over budget'];
        else if (lowerText.indexOf('dropout') !== -1) response = CHAT_RESPONSES['dropout'];
        else if (lowerText.indexOf('employability') !== -1 || lowerText.indexOf('employ') !== -1) response = CHAT_RESPONSES['employability'];
        else if (lowerText.indexOf('best') !== -1 || lowerText.indexOf('top') !== -1) response = CHAT_RESPONSES['best'];

        // Simulate typing delay
        setTimeout(function() {
          var aiDiv = document.createElement('div');
          aiDiv.className = 'chat-msg ai';
          // Convert markdown bold to HTML
          var formatted = response.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
          aiDiv.innerHTML = '<div class="chat-avatar">IQ</div><div class="chat-bubble">' + formatted + '</div>';
          chatMessages.appendChild(aiDiv);
          chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 800);
      }

      if (chatSend) chatSend.addEventListener('click', function() { sendMessage(chatInput.value); });
      if (chatInput) chatInput.addEventListener('keydown', function(e) { if (e.key === 'Enter') sendMessage(chatInput.value); });
      // Chip clicks
      document.querySelectorAll('.chip').forEach(function(chip) {
        chip.addEventListener('click', function() { sendMessage(this.dataset.query); });
      });
    }
    // Generate report button
    var genBtn = document.getElementById('generateReportBtn');
    if (genBtn) {
      genBtn.addEventListener('click', function() {
        this.innerHTML = '<i data-lucide="loader-2" style="width:18px;height:18px;animation:spin 1s linear infinite"></i> Generating...';
        lucide.createIcons();
        var btn = this;
        setTimeout(function() {
          btn.innerHTML = '<i data-lucide="check" style="width:18px;height:18px"></i> Report Generated!';
          btn.style.background = 'var(--accent-emerald)';
          lucide.createIcons();
        }, 2000);
      });
    }
  }

  // Expose navigateTo globally for onclick handlers
  window._nav = navigateTo;

})();

// Carthago IQ - Chart Configuration & Rendering
const CHART_COLORS = {
  blue: '#3b82f6', cyan: '#06b6d4', emerald: '#10b981',
  amber: '#f59e0b', rose: '#ef4444', violet: '#8b5cf6',
  blueAlpha: 'rgba(59,130,246,0.15)', cyanAlpha: 'rgba(6,182,212,0.15)',
  emeraldAlpha: 'rgba(16,185,129,0.15)', roseAlpha: 'rgba(239,68,68,0.15)',
  violetAlpha: 'rgba(139,92,246,0.15)', amberAlpha: 'rgba(245,158,11,0.15)',
  grid: 'rgba(255,255,255,0.05)', text: '#94a3b8'
};

const CHART_DEFAULTS = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: CHART_COLORS.grid }, ticks: { color: CHART_COLORS.text, font: { family: 'Inter', size: 11 } } },
    y: { grid: { color: CHART_COLORS.grid }, ticks: { color: CHART_COLORS.text, font: { family: 'Inter', size: 11 } } }
  }
};

const chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; }
}

function createTrendChart(canvasId) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: TREND_DATA.labels,
      datasets: [
        { label: 'Success Rate', data: TREND_DATA.success, borderColor: CHART_COLORS.blue, backgroundColor: CHART_COLORS.blueAlpha, fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: CHART_COLORS.blue, borderWidth: 2 },
        { label: 'Employability', data: TREND_DATA.employability, borderColor: CHART_COLORS.emerald, backgroundColor: CHART_COLORS.emeraldAlpha, fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: CHART_COLORS.emerald, borderWidth: 2 },
      ]
    },
    options: { ...CHART_DEFAULTS,
      plugins: { legend: { display: true, labels: { color: CHART_COLORS.text, usePointStyle: true, pointStyle: 'circle', padding: 20, font: { family: 'Inter', size: 12 } } } },
      scales: { ...CHART_DEFAULTS.scales, y: { ...CHART_DEFAULTS.scales.y, min: 40, max: 90, ticks: { ...CHART_DEFAULTS.scales.y.ticks, callback: v => v + '%' } } }
    }
  });
}

function createRadarChart(canvasId) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Success', 'Employability', 'Budget', 'Research', 'Retention', 'Infrastructure'],
      datasets: [
        { label: 'ENSI', data: [86, 89, 94, 82, 95, 78], borderColor: CHART_COLORS.blue, backgroundColor: 'rgba(59,130,246,0.1)', borderWidth: 2, pointRadius: 3 },
        { label: 'ISET Nabeul', data: [58, 48, 76, 28, 78, 45], borderColor: CHART_COLORS.rose, backgroundColor: 'rgba(239,68,68,0.1)', borderWidth: 2, pointRadius: 3 },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: true, labels: { color: CHART_COLORS.text, usePointStyle: true, pointStyle: 'circle', padding: 16, font: { family: 'Inter', size: 12 } } } },
      scales: { r: { grid: { color: CHART_COLORS.grid }, angleLines: { color: CHART_COLORS.grid }, pointLabels: { color: CHART_COLORS.text, font: { family: 'Inter', size: 11 } }, ticks: { display: false }, min: 0, max: 100 } }
    }
  });
}

function createForecastChart(canvasId, institution) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  const d = FORECAST_DATA[institution] || FORECAST_DATA.isetNabeul;
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: FORECAST_DATA.labels,
      datasets: [
        { label: 'Actual', data: d.actual, borderColor: CHART_COLORS.blue, backgroundColor: CHART_COLORS.blue, borderWidth: 3, pointRadius: 5, pointBackgroundColor: CHART_COLORS.blue, spanGaps: false },
        { label: 'Predicted', data: d.predicted, borderColor: CHART_COLORS.violet, backgroundColor: CHART_COLORS.violet, borderWidth: 3, borderDash: [6, 4], pointRadius: 5, pointBackgroundColor: CHART_COLORS.violet, spanGaps: false },
        { label: 'Upper Bound', data: d.upper, borderColor: 'transparent', backgroundColor: 'rgba(239,68,68,0.08)', fill: '+1', pointRadius: 0, spanGaps: false },
        { label: 'Lower Bound', data: d.lower, borderColor: 'transparent', backgroundColor: 'rgba(239,68,68,0.08)', fill: '-1', pointRadius: 0, spanGaps: false },
      ]
    },
    options: { ...CHART_DEFAULTS,
      plugins: { legend: { display: true, labels: { color: CHART_COLORS.text, usePointStyle: true, pointStyle: 'circle', padding: 20, font: { family: 'Inter', size: 12 }, filter: item => item.text !== 'Upper Bound' && item.text !== 'Lower Bound' } } },
      scales: { ...CHART_DEFAULTS.scales, y: { ...CHART_DEFAULTS.scales.y, ticks: { ...CHART_DEFAULTS.scales.y.ticks, callback: v => v + '%' } } }
    }
  });
}

function createBarChart(canvasId, labels, data1, data2, label1, label2) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  const datasets = [{ label: label1, data: data1, backgroundColor: CHART_COLORS.blue, borderRadius: 6, barPercentage: 0.6 }];
  if (data2) datasets.push({ label: label2, data: data2, backgroundColor: CHART_COLORS.violet, borderRadius: 6, barPercentage: 0.6 });
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'bar', data: { labels, datasets },
    options: { ...CHART_DEFAULTS,
      plugins: { legend: { display: !!data2, labels: { color: CHART_COLORS.text, usePointStyle: true, pointStyle: 'circle', padding: 16, font: { family: 'Inter', size: 12 } } } },
      scales: { ...CHART_DEFAULTS.scales, y: { ...CHART_DEFAULTS.scales.y, beginAtZero: true } }
    }
  });
}

function createDoughnutChart(canvasId, value, color) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Value', 'Remaining'],
      datasets: [{ data: [value, 100 - value], backgroundColor: [CHART_COLORS[color] || CHART_COLORS.blue, 'rgba(255,255,255,0.05)'], borderWidth: 0 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '78%',
      plugins: { legend: { display: false }, tooltip: { enabled: false } }
    }
  });
}

// Carthago IQ - Mock Data
const INSTITUTIONS = [
  { id: 1, name: 'ENIT', fullName: 'École Nationale d\'Ingénieurs de Tunis', region: 'Tunis', type: 'engineering', students: 3200, score: 82, success: 81, dropout: 8, employability: 78, budget: 92, research: 67, trend: 'up' },
  { id: 2, name: 'FST', fullName: 'Faculté des Sciences de Tunis', region: 'Tunis', type: 'science', students: 5800, score: 74, success: 72, dropout: 12, employability: 64, budget: 88, research: 71, trend: 'stable' },
  { id: 3, name: 'ISET Nabeul', fullName: 'Institut Supérieur des Études Technologiques de Nabeul', region: 'Nabeul', type: 'technology', students: 4200, score: 52, success: 58, dropout: 22, employability: 48, budget: 76, research: 28, trend: 'down' },
  { id: 4, name: 'FSEG Nabeul', fullName: 'Faculté des Sciences Économiques et de Gestion de Nabeul', region: 'Nabeul', type: 'business', students: 3600, score: 65, success: 68, dropout: 16, employability: 56, budget: 82, research: 38, trend: 'stable' },
  { id: 5, name: 'ENSI', fullName: 'École Nationale des Sciences de l\'Informatique', region: 'Manouba', type: 'engineering', students: 1800, score: 88, success: 86, dropout: 5, employability: 89, budget: 94, research: 82, trend: 'up' },
  { id: 6, name: 'ISET Bizerte', fullName: 'Institut Supérieur des Études Technologiques de Bizerte', region: 'Bizerte', type: 'technology', students: 3100, score: 58, success: 62, dropout: 19, employability: 52, budget: 71, research: 31, trend: 'down' },
  { id: 7, name: 'FSJPS', fullName: 'Faculté des Sciences Juridiques, Politiques et Sociales de Tunis', region: 'Tunis', type: 'law', students: 7200, score: 61, success: 64, dropout: 18, employability: 44, budget: 85, research: 42, trend: 'stable' },
  { id: 8, name: 'ESSTT', fullName: 'École Supérieure des Sciences et Technologies de Tunis', region: 'Tunis', type: 'engineering', students: 2400, score: 76, success: 74, dropout: 10, employability: 72, budget: 90, research: 58, trend: 'up' },
];

const SYSTEM_KPIS = {
  successRate: { value: 73, prev: 70, target: 80, label: 'Success Rate', unit: '%', color: 'blue' },
  dropoutRate: { value: 14, prev: 16, target: 8, label: 'Dropout Rate', unit: '%', color: 'rose', inverse: true },
  employability: { value: 62, prev: 58, target: 75, label: 'Employability', unit: '%', color: 'emerald' },
  budgetUtil: { value: 87, prev: 84, target: 95, label: 'Budget Utilization', unit: '%', color: 'amber' },
  researchOutput: { value: 45, prev: 38, target: 60, label: 'Research Papers', unit: '', color: 'violet' }
};

const ALERTS = [
  { id: 1, severity: 'danger', institution: 'ISET Nabeul', kpi: 'Dropout Rate', value: '22%', deviation: '+8 pts', time: '2 hours ago', status: 'open',
    title: 'Critical dropout spike at ISET Nabeul',
    desc: 'AI detected a 22% dropout rate — 8 points above the technology cluster average (14%). Root cause: 68% failure rate in IT Fundamentals module across 3 cohorts. Historical parallel found at ISET Bizerte (2022) where similar pattern led to 28% dropout.',
    action: 'Deploy targeted tutoring for L1/L2 IT cohorts before week 12. Estimated impact: -6 pts dropout.' },
  { id: 2, severity: 'danger', institution: 'FSJPS', kpi: 'Employability', value: '44%', deviation: '-18 pts', time: '4 hours ago', status: 'open',
    title: 'Employability crisis at FSJPS',
    desc: 'Only 44% of FSJPS graduates found employment within 6 months — 18 points below system average. Analysis shows misalignment between curriculum and market demand in legal tech and digital governance.',
    action: 'Launch professional internship partnerships with 3 law firms and 2 public institutions. Add legal tech module.' },
  { id: 3, severity: 'warning', institution: 'ISET Bizerte', kpi: 'Budget Utilization', value: '71%', deviation: '-16 pts', time: '6 hours ago', status: 'open',
    title: 'Budget underutilization at ISET Bizerte',
    desc: 'Budget utilization at 71% with Q3 nearly complete. Unspent funds primarily in equipment and infrastructure categories. Risk of year-end fund clawback by Ministry.',
    action: 'Accelerate Q4 equipment procurement. Redirect 200K DT to lab modernization before fiscal deadline.' },
  { id: 4, severity: 'warning', institution: 'FSEG Nabeul', kpi: 'Dropout Rate', value: '16%', deviation: '+3 pts', time: '8 hours ago', status: 'open',
    title: 'Rising dropout trend at FSEG Nabeul',
    desc: 'Dropout rate increased from 13% to 16% over two semesters. Primary driver: insufficient student support services for first-year cohorts from rural regions.',
    action: 'Implement peer mentoring program targeting rural-origin students. Allocate 50K DT for student support center.' },
  { id: 5, severity: 'info', institution: 'ENIT', kpi: 'Research Output', value: '67', deviation: '+12', time: '12 hours ago', status: 'open',
    title: 'Research output surge at ENIT',
    desc: 'ENIT published 67 research papers this year — 12 more than last year and 22 above cluster average. Driver: new AI & IoT research lab partnership with international universities.',
    action: 'Scale the collaborative research model to ESSTT and ENSI. Budget: 150K DT for shared research infrastructure.' },
  { id: 6, severity: 'success', institution: 'ENSI', kpi: 'Success Rate', value: '86%', deviation: '+4 pts', time: '1 day ago', status: 'resolved',
    title: 'ENSI tutoring program showing results',
    desc: 'Success rate improved by 4 points following the semester-long tutoring initiative. 92% of tutored students passed their critical modules vs 71% in control group.',
    action: 'Recommend scaling tutoring model to 8 similar institutions. Projected impact: +4,200 additional passing students.' },
  { id: 7, severity: 'warning', institution: 'FST', kpi: 'Success Rate', value: '72%', deviation: '-3 pts', time: '1 day ago', status: 'open',
    title: 'Declining success rate at FST',
    desc: 'Success rate dropped 3 points compared to previous semester. Concentrated in L1 Mathematics and Physics modules. Student-to-professor ratio increased to 48:1.',
    action: 'Hire 4 additional teaching assistants for high-enrollment modules. Implement supplemental instruction sessions.' },
];

const TREND_DATA = {
  labels: ['2021 S1','2021 S2','2022 S1','2022 S2','2023 S1','2023 S2','2024 S1','2024 S2'],
  success: [65, 67, 68, 70, 69, 71, 72, 73],
  dropout: [18, 17, 17, 16, 16, 15, 15, 14],
  employability: [52, 54, 55, 56, 57, 59, 60, 62],
};

const FORECAST_DATA = {
  labels: ['2024 S1','2024 S2','2025 S1','2025 S2','2026 S1','2026 S2'],
  isetNabeul: { actual: [18, 20, 22, null, null, null], predicted: [null, null, 22, 24, 26, 28], upper: [null, null, 22, 27, 31, 35], lower: [null, null, 22, 21, 21, 21] },
  isetBizerte: { actual: [16, 17, 19, null, null, null], predicted: [null, null, 19, 20, 21, 22], upper: [null, null, 19, 23, 25, 28], lower: [null, null, 19, 17, 17, 16] },
  enit: { actual: [9, 8, 8, null, null, null], predicted: [null, null, 8, 7, 7, 6], upper: [null, null, 8, 9, 9, 9], lower: [null, null, 8, 5, 5, 3] },
};

const CHAT_MESSAGES = [
  { role: 'ai', text: 'Welcome to Carthago IQ Assistant. I can answer questions about any institution, KPI, or trend across the University of Carthage network. What would you like to know?' },
];

const CHAT_RESPONSES = {
  'over budget': 'Based on current data, **4 institutions** are at risk of budget overrun:\n\n1. **ISET Bizerte** — Budget utilization at 71% with only 1 quarter remaining. Projected year-end: 89% (under target)\n2. **ISET Nabeul** — 76% utilization, on track but equipment spending lagging\n3. **FSEG Nabeul** — 82%, marginal but improving\n4. **FSJPS** — 85%, infrastructure funds unallocated\n\n**Recommendation:** Priority review for ISET Bizerte — 200K DT in unspent equipment budget at risk of Ministry clawback.',
  'dropout': 'The system-wide dropout rate is **14%** (down from 16% last year). Three institutions are flagged:\n\n🔴 **ISET Nabeul** — 22% (critical, +8 pts above cluster avg)\n🟡 **ISET Bizerte** — 19% (+5 pts above cluster avg)\n🟡 **FSJPS** — 18% (+4 pts above cluster avg)\n\nThe AI predicts that without intervention, ISET Nabeul will reach **26%** by next semester. The primary driver is a 68% failure rate in IT Fundamentals.',
  'employability': 'Employability across the system is **62%** (up from 58%). Performance varies significantly:\n\n✅ **ENSI** — 89% (best in system, driven by industry partnerships)\n✅ **ENIT** — 78% (strong engineering placement pipeline)\n⚠️ **ISET Nabeul** — 48% (declining, -4 pts)\n🔴 **FSJPS** — 44% (lowest, curriculum-market misalignment)\n\n**Key insight:** Institutions with formal industry internship programs average 23 points higher employability.',
  'best': 'The top 3 performing institutions by composite score:\n\n🥇 **ENSI** — Score: 88/100\n   - Success: 86% | Dropout: 5% | Employability: 89%\n   - Key strength: Industry partnerships + tutoring program\n\n🥈 **ENIT** — Score: 82/100\n   - Success: 81% | Dropout: 8% | Research: 67 papers\n   - Key strength: Research output + international collaborations\n\n🥉 **ESSTT** — Score: 76/100\n   - Success: 74% | Dropout: 10% | Employability: 72%\n   - Trending upward across all domains',
  'default': 'I analyzed the data across all 30 institutions. Here is what I found:\n\n📊 **System Health Score:** 68/100\n📈 **Improving:** Success rate (+3 pts), Employability (+4 pts)\n📉 **Concerning:** 4 institutions with dropout above 15%\n🤖 **Active alerts:** 7 anomalies detected, 2 critical\n\nWould you like me to drill into a specific institution or KPI domain?'
};

const REPORTS = [
  { id: 1, title: 'Monthly System Report — March 2024', type: 'pdf', institution: 'All Institutions', date: '2024-03-01', status: 'Ready', summary: 'System composite score improved to 68/100. ENSI tutoring program shows promising results (+4 pts success rate). ISET Nabeul flagged for critical dropout intervention. 3 budget reviews recommended.' },
  { id: 2, title: 'ISET Nabeul — Dropout Risk Assessment', type: 'pdf', institution: 'ISET Nabeul', date: '2024-02-28', status: 'Ready', summary: 'Comprehensive analysis of dropout risk factors. 68% module failure rate identified as primary driver. 3 specific cohorts at highest risk. Intervention cost-benefit analysis included.' },
  { id: 3, title: 'Quarterly Financial Review — Q1 2024', type: 'pptx', institution: 'All Institutions', date: '2024-03-15', status: 'Ready', summary: 'System budget utilization at 87%. 4 institutions under-spending in equipment and infrastructure. Recommendations for Q2 procurement acceleration.' },
  { id: 4, title: 'ENSI Best Practice — Tutoring Model', type: 'pdf', institution: 'ENSI', date: '2024-02-15', status: 'Ready', summary: 'Documentation of ENSI\'s tutoring model that improved success rate by 9 points. Scalability analysis for 8 similar institutions. Projected system-wide impact: +4,200 passing students.' },
  { id: 5, title: 'Annual Strategic Review — 2023', type: 'pptx', institution: 'All Institutions', date: '2024-01-10', status: 'Ready', summary: 'Full year analysis. System dropout reduced from 16% to 14%. Employability improved from 58% to 62%. 5 strategic recommendations for 2024.' },
];

const INSTITUTION_DOMAINS = {
  academic: { label: 'Academic', kpis: [
    { name: 'Success Rate', value: 58, prev: 54, target: 75, unit: '%' },
    { name: 'Avg Grade', value: 10.2, prev: 9.8, target: 12, unit: '/20' },
    { name: 'Module Pass Rate', value: 32, prev: 38, target: 60, unit: '%' },
    { name: 'Attendance', value: 64, prev: 68, target: 85, unit: '%' },
  ]},
  employment: { label: 'Employment', kpis: [
    { name: 'Employability Rate', value: 48, prev: 52, target: 70, unit: '%' },
    { name: 'Internship Placement', value: 42, prev: 40, target: 80, unit: '%' },
    { name: 'Avg Time to Employment', value: 8.2, prev: 7.5, target: 4, unit: ' months' },
  ]},
  finance: { label: 'Finance', kpis: [
    { name: 'Budget Utilization', value: 76, prev: 80, target: 95, unit: '%' },
    { name: 'Cost per Student', value: 2800, prev: 2650, target: 2500, unit: ' DT' },
    { name: 'Revenue Diversification', value: 18, prev: 15, target: 30, unit: '%' },
  ]},
  research: { label: 'Research', kpis: [
    { name: 'Publications', value: 28, prev: 22, target: 50, unit: '' },
    { name: 'Conference Papers', value: 12, prev: 10, target: 25, unit: '' },
    { name: 'Research Funding', value: 120, prev: 95, target: 200, unit: 'K DT' },
  ]},
};

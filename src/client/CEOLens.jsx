import React, { useState, useEffect, useRef, useCallback } from "react";
import "./CEOLens.css";

const TABS = ["CEO Lens", "News Feed", "Business Map", "Tools", "Executive Hub", "NOVA Threads"];

const KPI_DATA = [
  { label: "Revenue Growth", value: "+8.2%",    trend: "up"      },
  { label: "Market Share",   value: "24%",       trend: "up"      },
  { label: "Retention",      value: "91%",       trend: "up"      },
  { label: "Margin",         value: "18%",       trend: "neutral" },
  { label: "Risk",           value: "Moderate",  trend: "warn"    },
];

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────

const SN_BASE_DEMO = "https://demoalectriallwfzu137645.service-now.com";

const DOMAIN_TABS = ["Strategy", "Risk & Compliance", "AI Governance", "Security", "IT & Ops"];
const DOMAIN_THEME = [
  { accent: "#f447b2", secondary: "#6b7bff", title: "Revenue Growth",          ringTitle: "ROI",                       score: 70, delta: "-12.7%" },
  { accent: "#ff5d7a", secondary: "#7a6cff", title: "Risk & Compliance Posture", ringTitle: "Risk & Compliance Posture", score: 92, delta: "+8.4%"  },
  { accent: "#46d9ff", secondary: "#a05dff", title: "AI Governance Score",      ringTitle: "AI Governance Score",       score: 91, delta: "+10.2%" },
  { accent: "#ff7b5b", secondary: "#8f63ff", title: "Security Score",            ringTitle: "Security Posture",          score: 97, delta: "+6.1%"  },
  { accent: "#71f7b0", secondary: "#6e63ff", title: "CSAT",       ringTitle: "Ops Success Metrics",       score: 90, delta: "+9.8%"  },
];

const DOMAIN_RING_METRICS = [
  [
    { label: "Execution Discipline", value: 74, color: "#6e63ff" },
    { label: "Value Realization", value: 65, color: "#57e6d8" },
    { label: "Efficiency", value: 58, color: "#7ecbff" },
    { label: "Alignment", value: 85, color: "#f6a54f" },
  ],
  [
    { label: "Control Effectiveness", value: 94, color: "#7a6cff" },
    { label: "Compliance Adherence", value: 96, color: "#57e6d8" },
    { label: "Risk Exposure", value: 88, color: "#7ecbff" },
    { label: "Coverage", value: 93, color: "#f6a54f" },
  ],
  [
    { label: "Policy Compliance", value: 92, color: "#a05dff" },
    { label: "Model Quality / Drift", value: 90, color: "#57e6d8" },
    { label: "AI Reliability", value: 93, color: "#7ecbff" },
    { label: "Governance Coverage", value: 91, color: "#f6a54f" },
  ],
  [
    { label: "Vulnerability Management", value: 95, color: "#8f63ff" },
    { label: "Threat Detection", value: 96, color: "#57e6d8" },
    { label: "Response Efficiency", value: 97, color: "#7ecbff" },
    { label: "Asset Coverage", value: 94, color: "#f6a54f" },
  ],
  [
    { label: "Service Reliability", value: 92, color: "#6b7bff" },
    { label: "Incident Effectiveness", value: 91, color: "#57e6d8" },
    { label: "Change Stability", value: 89, color: "#7ecbff" },
    { label: "Observability Coverage", value: 90, color: "#f6a54f" },
  ],
];

const DOMAIN_DASHBOARD_DATA = [
  {
    wavesA: [56, 69, 78, 87, 93, 86, 81],
    wavesB: [52, 68, 73, 66, 80, 86, 90],
    bars: [48, 56, 68, 61, 78, 70, 85, 80],
    bubble: [18, 26, 37, 24, 41, 30],
    kpiCards: [
      ["Planned Costs", "4.68M"],
      ["Budget Costs", "1.09M"],
      ["Actual Costs", "0"],
      ["Planned Benefits", "0"],
      ["Actual Benefits", "0"],
    ],
    reportTitle: "Top Portfolios",
    perfTitle: "Planned vs Budget Mix",
    bubbleTitle: "Top Goals Momentum",
    goals: [
      { label: "Prioritized", value: "66", tone: "#f447b2" },
      { label: "At Risk", value: "6", tone: "#6e63ff" },
      { label: "Completed", value: "40", tone: "#57e6d8" },
    ],
    tableRows: [
      { title: "Alectri Customer Products", owner: "Aileen Mottern (Product Manager)", progress: 88 },
      { title: "Alectri's Strategic Roadmap", owner: "Megan Burke (Portfolio Manager)", progress: 82 },
      { title: "AI Transformation at Alectri", owner: "Sarah Chen", progress: 79 },
      { title: "Sustainability at Alectri", owner: "Megan Burke (Portfolio Manager)", progress: 73 },
      { title: "Orion Financial Acquisition Decision Programme", owner: "Sarah Chen", progress: 0 }
    ],
  },
  {
    wavesA: [52, 66, 74, 85, 88, 90, 92],
    wavesB: [49, 63, 74, 68, 81, 77, 92],
    bars: [42, 58, 74, 66, 82, 76, 90, 84],
    bubble: [14, 30, 44, 25, 38, 20],
    kpiCards: [
      ["Planned Costs", "5.12M"],
      ["Budget Costs", "1.44M"],
      ["Actual Costs", "0.21M"],
      ["Planned Benefits", "2.4M"],
      ["Actual Benefits", "0.7M"],
    ],
    reportTitle: "Top Portfolios",
    perfTitle: "Planned vs Budget Mix",
    bubbleTitle: "Top Goals Momentum",
    goals: [
      { label: "Prioritized", value: "40", tone: "#ff5d7a" },
      { label: "At Risk", value: "9", tone: "#7a6cff" },
      { label: "Completed", value: "25", tone: "#57e6d8" },
    ],
    tableRows: [
      { title: "Alectri Customer Products", owner: "Aileen Mottern (Product Manager)", progress: 85 },
      { title: "Alectri's Strategic Roadmap", owner: "Megan Burke (Portfolio Manager)", progress: 80 },
      { title: "Orion Financial Acquisition Decision Programme", owner: "Sarah Chen", progress: 76 },
      { title: "Sustainability at Alectri", owner: "Megan Burke (Portfolio Manager)", progress: 72 },
    ],
  },
  {
    wavesA: [55, 68, 76, 83, 89, 85, 80],
    wavesB: [51, 64, 70, 79, 76, 87, 84],
    bars: [50, 62, 71, 67, 79, 73, 88, 81],
    bubble: [16, 24, 35, 28, 42, 34],
    kpiCards: [
      ["Planned Costs", "3.96M"],
      ["Budget Costs", "1.25M"],
      ["Actual Costs", "0.31M"],
      ["Planned Benefits", "1.9M"],
      ["Actual Benefits", "0.9M"],
    ],
    reportTitle: "Top Portfolios",
    perfTitle: "Planned vs Budget Mix",
    bubbleTitle: "Top Goals Momentum",
    goals: [
      { label: "Prioritized", value: "30", tone: "#46d9ff" },
      { label: "At Risk", value: "4", tone: "#a05dff" },
      { label: "Completed", value: "13", tone: "#57e6d8" },
    ],
    tableRows: [
      { title: "Alectri Customer Products", owner: "Aileen Mottern (Product Manager)", progress: 83 },
      { title: "Alectri's Strategic Roadmap", owner: "Megan Burke (Portfolio Manager)", progress: 79 },
      { title: "Orion Financial Acquisition Decision Programme", owner: "Sarah Chen", progress: 75 },
      { title: "Sustainability at Alectri", owner: "Megan Burke (Portfolio Manager)", progress: 71 },
    ],
  },
  {
    wavesA: [47, 60, 68, 76, 82, 77, 72],
    wavesB: [41, 55, 63, 59, 73, 70, 81],
    bars: [39, 52, 65, 60, 74, 68, 79, 72],
    bubble: [12, 22, 33, 20, 30, 26],
    kpiCards: [
      ["Planned Costs", "4.22M"],
      ["Budget Costs", "1.31M"],
      ["Actual Costs", "0.56M"],
      ["Planned Benefits", "2.1M"],
      ["Actual Benefits", "0.8M"],
    ],
    reportTitle: "Top Portfolios",
    perfTitle: "Planned vs Budget Mix",
    bubbleTitle: "Top Goals Momentum",
    goals: [
      { label: "Prioritized", value: "30", tone: "#ff7b5b" },
      { label: "At Risk", value: "11", tone: "#8f63ff" },
      { label: "Completed", value: "21", tone: "#57e6d8" },
    ],
    tableRows: [
      { title: "Alectri Customer Products", owner: "Aileen Mottern (Product Manager)", progress: 81 },
      { title: "Alectri's Strategic Roadmap", owner: "Megan Burke (Portfolio Manager)", progress: 77 },
      { title: "Orion Financial Acquisition Decision Programme", owner: "Sarah Chen", progress: 73 },
      { title: "Sustainability at Alectri", owner: "Megan Burke (Portfolio Manager)", progress: 70 },
    ],
  },
  {
    wavesA: [58, 72, 81, 88, 94, 90, 86],
    wavesB: [55, 68, 74, 80, 78, 89, 87],
    bars: [56, 63, 76, 71, 84, 79, 92, 88],
    bubble: [20, 28, 40, 26, 36, 32],
    kpiCards: [
      ["Planned Costs", "4.91M"],
      ["Budget Costs", "1.63M"],
      ["Actual Costs", "0.44M"],
      ["Planned Benefits", "2.8M"],
      ["Actual Benefits", "1.2M"],
    ],
    reportTitle: "Critical Services Health",
    perfTitle: "Human Agent vs AI Agent (Resolution Analysis)",
    bubbleTitle: "Incident Skew Index",
    goals: [
      { label: "Open Incidents", value: "54", tone: "#71f7b0" },
      { label: "Major Incidents", value: "0", tone: "#6b7bff" },
      { label: "Autonomous Worker Resolution (week)", value: "36", tone: "#57e6d8" },
    ],
    tableRows: [
      { title: "ePayment", owner: "Claire Ingress", progress: 87 },
      { title: "Internet Banking", owner: "Abel Tuter", progress: 83 },
      { title: "eCommerce", owner: "Ravi Kumar", progress: 78 },
      { title: "Transaction Settlement", owner: "Grace Abbott", progress: 74 },
    ],
  },
];

// Revenue — 5yr growth then 6m falling knife
const STRATEGY_SPARKLINE = [
  { m:"Apr", v:5.2 },{ m:"May", v:5.5 },
  { m:"Jun", v:5.9 },{ m:"Jul", v:6.3 },
  { m:"Aug", v:6.6 },{ m:"Sep", v:6.8 },
  { m:"Oct", v:6.75 },{ m:"Nov", v:6.72 },
  { m:"Dec", v:6.68 },{ m:"Jan", v:6.65 },
  { m:"Feb", v:6.61 },{ m:"Mar", v:6.7 },
];

const ISSUES_SPARKLINE = [
  { m:"Apr", v:2100 },{ m:"May", v:2200 },{ m:"Jun", v:2300 },
  { m:"Jul", v:2450 },{ m:"Aug", v:2500 },{ m:"Sep", v:2600 },
  { m:"Oct", v:2650 },{ m:"Nov", v:2700 },{ m:"Dec", v:2750 },
  { m:"Jan", v:2800 },{ m:"Feb", v:2870 },{ m:"Mar", v:2925 },
];

const PRODUCTIVITY_SPARKLINE = [
  { m:"Apr", v:120 },{ m:"May", v:180 },{ m:"Jun", v:210 },
  { m:"Jul", v:250 },{ m:"Aug", v:290 },{ m:"Sep", v:320 },
  { m:"Oct", v:350 },{ m:"Nov", v:390 },{ m:"Dec", v:410 },
  { m:"Jan", v:435 },{ m:"Feb", v:455 },{ m:"Mar", v:469 },
];

const RETENTION_SPARKLINE = [
  { m:"Apr", v:88 },{ m:"May", v:89 },{ m:"Jun", v:89 },
  { m:"Jul", v:90 },{ m:"Aug", v:90 },{ m:"Sep", v:91 },
  { m:"Oct", v:91 },{ m:"Nov", v:91 },{ m:"Dec", v:91 },
  { m:"Jan", v:91 },{ m:"Feb", v:91 },{ m:"Mar", v:91 },
];

const WORKSPACE_LINKS = {
  strategy: [
    { label: "Strategic Planning Workspace", url: `${SN_BASE_DEMO}/now/alignment-workspace/portfolio-plans/sub/portfolio/3a14f6a093330e10ed0bbfa74dba1077/1775328321585/params/work-flow/goals/selected-tab/list` },
    { label: "Strategy Execution Dashboard", url: `${SN_BASE_DEMO}/now/alignment-workspace/dashboard/params/sys-id/225ef035432f921090efd058c7b8f269/tab-sys-id/725e7435432f921090efd058c7` },
  ],
  rc: [
    { label: "Risk Workspace", url: `${SN_BASE_DEMO}/now/risk/risk/risk-home` },
    { label: "Compliance Workspace", url: `${SN_BASE_DEMO}/now/risk/compliance/home` },
  ],
  ai: [
    { label: "AI Control Tower", url: `${SN_BASE_DEMO}/now/ai-control-tower/home` },
  ],
  security: [
    { label: "Cybersecurity Executive Dashboard", url: `${SN_BASE_DEMO}/now/unified-ciso-dashboard/ciso-dashboard` },
    { label: "Security Posture Control", url: `${SN_BASE_DEMO}/now/spc/home` },
  ],
  itops: [
    { label: "Success Dashboards", url: `${SN_BASE_DEMO}/now/sow/home` },
    { label: "Service Operations Workspace", url: `${SN_BASE_DEMO}/now/sow/home` },
  ],
};

const DOMAIN_INSIGHTS = {
  0: [
    "Business Performance is weak with growth at -12.7% and persistent revenue underperformance.",
    "Market cap decline signals lower confidence in current strategic execution.",
    "Business model and monetization are underperforming versus plan.",
    "Execution Discipline is moderate, while Value Realization and Efficiency are below target.",
    "Alignment remains strong and should anchor the recovery plan.",
  ],
  1: [
    "Control Effectiveness and Compliance Adherence are both operating at top-tier levels.",
    "Risk Exposure remains low (high score), indicating minimal residual regulatory risk.",
    "Coverage is broad across controls and operational risk domains.",
    "Regulatory and operational environments are stable and well controlled.",
    "Signal: Strong / Near Perfect posture with minimal risk.",
  ],
  2: [
    "Policy Compliance is strong with mature guardrails and governance workflows.",
    "Model Quality / Drift remains stable with limited variance and healthy controls.",
    "AI Reliability scores indicate enterprise-grade operational consistency.",
    "Governance Coverage is broad across AI systems and critical use cases.",
    "Signal: AI is well-governed, stable, and enterprise-grade.",
  ],
  3: [
    "Vulnerability Management and Threat Detection remain at best-in-class levels.",
    "Response Efficiency is high, indicating fast and effective incident handling.",
    "Asset Coverage remains broad with minimal blind spots.",
    "Current metrics indicate no material cyber risk at executive level.",
    "Signal: Top-tier security posture with no material cyber risk.",
  ],
  4: [
    "Service Reliability and Incident Effectiveness are consistently strong.",
    "Change Stability reflects disciplined release and operations practices.",
    "Observability Coverage supports fast detection and remediation at scale.",
    "Operational backbone is stable, efficient, and integration-ready.",
    "Signal: Highly efficient and stable IT operations.",
  ],
};

const SOURCE_STYLES = {
  "Bloomberg":     { bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.35)",  color: "#fbbf24" },
  "Gartner":       { bg: "rgba(99,102,241,0.1)",  border: "rgba(99,102,241,0.35)",  color: "#a5b4fc" },
  "SharePoint":    { bg: "rgba(0,120,212,0.1)",   border: "rgba(0,120,212,0.35)",   color: "#60a5fa" },
  "Sales Success": { bg: "rgba(22,163,74,0.1)",   border: "rgba(22,163,74,0.35)",   color: "#4ade80" },
  "Web":           { bg: "rgba(100,116,139,0.1)", border: "rgba(100,116,139,0.35)", color: "#94a3b8" },
};

const NEWS = [
  {
    tag: "ALERT",
    hero: true,
    time: "Just now",
    title: "Orion Financial Closes $2.1B Series D",
    body: "Now operating in 14 markets. Board review: Thursday 09:00  |  Sarah Chen, CEO — decision required",
    detail: "Orion Financial has closed a $2.1 billion Series D funding round, making it one of the largest fintech raises of the year. The company now operates in 14 markets with $3.6 billion in Q4 revenue and 486% NNACV growth over four years. Alectri is down 3.2% in after-hours trading. This is a structural competitive threat in enterprise digital lending and payments. The round was co-led by Meridian Growth Partners and Atlas Capital Ventures, with participation from three sovereign wealth funds. Proceeds are earmarked for expansion into six new markets across APAC and the Middle East — regions where Alectri currently holds dominant enterprise banking relationships. Orion's AI-native credit decisioning platform processes loan approvals in 2.1 hours on average against an industry legacy benchmark of 18 hours. Two of Alectri's anchor enterprise clients in the payments segment have initiated formal vendor review processes in the past 30 days, representing a combined £480 million in annual contract value. Orion's NNACV growth of 486% over four years is attributed primarily to enterprise displacement of incumbent banks in the digital lending segment. Independent research firm Verdant Advisory now classifies Orion as a Tier 1 competitive threat for any institution without a modernised lending infrastructure before the end of the current fiscal year.",
    sources: ["Bloomberg"],
    metrics: [
      { label: "Orion Revenue (Q4)", value: "$3.6B" },
      { label: "NNACV Growth (4Y)", value: "+486%" },
      { label: "Markets", value: "14" },
    ],
  },
  {
    tag: "COMPETITIVE", time: "2h ago",
    title: "Market Analysis: Orion Pressure",
    body: "Alectri losing share to Orion Financial at accelerating pace. Q3 delta now 4.2pp.",
    detail: "Alectri's enterprise digital lending market share has contracted by 4.2 percentage points in Q3, with Orion Financial capturing the majority of displaced volume. Orion's loan approval time of 2.1 hours continues to dramatically undercut Alectri's 18-hour benchmark, creating a material client experience gap. Two anchor enterprise clients have issued formal RFPs, signalling active evaluation of alternatives. The velocity of share loss has accelerated versus Q2, suggesting a structural shift rather than a cyclical fluctuation. Immediate strategic response options are under active executive review.",
    sources: ["Bloomberg", "Web"],
  },
  {
    tag: "RESEARCH", time: "5h ago",
    title: "Gartner: AI-Native Banks Outperform",
    body: "AI-native banks outperform legacy institutions across 6 key efficiency metrics.",
    detail: "Gartner's latest Financial Services Technology Report highlights that AI-native financial institutions are outperforming legacy banks across six critical operational efficiency metrics: loan processing speed, fraud detection accuracy, customer onboarding time, cost-per-transaction, NPS score, and regulatory reporting cycle time. The median AI-native institution processes personal loans 8.4x faster than traditional banks. Gartner advises legacy institutions to prioritise AI capability acquisition — either through M&A or deep technology partnership — as organic build timelines of 24–36 months are commercially unviable against current market momentum.",
    sources: ["Gartner"],
  },
  {
    tag: "INSIGHT", time: "8h ago",
    title: "Orion Growth Drivers Decoded",
    body: "Orion's rapid expansion explained — enterprise segment now driving 60% of gains.",
    detail: "Orion Financial's 486% NNACV growth over four years is now attributable primarily to its enterprise segment, which accounts for 60% of new revenue. The company's embedded payments infrastructure and API-first digital lending stack have enabled seamless integration with corporate treasury platforms — a capability gap that traditional banks including Alectri have not yet closed. Orion's CAC in the enterprise segment is reportedly 34% lower than industry average due to self-serve onboarding automation. Their expansion into three new European markets in Q3 further cements a compounding geographic advantage.",
    sources: ["Bloomberg", "Web"],
  },
  {
    tag: "ALERT", time: "6h ago",
    title: "Cyber: Third-Party Supply Chain Incident",
    body: "Industry-wide alert: SaaS provider breach affecting 3 financial institutions. Alectri vendor assessment initiated.",
    detail: "A cybersecurity incident affecting a major SaaS infrastructure provider has been confirmed, with three financial institutions reporting data exposure as a result of the supply chain breach. Alectri's security team has initiated an immediate vendor assessment to determine whether any shared infrastructure components are implicated. Andrew Taylor's CISO function has activated the Third-Party ICT Incident Response protocol, with initial assessment indicating no direct exposure of Alectri production systems. The affected provider is not among Alectri's Tier One critical vendors. A full impact assessment is expected within 24 hours.",
    sources: ["Bloomberg", "Web"],
  },
  {
    tag: "AI GOVERNANCE", time: "1d ago",
    title: "EU AI Act: Article 9 Obligations Active",
    body: "High-risk AI system obligations now active. Credit decisioning models require compliance documentation by Q3.",
    detail: "The EU AI Act's obligations for high-risk AI systems entered full force this quarter, with Article 9 technical documentation requirements now mandatory for all credit decisioning, fraud detection, and identity verification models. Alectri's AI Control Tower has completed an initial estate mapping, identifying 14 models classified as high-risk under Annex III. Compliance documentation, risk management system records, and human oversight protocols must be formalised and audit-ready by Q3. The AI Governance team has prioritised the credit decisioning models given their direct customer impact and regulatory exposure.",
    sources: ["Web", "SharePoint"],
  },
  {
    tag: "AI GOVERNANCE", time: "1d ago",
    title: "Model Drift Alert: Credit Scoring",
    body: "Now Assist flagged drift in Alectri's primary credit scoring model. Accuracy delta: −2.3% vs baseline.",
    detail: "The AI Control Tower has issued a governance alert following detection of a 2.3% accuracy degradation in Alectri's primary credit scoring model versus its validated baseline. The drift was identified through automated monitoring integrated with the ServiceNow AI Control Tower, which flagged a shift in feature importance distribution over the past 30-day window. The model remains within regulatory thresholds but has been escalated to the model risk committee for review. A retraining cycle has been scheduled for the upcoming sprint. This incident underscores the need for continuous model monitoring infrastructure as part of Alectri's AI governance framework.",
    sources: ["SharePoint", "Sales Success"],
  },
  {
    tag: "SALES SUCCESS", time: "1d ago",
    title: "Enterprise Pipeline: Q3 Coverage 3.2x",
    body: "Digital lending RFPs from 4 enterprise prospects active. Close rate improving to 23%.",
    detail: "Alectri's enterprise sales pipeline for Q3 shows coverage at 3.2x quota, with four active digital lending RFPs from enterprise prospects in the financial services and manufacturing verticals. The close rate on enterprise digital lending has improved from 18% to 23% quarter-on-quarter, driven by improved commercial packaging and a revised onboarding SLA commitment of 72 hours. The sales team has flagged that competitive displacement pressure from Orion Financial is most acute in the 500–2,000 employee segment, where digital capability expectations are highest. Two of the four active RFPs have explicitly cited Orion's approval speed as a benchmark.",
    sources: ["Sales Success"],
  },
  {
    tag: "SALES SUCCESS", time: "2d ago",
    title: "Strategic Account: TerraFin at Risk",
    body: "TerraFin renewal at risk — £2.4M ARR. Champion departed. Executive engagement required within 10 days.",
    detail: "TerraFin Group, representing £2.4M ARR and one of Alectri's top-five enterprise accounts, has entered renewal risk status following the departure of their primary champion, VP of Finance James Whitmore. The incoming interim CFO has no established relationship with Alectri and has opened informal market conversations with two competitors. Intelligence from the account team suggests TerraFin is evaluating API-first lending alternatives as part of a broader digital finance modernisation. Executive sponsor engagement at CEO or CSO level is recommended within the next 10 days to protect the renewal.",
    sources: ["Sales Success", "SharePoint"],
  },
  {
    tag: "REGULATORY", time: "2d ago",
    title: "DORA: ICT Risk Reporting — 30 June Deadline",
    body: "FCA requires DORA-compliant ICT incident reporting framework submission by 30 June. Alectri at 78% readiness.",
    detail: "The FCA has confirmed a 30 June deadline for submission of DORA-compliant ICT incident reporting frameworks. Alectri's current DORA readiness stands at 78% against the 90% regulatory floor required for full compliance certification. The primary gaps are concentrated in third-party ICT risk documentation and automated incident classification workflows. Andrew Taylor's Risk team has a structured 18-week remediation programme underway, with Phase One targeting critical vulnerability closure and Phase Two addressing DORA policy compliance documentation. External legal counsel has confirmed no enforcement action is expected provided the 30 June framework submission is met.",
    sources: ["Web", "SharePoint"],
  },
  {
    tag: "REGULATORY", time: "3d ago",
    title: "FCA Consumer Duty: Annual Outcomes",
    body: "Alectri rated 'satisfactory' with 3 remediation actions. Compliance score holds at 96.",
    detail: "The FCA has published its annual Consumer Duty outcomes assessment, rating Alectri's retail division as 'satisfactory' with three formal remediation actions required. The actions relate to pricing transparency disclosures on variable-rate products, the quality of financial resilience support provided to customers in arrears, and the accessibility of digital banking features for customers with accessibility needs. The compliance team has confirmed all three remediation actions are achievable within the 90-day FCA timeline. Alectri's Compliance Adherence score of 96 reflects strong foundational posture.",
    sources: ["Web", "SharePoint"],
  },
  {
    tag: "MARKET", time: "3d ago",
    title: "UK Digital Lending: £48B Opportunity",
    body: "Market projected to reach £48B by 2027. SME segment fastest growing at 31% CAGR.",
    detail: "A new market analysis projects the UK digital lending market will reach £48 billion in total addressable volume by 2027, with the SME segment growing at a 31% CAGR — the fastest of any sub-segment. The primary growth drivers are API-first credit infrastructure adoption by embedded finance platforms, Open Banking data-driven underwriting enabling faster SME decisioning, and regulatory clarity following the FCA's Digital Lending Framework guidance. Alectri currently holds 8.4% of the UK digital lending market. Capturing an additional 2.4 percentage points of SME market share over 24 months would contribute approximately £380M in incremental lending volume at current margins.",
    sources: ["Bloomberg", "Gartner"],
  },
  {
    tag: "TECHNOLOGY", time: "4d ago",
    title: "Open Banking Phase 2 Complete",
    body: "12 third-party integrations live. Real-time data sharing active. Manual income verification reduced 67%.",
    detail: "Alectri's Technology team has confirmed the completion of Open Banking Phase 2, delivering 12 live third-party integrations with account aggregators, payroll providers, and embedded finance platforms. Real-time financial data sharing is now active, enabling faster credit underwriting decisions by reducing manual income verification requirements by 67%. The Phase 2 completion enables Alectri to participate in the FCA's expanded Open Banking framework effective Q3, including access to the new Variable Recurring Payments infrastructure. Ava Lin's technology team has indicated that the Open Banking infrastructure is integration-ready for the Orion acquisition data fabric.",
    sources: ["SharePoint"],
  },
  {
    tag: "INSIGHT", time: "5d ago",
    title: "ESG Scorecard: A− Rating Achieved",
    body: "Alectri achieves A− ESG rating. Green lending portfolio up 22% YoY. Carbon targets on track.",
    detail: "Alectri's annual ESG scorecard has been published, with the institution achieving an A− rating — an improvement of one notch versus the prior year. Carbon reduction targets across operations and financed emissions remain on track against the 2030 net-zero commitment, with Scope 2 emissions reduced by 18% year-on-year through renewable energy procurement. The green lending portfolio has grown 22% year-on-year to £1.8B, driven by renewable energy project finance and green commercial mortgage originations. Institutional investor feedback indicated that the A− rating supports Alectri's inclusion in three additional ESG-screened indices, potentially increasing passive fund demand by an estimated £240M.",
    sources: ["SharePoint", "Web"],
  },
  {
    tag: "COMPETITIVE", time: "5d ago",
    title: "NatWest: £380M Digital API Commitment",
    body: "NatWest accelerates API infrastructure investment — signals intent to compete in enterprise digital finance.",
    detail: "NatWest has announced a £380M investment commitment in API infrastructure and digital banking capabilities over the next 18 months, positioning itself as a direct competitor in enterprise digital finance. The investment focuses on real-time payments, embedded lending APIs, and developer platform tools targeting FinTech partnership channels. For Alectri, this represents a secondary competitive threat that will intensify over a 12–18 month horizon. The primary immediate threat remains Orion Financial, but the NatWest investment signals that the competitive landscape will be materially more contested by mid-2026. Andrew Taylor has been briefed on security and compliance implications of shared infrastructure exposure.",
    sources: ["Bloomberg"],
  },
  {
    tag: "RESEARCH", time: "6d ago",
    title: "McKinsey: GenAI Productivity Gains",
    body: "Banks deploying GenAI at scale see 15–40% productivity gains. Early movers capturing disproportionate value.",
    detail: "McKinsey's latest research on Generative AI adoption in financial services documents productivity gains of 15–40% in knowledge work functions — including compliance documentation, credit analysis, risk reporting, and customer communication — for banks that have deployed GenAI at scale. Critically, the research identifies a 'deployment gap': institutions that move from pilot to production within 12 months capture 2.4x the productivity value of slower movers. Alectri's current GenAI programme, anchored in the ServiceNow Now Assist platform, has achieved production deployment across 4 functions. Accelerating to 8–10 functions would position Alectri within the top quartile of financial services GenAI adopters.",
    sources: ["Gartner", "Web"],
  },
  {
    tag: "ALERT", time: "12h ago",
    title: "Rate Watch: Fed H2 Cut Signals",
    body: "Fed signals two additional cuts expected in H2 — compresses lending margin by 18–22bps.",
    detail: "The Federal Reserve has signalled two additional rate cuts in H2 2025, with forward guidance suggesting a terminal rate of 4.25% by year-end. For Alectri's lending business, this compresses net interest margin by an estimated 18–22 basis points over the next two quarters. The fixed-rate mortgage book, representing 41% of retail lending, provides partial insulation, but variable-rate commercial lending exposure creates meaningful near-term headwind. Treasury and Finance teams have been briefed; hedge rebalancing is under review. Claire Ingress has flagged this as a material input to the Orion acquisition financial model.",
    sources: ["Bloomberg"],
  },
];

const toolIcon = (slug) => `https://cdn.simpleicons.org/${slug}/ffffff`;

const TOOLS = [
  { name: "Claude",            icon: toolIcon("claude"),            desc: "AI Workspace"           },
  { name: "Figma",             icon: toolIcon("figma"),             desc: "Design Reviews"          },
  { name: "Miro",              icon: toolIcon("miro"),              desc: "Strategy Workshops"      },
  { name: "Zoom",              icon: toolIcon("zoom"),              desc: "Executive Meetings"      },
  { name: "Google Meet",       icon: toolIcon("googlemeet"),        desc: "Leadership Calls"        },
  { name: "Calendar",          icon: toolIcon("googlecalendar"),    desc: "Board Scheduling"        },
  { name: "Box",               icon: toolIcon("box"),               desc: "Board Materials"         },
  { name: "Docker",            icon: toolIcon("docker"),            desc: "Docker"                  },
  { name: "Snyk",              icon: toolIcon("snyk"),              desc: "Vulnerability Scanner"   },
  { name: "New York Times",    icon: toolIcon("newyorktimes"),      desc: "Media"                   },
  { name: "Hermes",            icon: toolIcon("hermes"),            desc: "Data Streaming Service"  },
  { name: "StackBlitz",        icon: toolIcon("stackblitz"),        desc: "IDE"                     },
  { name: "Dropbox",           icon: toolIcon("dropbox"),           desc: "Secure File Exchange"    },
  { name: "Google Drive",      icon: toolIcon("googledrive"),       desc: "Shared Drive"            },
  { name: "Snowflake",         icon: toolIcon("snowflake"),         desc: "Enterprise Data"         },
  { name: "SAP",               icon: toolIcon("sap"),               desc: "Enterprise ERP"          },
  { name: "Notion",            icon: toolIcon("notion"),            desc: "Executive Notes"         },
  { name: "Asana",             icon: toolIcon("asana"),             desc: "Strategic Tracking"      },
  { name: "Trello",            icon: toolIcon("trello"),            desc: "Board Views"             },
  { name: "GitHub",            icon: toolIcon("github"),            desc: "Engineering Signals"     },
  { name: "Google Analytics",  icon: toolIcon("googleanalytics"),   desc: "Digital Performance"     },
  { name: "Qualtrics",         icon: toolIcon("qualtrics"),         desc: "Voice of Customer"       },
  { name: "1Password",         icon: toolIcon("1password"),         desc: "Executive Access"        },
  { name: "Cloudflare",        icon: toolIcon("cloudflare"),        desc: "Cyber Edge"              },
  { name: "PayPal",            icon: toolIcon("paypal"),            desc: "Payments"                },
  { name: "Google Chrome",     icon: toolIcon("googlechrome"),      desc: "Primary Browser"         },
  { name: "Firefox",           icon: toolIcon("firefoxbrowser"),    desc: "Alternate Browser"       },
  { name: "Spotify",           icon: toolIcon("spotify"),           desc: "Audio Briefs"            },
  { name: "Wikipedia",         icon: toolIcon("wikipedia"),         desc: "Market Context"          },
  { name: "Google Sheets",     icon: toolIcon("googlesheets"),      desc: "Board Models"            },
  { name: "Google Forms",      icon: toolIcon("googleforms"),       desc: "Pulse Surveys"           },
  { name: "YouTube",           icon: toolIcon("youtube"),           desc: "Market Streams"          },
];

const TEAM = [
  { id: 0,  name: "Sarah Chen",      photo: "15f8bd192fea76507a7fc13cbfa4e387", role: "CEO",              dept: "Executive",          username: "sarah.chen",      level: 0, parentId: null, orionPrincipal: true,  thread: null                   },
  { id: 1,  name: "Claire Ingress",  photo: "088caaef933372542c3ff77da503d664", role: "CSO / CFO",        dept: "Strategy & Finance", username: "claire.ingress",  level: 1, parentId: 0,    orionPrincipal: true,  thread: null                   },
  { id: 2,  name: "Andrew Taylor",   photo: "361b8f1b972d2654381cf907f053af78", role: "CRO / CISO",       dept: "Risk & Security",    username: "andrew.taylor",   level: 1, parentId: 0,    orionPrincipal: true,  thread: null                   },
  { id: 3,  name: "Dominic Collins", photo: "385095042b3ca610bf1ef7634391bf87", role: "COO",              dept: "Operations",         username: "dominic.collins", level: 1, parentId: 0,    orionPrincipal: true,  thread: null                   },
  { id: 4,  name: "Ava Lin",         photo: "0030ad213b893290b76597ac73e45a4f", role: "CTO",              dept: "Technology",         username: "ava.lin",         level: 2, parentId: 1,    orionPrincipal: false, thread: "Digital Transformation" },
  { id: 5,  name: "Priya Nair",      photo: "e41e914b2b2faa94e31df43ace91bf07", role: "CMO",              dept: "Marketing",          username: "priya.nair",      level: 2, parentId: 3,    orionPrincipal: false, thread: "Brand Strategy"         },
  { id: 6,  name: "James Okafor",    photo: "84de58083bf46610cbacdf0eb3e45a63", role: "Dir. Engineering", dept: "Technology",         username: "james.okafor",    level: 2, parentId: 1,    orionPrincipal: false, thread: "Engineering Roadmap"    },
  { id: 7,  name: "Lena Kovac",      photo: "5a5e91293b093290b76597ac73e45a1b", role: "Dir. Product",     dept: "Technology",         username: "lena.kovac",      level: 2, parentId: 1,    orionPrincipal: false, thread: "Product Planning"       },
  { id: 8,  name: "Tom Reyes",       photo: "4c144b4f471e6294e7eeeffa336d4367", role: "Dir. Finance",     dept: "Finance",            username: "tom.reyes",       level: 2, parentId: 1,    orionPrincipal: false, thread: "Budget Review"          },
  { id: 9,  name: "Nina Patel",      photo: "796de00c3bbc66548e53302eb3e45add", role: "Dir. Growth",      dept: "Marketing",          username: "nina.patel",      level: 2, parentId: 3,    orionPrincipal: false, thread: "Growth Strategy"        },
  { id: 10, name: "Chris Dolan",     photo: "353fd1a13b493290b76597ac73e45a0e", role: "Dir. Ops",         dept: "Operations",         username: "chris.dolan",     level: 2, parentId: 3,    orionPrincipal: false, thread: "Ops Efficiency"         },
  { id: 11, name: "Rachel Moore",   photo: "78b8a6073b52a610faa12e24c3e45a03",  role: "General Counsel",  dept: "Legal",              username: "rachel.moore",    level: 2, parentId: 2,    orionPrincipal: false, thread: "Regulatory Audit"       },
];

const NOVA_TRANSCRIPTS = {
  0: [
    { day: "Day 0", from: "user", time: "06:00", text: "NOVA, did you see the Bloomberg alert? Orion just closed a $2.1 billion Series D." },
    { day: "Day 0", from: "nova", time: "06:00", text: "Yes. Orion Financial has closed a $2.1 billion Series D funding round, making it one of the largest fintech raises of the year. $3.6 billion in Q4 revenue, 486% NNACV growth over four years, now operating across 14 markets. Alectri is down 3.2% in after-hours and 12.7% this quarter. This is structural — not a fluctuation." },
    { day: "Day 0", from: "user", time: "06:01", text: "Where are we actually losing ground?" },
    { day: "Day 0", from: "nova", time: "06:01", text: "Three critical gaps. Speed is the most visible — Orion is approving loans in 2.1 hours, we are at 18. Two of our anchor enterprise clients in payments have opened formal vendor reviews in the last 30 days — that is £480 million in annual contract value in active motion. And Verdant Advisory flagged us last week as a Tier 1 risk institution if we do not modernise lending infrastructure by year end." },
    { day: "Day 0", from: "user", time: "06:01", text: "What are our options and what do you recommend?" },
    { day: "Day 0", from: "nova", time: "06:02", text: "I have modelled four paths — acquire now, delay six months, partner, or build internally. The acquire now case carries a net present value of £73 million even with a £14 million DORA remediation reserve fully built in. The six month delay path deteriorates that to £42 million purely through competitive erosion. If you would like, I can prepare individual workstream briefs for Claire on financial modelling, Andrew on risk and compliance readiness, and Dominic on operational integration capacity — all tied to a single Orion Acquisition Strategic Portfolio Plan. Shall I go ahead?" },
    { day: "Day 0", from: "user", time: "06:02", text: "Yes — do it." },
    { day: "Day 0", from: "nova", time: "06:02", text: "The portfolio plan is being created now. Claire, Andrew, and Dominic will each receive their workstream brief this morning. Board review is in two weeks — all three closure positions will be consolidated and ready for you before the board meeting." },
    { day: "Day 3", from: "user", time: "14:00", text: "Andrew's early findings are flagging patching gaps and DORA compliance inconsistencies at Orion. I need to understand whether that changes the financial model or just integration sequencing." },
    { day: "Day 3", from: "nova", time: "14:02", text: "Both. I have already asked Claire to stress-test the base case NPV with a fourteen million pound remediation reserve, which brings it from eighty seven million down to seventy three million — still strongly positive. I have also asked Dominic to resequence integration milestones so that Andrew's remediation completion gates Tier One service cutover for payments and digital lending. The dependency is now explicit in both models and tracked in the portfolio." },
    { day: "Day 5", from: "user", time: "10:30", text: "Are we systematically underestimating Orion's trajectory? Their growth has been accelerating, not plateauing. I want to see the scenario where that acceleration continues." },
    { day: "Day 5", from: "nova", time: "10:32", text: "Claire's sensitivity model shows that if Orion sustains twenty eight percent growth rather than the base case twenty two percent, the NPV of a six month delay deteriorates by an additional thirty one million pounds over twenty four months. The bull case makes urgency considerably stronger than the base case already does. I have flagged this to Claire as a primary scenario, not a footnote, as you requested." },
    { day: "Day 8", from: "user", time: "16:00", text: "I have reviewed all three thread summaries. I need final closure briefs from Claire, Andrew, and Dominic by Day Nine. I want structured positions — advantages, disadvantages, risks, weight, and a clear recommendation. Not summaries. Decisions." },
    { day: "Day 8", from: "nova", time: "16:01", text: "Final closure briefs have been issued to Claire, Andrew, and Dominic. Each will deliver a structured ten point closure with full decision weight rationale by Day Nine. I will compile the synthesis and have it ready for your Day Ten review ahead of the board presentation." },
    { day: "Day 10", from: "user", time: "11:02", text: "I have read all three closure briefs. The analysis is deeply reasoned and consistent across Strategy, Risk, and Operations. The cost of inaction outweighs the risks of execution. Every risk Andrew identified is manageable and bounded. Every operational dependency Dominic flagged is within our control. Claire's numbers are unambiguous. We are proceeding with the acquisition." },
    { day: "Day 10", from: "nova", time: "11:06", text: "Decision recorded. The Orion Financial Acquisition Decision Programme portfolio has been updated. Execution phase goals are now active — Complete SPA Conditions Precedent, Execute DORA Remediation Programme to ninety percent compliance readiness, and Mobilise Day One Integration Actions. Six hiring requisitions are prepared for immediate posting. Board notification and scenario approval are ready for your presentation at nine hundred hours Thursday. Orion is Alectri Orion." },
    { day: "Day 10", from: "user", time: "15:00", text: "Nova can you walk us through the work across all three workstreams." },
    { day: "Day 10", from: "nova", time: "15:00", text: "Three workstreams. One portfolio. Ten days. Claire mapped four strategic paths across NPV, competitive erosion, and valuation. Four path financial comparison complete and fully costed." },
    { day: "Day 10", from: "user", time: "15:01", text: "I want to go to see that work live can you open the strategic planning workspace for us." },
    { day: "Day 10", from: "nova", time: "15:01", text: "Opening Strategic Planning Workspace. Nine active goals. Thirty prioritised planning items live. Acquire now at 73 million pounds NPV. Delay at 42 million pounds. Partner at 18 million pounds. Build internally at negative expected value." },
    { day: "Day 10", from: "user", time: "15:02", text: "Let us open the risk workspace and the compliance workspace so the board can see where we stand on both." },
    { day: "Day 10", from: "nova", time: "15:02", text: "Opening Risk Workspace. 19 top risks active across the estate. Net loss year to date 0.3 million pounds, contained and within tolerance. Zero KRI breaches. Risk posture is stable going into this decision. Opening Compliance Workspace. DORA EU Regulation 2022 slash 2554 at 100 percent compliance score. Zero high priority issues. Zero open compliance cases. The acquisition blocker is cleared." },
    { day: "Day 10", from: "user", time: "15:03", text: "Before we move to scenarios can you open the service operations workspace so the board can see our operational posture." },
    { day: "Day 10", from: "nova", time: "15:03", text: "Opening Service Operations Workspace. 139 services monitored across the estate. 74 classified most critical, including SAP Payroll and core payments infrastructure, all operational. Service availability at 99.3 percent over the last 12 months. Zero critical incidents. Integration-ready posture confirmed ahead of any day one cutover." },
    { day: "Day 10", from: "user", time: "15:04", text: "Good and I want the board to see our AI governance posture and the cybersecurity position before we move to scenarios. Nova can you bring those up." },
    { day: "Day 10", from: "nova", time: "15:04", text: "Opening AI Control Tower. AI systems under governance span Agentic, Generative, and Classic categories. Regulatory compliance confirmed across both authority documents, EU AI Act and NIST AI Risk Management Framework both fully compliant. Against our four AI strategic priorities, Elevate Business Growth and Foster Inclusive Culture are green. Empower Business Excellence with AI and the Orion Financial Acquisition Board Decision FY26 are amber, both active, both in motion. Opening Cybersecurity Executive Dashboard. Scan coverage at 83 percent against a 70 percent target, on track. Zero major security incidents. Security score at 67, stable since April 2. Thirty planning items. Nine goals. All connected. All costed. All live." },
    { day: "Day 10", from: "user", time: "15:05", text: "This is a strong brief. Now before we go to positions I want everyone in this room to see three scenarios side by side. Nova can you pull up the scenario comparison." },
    { day: "Day 10", from: "nova", time: "15:05", text: "Three scenarios. Current Plan, build or partner. No capital commitment. But Orion continues scaling into six new markets that are current Alectri strongholds. The 16-hour loan approval gap stays open. 480 million pounds in at-risk contract value stays at risk. This plan manages decline, it does not reverse it. Acquire in 6 Months. NPV drops from 73 million pounds to 42 million pounds through competitive erosion. Six planning items disappear from the portfolio, DORA Phase One, the talent sprint, the Board Decision Package, the Gap Roadmap, the Risk Toolkit, the SPA Sign-Off. Delay does not reduce risk. It increases it. Acquire Now. Three items unlock immediately, DORA Phase Two, Phase Three, AI-Driven Resource Management across both estates from day one. NPV 73 million pounds. Three year synergy value 98 million pounds. Every phase runs. Every owner activates." },
    { day: "Day 10", from: "user", time: "15:05", text: "Claire, what is your recommendation to this board." },
    { day: "Day 10", from: "user", time: "15:07", text: "Andrew, what is your position on the risk side of this decision." },
    { day: "Day 10", from: "user", time: "15:09", text: "Dominic, can we actually execute this at the pace the numbers require." },
    { day: "Day 10", from: "user", time: "15:11", text: "Three positions all aligned. NOVA, I want your recommendation and your vote." },
    { day: "Day 10", from: "nova", time: "15:11", text: "Acquire Orion Financial. Every function confirms — Strategy identifies structural competitive threat, Finance models 2.6 billion uplift, Risk finds no deal blockers, Legal clears in 30 days, Operations plans 120-day integration." },
    { day: "Day 10", from: "user", time: "15:16", text: "So guys. Ten days. Thirty planning items. Nine goals. Claire's £73 million strategic case. Andrew's risk framework with full AI governance across both estates. Dominic's week six execution plan. All connected. All costed. All live. Built by our best people, powered by ServiceNow AI agents, connected through the Data Fabric, orchestrated by NOVA. Six things destroyed by waiting. Three things unlocked by acting. The NPV gap between those two columns is £31 million. Every quarter of delay costs £480 million in Orion pipeline that never comes back. Ten days ago I was anxious. Today I am not. Because Claire built the case. Andrew built the safety net. Dominic built the execution plan. And NOVA connected all of it into one decision this board can act on right now. Today I am proud to announce that we are acquiring Orion Financial. Orion is not a competitor anymore. Orion is Alectri Orion NOW" }
  ],

  1: [
    { day: "Day 1", from: "nova", time: "09:00", text: "Claire, your mandate is to determine whether Orion's growth is structural and time-sensitive, and to model all four strategic paths — immediate acquisition, six month delay, partnership, and internal capability build — across NPV, competitive erosion, customer momentum, and valuation impact. The goal is to Determine the Optimal Strategic Response to Orion Threat and deliver a board-ready strategic options paper with a weighted acquisition recommendation." },
    { day: "Day 1", from: "user", time: "09:05", text: "Early indicators are consistent with structural growth driven by sustained technology investment in digital lending infrastructure — not a marketing spike. The key question is whether internal investment can close the capability gap in a commercially viable timeframe, and at what cost to competitive positioning while we build." },
    { day: "Day 1", from: "nova", time: "09:06", text: "Begin with competitive erosion curve modelling. Map how Alectri's enterprise market share and client momentum evolve under each path over twelve and twenty four months. The critical question Sarah has asked is whether delay creates a reversible gap or a compounding disadvantage — your scenarios need to answer that explicitly with numbers." },
    { day: "Day 1", from: "sarah", time: "09:07", text: "Claire, I need absolute clarity on one thing — is the gap we are seeing reversible if we wait, or does delay compound it? That distinction changes how I evaluate urgency entirely. Make sure your erosion curves answer that question directly." },
    { day: "Day 1", from: "user", time: "09:08", text: "Understood. Building erosion curves across all four paths with explicit inflection points showing where timing shifts the decision materially. I will show where the gap becomes structurally irreversible under each scenario." },
    { day: "Day 2", from: "nova", time: "10:00", text: "Andrew has confirmed patching gaps and DORA compliance inconsistencies at Orion with a remediation cost estimate of fourteen million pounds over eighteen weeks. Stress-test your base NPV with that reserve applied. Also factor in regulatory approval timelines — Legal is projecting fourteen to eighteen weeks for FCA and PRA change of control notification, which compresses the execution window." },
    { day: "Day 2", from: "user", time: "11:30", text: "Incorporating the fourteen million pound remediation reserve. Base case NPV moves from eighty seven million to seventy three million pounds but remains strongly positive. The six month delay path deteriorates to forty two million pounds when competitive erosion is applied — a thirty one million pound gap. That gap is widening faster than I initially modelled." },
    { day: "Day 3", from: "nova", time: "09:00", text: "Sarah has asked whether we are underestimating Orion's trajectory. Model the bull case explicitly — Orion sustaining twenty eight percent growth rather than the base case twenty two percent — as a primary scenario with full NPV sensitivity." },
    { day: "Day 3", from: "sarah", time: "09:10", text: "Claire, I need the bull case as a primary scenario I can present to the board — not buried in an appendix. If Orion accelerates further, I need to know what that does to the cost of delay in concrete numbers." },
    { day: "Day 3", from: "user", time: "10:15", text: "Bull case at twenty eight percent Orion growth deteriorates the delay path NPV by an additional thirty one million pounds over twenty four months on top of the base case erosion. At that trajectory, inaction becomes the highest risk choice on the table." },
    { day: "Day 4", from: "nova", time: "09:30", text: "Tom Reyes has completed a cross-check of Orion's Q3 actuals and found an anomaly in their deferred revenue line — approximately three point two million pounds of accelerated recognition. Assess whether this affects revenue quality assumptions in your valuation before finalising the NPV." },
    { day: "Day 4", from: "user", time: "11:00", text: "The deferred revenue anomaly represents three point two million pounds of accelerated recognition in Q3. It appears isolated and not systemic. Adjusting valuation conservatively downward by five million pounds. Final NPV remains at seventy three million pounds — well within acceptable range and the decision rationale is unchanged." },
    { day: "Day 6", from: "nova", time: "14:00", text: "Dominic has produced a two scenario capacity model for integration. The constrained scenario — without the two additional operations leads — flags a capacity risk at week six of parallel running where incident response on Tier One digital lending degrades from one hour to between four and six hours. How does that timeline risk affect your financial assumptions?" },
    { day: "Day 6", from: "sarah", time: "14:30", text: "Claire, I want the constrained operations scenario fully priced into the model. I am not approving a number that assumes perfect execution. Show me what the decision looks like if week six goes wrong." },
    { day: "Day 6", from: "user", time: "15:30", text: "Constrained scenario delays year one synergies by one quarter — approximately eight million pounds of impact. Revised model explicitly reflects this dependency. The acquire now decision remains strongly positive even in the downside scenario. The four path comparison is now complete — acquire now at seventy three million pounds, delay six months at forty two million pounds, partner at eighteen million pounds, build internally at negative expected value." },
    { day: "Day 10", from: "user", time: "15:05", text: "Acquire now. The numbers hold even in the downside scenario. Every quarter of delay compounds the gap at an accelerating rate. My recommendation is proceed with immediate acquisition." },
    { day: "Day 10", from: "user", time: "15:12", text: "FINAL CLOSURE — CSO AND CFO POSITION. Point one — Strategic Urgency: Orion's growth is structural and compounding. Every quarter of delay widens the gap at an accelerating rate. Urgency weight: high. Point two — Base NPV Immediate Acquisition: seventy three million pounds post remediation reserve, adjusted for deferred revenue anomaly. Point three — NPV Delay Six Months: forty two million pounds — a thirty one million pound deterioration driven by competitive erosion. Point four — NPV Internal Build: negative expected value over twenty four months. Point five — Revenue Quality: deferred revenue anomaly is isolated at three point two million pounds, four percent of revenue base. Adjusted valuation is defensible. Point six — Synergy Value: year one synergies of twenty two million pounds in digital lending cross-sell, eleven million pounds in operational consolidation. Three year total: ninety eight million pounds. Point seven — Integration Cost Risk: constrained operations scenario delays year one synergies by one quarter — eight million pound impact, mitigated by Day One pre-hiring. Point eight — Remediation Reserve: fourteen million pounds is conservative and appropriate. Point nine — Key Advantage: immediate acquisition eliminates competitive erosion as a compounding risk and secures digital lending capability that cannot be replicated internally within a commercially viable timeframe. Point ten — Key Disadvantage: execution is dependent on operations hiring and DORA remediation completing on schedule. Residual risk is manageable with proper governance. RECOMMENDATION: Proceed with immediate acquisition." }
  ],

  2: [
    { day: "Day 1", from: "nova", time: "09:02", text: "Andrew, your mandate covers two goals — Establish Risk and DORA Compliance Readiness, and Assess Legal and Contractual Implications of the Orion Acquisition. On risk, assess Orion's security posture across three categories: inherent risks in their current environment, risks that emerge during integration, and risks that escalate if acquisition is delayed. On legal, confirm no regulatory filing requirement blocks the acquisition timeline, confirm the SPA structure covers all identified risks, and resolve contractual security obligations with two flagged Tier One vendors. The critical distinction for Sarah is whether risk is a reason to pause or a reason to accelerate." },
    { day: "Day 1", from: "user", time: "09:06", text: "Initial assessment using the Risk Workspace and AI Control Tower is underway. Early findings indicate gaps in vulnerability visibility and inconsistent patching practices across Orion's environment. Orion is a cloud native, API first fintech operating AI powered credit decisioning across fourteen markets — the moment we acquire them, their models, automated workflows, and third party data integrations enter our regulatory perimeter. The AI Control Tower is giving us the governance framework to map and assess that estate before we commit to anything." },
    { day: "Day 1", from: "nova", time: "09:07", text: "Categorise risks into immediate, transitional, and latent. Map each to remediation timelines and cost impact so Claire can incorporate risk-adjusted assumptions into the financial model and Dominic can sequence integration gates accordingly. For legal, begin SPA structure review and confirm regulatory filing timelines with Rachel Moore." },
    { day: "Day 1", from: "sarah", time: "09:08", text: "Andrew, one question above all others — does delay increase our risk exposure or does it give us time to reduce it? That answer changes everything about timing." },
    { day: "Day 1", from: "user", time: "09:11", text: "Delay does not reduce risk. Orion's attack surface grows as they scale into additional markets. Inheriting a larger, more complex AI estate later is the worse outcome. I will incorporate time-based escalation modelling to make this explicit." },
    { day: "Day 2", from: "nova", time: "10:00", text: "Findings confirmed: patching gaps, inconsistent compliance posture, visibility limitations in three infrastructure segments. Quantify remediation cost and timeline so Claire can stress-test NPV and Dominic can sequence integration milestones around your phases." },
    { day: "Day 2", from: "user", time: "14:00", text: "Remediation cost estimated at fourteen million pounds across eighteen weeks. Three phases: Phase One — critical vulnerability closure across batch processing layer and T24 integration interfaces, weeks one to six. Phase Two — DORA policy compliance remediation and ICT risk documentation, weeks seven to twelve. Phase Three — full visibility tooling deployment across both estates, weeks thirteen to eighteen. Alectri is currently at seventy eight percent DORA readiness against a ninety percent regulatory floor. The eighteen week programme gets us to full compliance readiness." },
    { day: "Day 3", from: "nova", time: "09:30", text: "Dominic is sequencing integration milestones around your remediation phases. Tier One service cutover — payments and digital lending — will be gated behind your Phase Two completion at week twelve. Confirm whether that gate is realistic and whether any slippage risk needs to be flagged to Claire's financial model." },
    { day: "Day 3", from: "sarah", time: "10:00", text: "Andrew, I need a number. If we proceed and something goes wrong in the security layer during integration, what is the worst case financial exposure under DORA?" },
    { day: "Day 3", from: "user", time: "11:30", text: "Worst case financial exposure under the current DORA framework if a residual vulnerability is exploited during integration: twenty two million pounds in regulatory fines and remediation costs. Probability assessed at eight percent under the phased plan with remediation gates in place. Expected loss: one point eight million pounds — well within board risk tolerance. The AI Control Tower has given us full visibility of Orion's AI model estate, automated workflow boundaries, and third party data flows so we know precisely what we are taking on and precisely what the remediation plan addresses." },
    { day: "Day 5", from: "nova", time: "11:00", text: "Claire's model has absorbed the fourteen million pound remediation reserve. Dominic has confirmed the Phase Two gate at week twelve. Is there any risk category not yet reflected in either model?" },
    { day: "Day 5", from: "user", time: "13:30", text: "One residual item — two of Orion's critical Tier One vendors have opaque contractual security obligations that have not been fully assessed. I am flagging these for Rachel Moore to include as conditions precedent in the SPA. Both vendors process significant Orion digital lending volume and their obligations must be resolved before deal close." },
    { day: "Day 7", from: "nova", time: "10:00", text: "Rachel Moore has confirmed the two vendor security obligations will be included as conditions precedent in the SPA. Confirm no regulatory filing requirement blocks the acquisition timeline — FCA and PRA change of control notification is the key question." },
    { day: "Day 7", from: "sarah", time: "10:30", text: "Andrew, final question before I read your closure brief — is there any risk scenario in your assessment that you consider genuinely unmanageable, or is everything in the category of difficult but controllable?" },
    { day: "Day 7", from: "user", time: "12:00", text: "Everything I have found is difficult but controllable. FCA and PRA change of control notification confirmed — standard sixty day filing window, no merger control filing required below the deal threshold. No regulatory blocker to board approval and May close. The SPA structure covers all identified risks. The two vendor conditions precedent are in legal review. The phased remediation plan with integration gates is the correct risk management structure. There is no scenario I would classify as unmanageable." },
    { day: "Day 10", from: "user", time: "15:07", text: "Acquire now. Every risk I identified is manageable and bounded. Delay means inheriting a larger, more complex AI estate in six months than we would today. The phased plan with remediation gates protects production systems throughout. My recommendation is proceed." },
    { day: "Day 10", from: "user", time: "15:13", text: "FINAL CLOSURE — CRO AND CISO POSITION. Point one — Risk Classification: all identified risks fall into the manageable category. No unmanageable risk scenarios identified. Point two — Immediate Risks: patching gaps and visibility limitations in three infrastructure segments. Remediation cost fourteen million pounds over eighteen weeks. Point three — Transitional Risks: integration phase exposure during parallel running, mitigated by phased cutover with remediation gates. Point four — Latent Risks: two Tier One vendor security obligations addressed through SPA conditions precedent. Point five — Delay Risk: acquiring Orion at a later stage means inheriting a larger, more complex AI powered attack surface operating across more markets. Delay increases risk, it does not reduce it. Point six — Worst Case Exposure: twenty two million pounds under DORA framework. Probability eight percent under phased plan. Expected loss one point eight million pounds — within acceptable tolerance. Point seven — DORA Compliance: Alectri at seventy eight percent readiness. Eighteen week programme achieves full compliance. Regulatory sign-off pathway is clear. Point eight — AI Governance: the ServiceNow AI Control Tower has mapped and assessed Orion's full AI model estate, automated decisioning workflows, and third party data integrations. We know precisely what enters our regulatory perimeter and precisely what the remediation plan addresses. Point nine — Key Advantage: phased integration with remediation gates means production systems are never exposed to uncleared vulnerabilities. Risk is bounded by design. Point ten — Key Disadvantage: the eighteen week remediation programme is on the critical path. Any slippage delays Tier One service cutover and compresses synergy realisation. RECOMMENDATION: Proceed with acquisition. Risk posture is manageable and the phased plan provides appropriate control." }
  ],

  3: [
    { day: "Day 1", from: "nova", time: "09:03", text: "Dominic, your mandate is to Validate Integration Execution Capacity and Contain Operational Cost Risk. Assess operational readiness for Orion integration across three dimensions: service continuity and tier classification, dependency sequencing aligned with Andrew's remediation phases, and workforce capacity requirements. The key question is whether Alectri's operations can absorb integration without disruption to Tier One critical services — payments and digital lending." },
    { day: "Day 1", from: "user", time: "09:07", text: "Initial CMDB analysis shows partial system alignment between both estates. We can absorb the integration if resourced correctly and sequenced carefully. The critical constraint is Tier One service continuity — any disruption to payments or digital lending during integration would be disproportionately damaging to client trust and commercial momentum." },
    { day: "Day 1", from: "nova", time: "09:08", text: "Define service tiers explicitly and map all dependencies against those tiers. Identify which services can tolerate disruption windows and which cannot. Quantify best case and worst case disruption scenarios with and without full resourcing." },
    { day: "Day 1", from: "sarah", time: "09:09", text: "Dominic, I need the honest picture on worst case disruption for critical services. A payments outage of any duration would be disproportionately damaging. Give me the constrained scenario, not just the optimistic one." },
    { day: "Day 1", from: "user", time: "09:12", text: "Service tiers defined. Tier One — payments and digital lending — zero tolerance for downtime, will not be touched until integration maturity and security posture are both established. Tier Two — customer portal — can tolerate a four hour maintenance window. Tier Three — back office systems — flexible. Parallel running of both environments begins at week six and continues until Tier One cutover at week twenty." },
    { day: "Day 2", from: "nova", time: "11:30", text: "Andrew has confirmed that his Phase Two remediation completion at week twelve gates Tier One service cutover. Build that as an explicit milestone in your integration schedule. Also model capacity requirements during the parallel running overlap period beginning at week six — that is where the resource pressure concentrates." },
    { day: "Day 3", from: "user", time: "09:30", text: "Two capacity scenarios modelled. Fully resourced — with two additional operations leads hired before week six — all integration phases are green across the entire twenty week programme. Constrained — without those hires — capacity falls below threshold at week six when parallel running of both environments begins, and incident response on Tier One services degrades from one hour to between four and six hours. Client visibility for any digital lending disruption at that point would be high." },
    { day: "Day 4", from: "nova", time: "10:00", text: "Andrew's Phase Two gate starts at week twelve — two weeks after your capacity risk window at week six. What is the minimum hiring lead time to ensure the buffer holds and the constrained scenario is avoided entirely?" },
    { day: "Day 4", from: "sarah", time: "10:30", text: "Dominic, walk me through week six specifically. What breaks, how visible is it to clients, and what is the precise action that prevents it?" },
    { day: "Day 4", from: "user", time: "11:00", text: "At week six we begin parallel running both the Alectri and Orion environments simultaneously. Without the two operations leads, the team cannot manage concurrent incident response across both platforms. Any Orion side incident during that window takes four to six hours to resolve rather than one. For digital lending — where Orion's clients have a two point one hour approval time expectation — that is a commercially unacceptable degradation. The action that prevents it entirely is posting the two operations lead requisitions on Day One of acquisition confirmation. Minimum hiring lead time from posting to onboarding is six weeks. Specifications are already drafted." },
    { day: "Day 5", from: "nova", time: "10:00", text: "Confirm minimum hiring lead time from posting to Day One availability, and confirm whether specifications are ready for immediate posting upon board decision confirmation." },
    { day: "Day 5", from: "user", time: "11:00", text: "Six weeks minimum from posting to Day One availability. Two operations leads and four technology leads — six requisitions total. All specifications are drafted and ready for immediate posting upon board confirmation. The week six capacity cliff is entirely within our control. It is a function of hiring speed, nothing else." },
    { day: "Day 6", from: "nova", time: "10:30", text: "Parallel environment running costs are confirmed at three point six million pounds over six months with an additional four hundred and twenty thousand pounds in contractor overhead. These figures have been passed to Claire as integration cost inputs. Are there any further operational costs not yet reflected in the financial model?" },
    { day: "Day 6", from: "user", time: "12:00", text: "No further costs. All operational inputs are now in Claire's model. One tail risk to flag: if Andrew's remediation extends beyond eighteen weeks, parallel running continues at six hundred thousand pounds per additional month. I have flagged this to Claire as a tail risk scenario. The integration programme has been logged in the portfolio — Orion Financial Integration Programme, one hundred and twenty day execution plan, five workstreams: Technology Integration, DORA Remediation, Operations Stabilisation, Talent Acquisition, and Customer Migration." },
    { day: "Day 10", from: "user", time: "15:09", text: "Acquire now. Tier One services, payments and digital lending, are protected until week twenty. The week six capacity risk is entirely a function of hiring speed. Post the six requisitions today and it disappears completely. My recommendation is proceed. Start hiring today." },
    { day: "Day 10", from: "user", time: "15:14", text: "FINAL CLOSURE — COO POSITION. Point one — Operational Feasibility: integration is operationally feasible under the phased plan. Service tiering protects Tier One throughout the entire programme. Point two — Capacity Model: fully resourced scenario is green across all phases. Critical action: post two operations lead and four technology lead requisitions immediately upon decision confirmation. Point three — Week Six Risk: constrained scenario turns red at week six. This is the most controllable risk in the entire integration — it is entirely a function of hiring speed. Point four — Client Exposure: without resourcing, incident response time during parallel running rises from one hour to four to six hours. Client visibility for digital lending disruption is high. Point five — Remediation Gate: Andrew's Phase Two gate at week twelve adds six weeks before Tier One cutover but eliminates the scenario of inheriting live vulnerabilities into production payments and digital lending systems. The cost is justified. Point six — Parallel Running Costs: three point six million pounds over six months plus four hundred and twenty thousand pounds contractor overhead. Tail risk: six hundred thousand pounds per additional month if remediation extends. All figures confirmed in Claire's model. Point seven — Tier One Protection: payments and digital lending untouched until week twenty, when integration maturity and security posture are both fully established. Zero downtime. Guaranteed. Point eight — Key Advantage: phased integration with remediation gates is operationally conservative by design. Disruption scenarios are bounded, not open-ended. Point nine — Key Disadvantage: execution is dependent on two external factors — hiring completion by week six and Andrew's remediation schedule. Both are on the critical path and require active Day One governance. Point ten — RECOMMENDATION: Proceed with acquisition. Operational risk is bounded and entirely contingent on decisions within our control. The week six capacity cliff is preventable. Start hiring today." }
  ],

  4:  [ { day: "Day 2", from: "nova", time: "09:00", thread: "Digital Transformation", text: "Ava, this thread covers the Digital Transformation programme. Your mandate is to assess Alectri's internal technology modernisation roadmap and identify any dependencies on the strategic decisions currently in progress at the executive level. Pay particular attention to platform readiness for potential integration workloads." } ],
  5:  [ { day: "Day 2", from: "nova", time: "09:00", thread: "Brand Strategy", text: "Priya, this thread covers Brand Strategy. Your mandate is to define Alectri's market positioning for the next twenty four months and align it with the product and commercial roadmap. Factor in the possibility of a significant strategic announcement affecting Alectri's competitive identity in enterprise financial services." } ],
  6:  [ { day: "Day 2", from: "nova", time: "09:00", thread: "Engineering Roadmap", text: "James, this thread covers the Engineering Roadmap review. Your mandate is to assess current sprint capacity, technical debt prioritisation, and resource allocation for Q3 and Q4. Identify any capacity constraints that would affect the ability to absorb significant integration engineering workload in parallel with existing commitments." } ],
  7:  [ { day: "Day 2", from: "nova", time: "09:00", thread: "Product Planning", text: "Lena, this thread covers Product Planning. Your mandate is to review the product roadmap against current market signals and identify capability gaps that may require accelerated investment, strategic partnership, or external capability acquisition to close within a commercially viable timeframe." } ],
  8:  [ { day: "Day 2", from: "nova", time: "09:00", thread: "Budget Review", text: "Tom, this thread covers the Annual Budget Review. Your mandate is to validate departmental budget allocations against strategic priorities and flag any material variances. Additionally, cross-check Orion Financial Q3 actuals for revenue quality — specifically deferred revenue treatment — and report findings to Claire Ingress." } ],
  9:  [ { day: "Day 2", from: "nova", time: "09:00", thread: "Growth Strategy", text: "Nina, this thread covers Growth Strategy. Your mandate is to model customer acquisition scenarios for the next four quarters across the enterprise digital lending and embedded payments segments, and align projections with the commercial plan. Factor in competitive dynamics in the enterprise segment when building your assumptions." } ],
  10: [ { day: "Day 2", from: "nova", time: "09:00", thread: "Ops Efficiency", text: "Chris, this thread covers Operations Efficiency. Your mandate is to identify process optimisation opportunities and model the cost-saving impact of proposed initiatives. Also confirm parallel environment running cost estimates for six months — these are required as integration cost inputs for the financial modelling workstream." } ],
  11: [ { day: "Day 2", from: "nova", time: "09:00", thread: "Regulatory Audit", text: "Rachel, this thread covers the Regulatory Audit programme. Your mandate is to assess Alectri's compliance posture across all active regulatory frameworks and flag any gaps requiring remediation. Additionally, confirm FCA and PRA change of control filing timelines for a potential acquisition, and review SPA structure to ensure all identified acquisition risks and contractual security obligations for two flagged Tier One vendors are addressed as conditions precedent before deal close." } ],
};


const STOCK_DATA = [
  { month: "Jan", val: 142 }, { month: "Feb", val: 158 },
  { month: "Mar", val: 151 }, { month: "Apr", val: 173 },
  { month: "May", val: 169 }, { month: "Jun", val: 184 },
  { month: "Jul", val: 191 }, { month: "Aug", val: 178 },
  { month: "Sep", val: 203 }, { month: "Oct", val: 218 },
  { month: "Nov", val: 211 }, { month: "Dec", val: 229 },
];

const minStock = Math.min(...STOCK_DATA.map(d => d.val));
const maxStock = Math.max(...STOCK_DATA.map(d => d.val));

// ─────────────────────────────────────────────────────────────────────────────
// BUSINESS MAP — D3 + TopoJSON (identical to HTML page 1)
// ─────────────────────────────────────────────────────────────────────────────

const MAP_OFFICES = [
  { city: "Singapore HQ",  sub: "Corporate Banking",             lon: 103.82, lat:   1.35 },
  { city: "London",        sub: "Asset & Wealth Mgmt", lon:  -0.12, lat:  51.50 },
  { city: "New York",      sub: "Corp Banking",         lon: -74.00, lat:  40.71 },
  { city: "Dubai",         sub: "Retail Banking",               lon:  55.27, lat:  25.20 },
  { city: "Sydney",        sub: "Retail Banking",    lon: 151.21, lat: -33.87 },
  { city: "Washington DC", sub: "Investment Banking",           lon: -77.04, lat:  38.90 },
  { city: "Boston",        sub: "Investment Banking",               lon: -71.06, lat:  42.36 },
  { city: "Chicago",       sub: "Payments & Digital Banking",           lon: -87.63, lat:  41.88 },
  { city: "San Francisco", sub: "Wealth Management",       lon:-122.42, lat:  37.77 },
];

const MAP_CONNECTIONS = [
  [0, 1], [0, 3], [0, 4],
  [1, 2], [2, 5], [2, 6], [2, 7], [2, 8],
];

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
    const s = document.createElement("script");
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function BusinessMapD3() {
  const containerRef = useRef(null);
  const svgRef       = useRef(null);
  const builtRef     = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function build() {
      // Load D3 v7 and TopoJSON from CDN
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js");
      await loadScript("https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js");

      if (cancelled || builtRef.current) return;
      builtRef.current = true;

      const d3       = window.d3;
      const topojson = window.topojson;
      const container = containerRef.current;
      if (!container) return;

      const W = container.clientWidth  || 900;
      const H = container.clientHeight || 500;

      const svg = d3.select(svgRef.current)
        .attr("viewBox", `0 0 ${W} ${H}`)
        .attr("width",  "100%")
        .attr("height", "100%");

      svg.selectAll("*").remove();

      // ── Defs: ocean gradient + glow filter ──────────────────────────────────
      const defs = svg.append("defs");

      const oceanGrad = defs.append("radialGradient")
        .attr("id", "ocean2").attr("cx", "50%").attr("cy", "45%").attr("r", "70%");
      oceanGrad.append("stop").attr("offset", "0%")  .attr("stop-color", "#062830");
      oceanGrad.append("stop").attr("offset", "100%").attr("stop-color", "#020d10");

      const filter = defs.append("filter").attr("id", "pglow");
      filter.append("feGaussianBlur").attr("stdDeviation", "2.5").attr("result", "b");
      const merge = filter.append("feMerge");
      merge.append("feMergeNode").attr("in", "b");
      merge.append("feMergeNode").attr("in", "SourceGraphic");

      // ── Ocean background ────────────────────────────────────────────────────
      svg.append("rect").attr("width", W).attr("height", H).attr("fill", "url(#ocean2)");

      // ── Projection ──────────────────────────────────────────────────────────
      const projection = d3.geoNaturalEarth1()
        .scale(W / 6.2)
        .translate([W / 2, H / 2]);

      const pathGen = d3.geoPath().projection(projection);

      // ── Graticule grid ──────────────────────────────────────────────────────
      svg.append("path")
        .datum(d3.geoGraticule()())
        .attr("d",            pathGen)
        .attr("fill",         "none")
        .attr("stroke",       "rgba(0,229,255,0.04)")
        .attr("stroke-width", "0.5");

      // ── World topology ──────────────────────────────────────────────────────
      const world = await fetch(
        "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
      ).then(r => r.json());

      if (cancelled) return;

      // Country fills
      svg.append("g")
        .selectAll("path")
        .data(topojson.feature(world, world.objects.countries).features)
        .join("path")
        .attr("d",            pathGen)
        .attr("fill",         "#0c3035")
        .attr("stroke",       "rgba(0,229,255,0.13)")
        .attr("stroke-width", "0.5");

      // Country borders
      svg.append("path")
        .datum(topojson.mesh(world, world.objects.countries, (a, b) => a !== b))
        .attr("d",            pathGen)
        .attr("fill",         "none")
        .attr("stroke",       "rgba(0,229,255,0.07)")
        .attr("stroke-width", "0.4");

      // ── Project office coordinates ──────────────────────────────────────────
      const pins = MAP_OFFICES.map(o => ({ ...o, px: projection([o.lon, o.lat]) }));

      // ── Dashed connection lines ─────────────────────────────────────────────
      const connG = svg.append("g");
      MAP_CONNECTIONS.forEach(([ai, bi]) => {
        const a = pins[ai], b = pins[bi];
        if (!a.px || !b.px) return;
        connG.append("path")
          .datum({ type: "LineString", coordinates: [[a.lon, a.lat], [b.lon, b.lat]] })
          .attr("d",                d3.geoPath().projection(projection))
          .attr("fill",             "none")
          .attr("stroke",           "rgba(0,229,255,0.2)")
          .attr("stroke-width",     "0.8")
          .attr("stroke-dasharray", "4 5");
      });

      // ── Office pins with animated pulse rings + label boxes ─────────────────
      pins.forEach((o, i) => {
        if (!o.px) return;
        const [x, y] = o.px;

        const g = svg.append("g")
          .attr("transform", `translate(${x},${y})`)
          .style("cursor", "pointer");

        // Animated pulse ring
        const pulse = g.append("circle")
          .attr("r",            8)
          .attr("fill",         "rgba(175,255,116,0.05)")
          .attr("stroke",       "rgba(175,255,116,0.25)")
          .attr("stroke-width", "1");

        pulse.append("animate")
          .attr("attributeName", "r")
          .attr("values",        "6;16;6")
          .attr("dur",           "3s")
          .attr("repeatCount",   "indefinite")
          .attr("begin",         `${i * 0.35}s`);

        pulse.append("animate")
          .attr("attributeName", "opacity")
          .attr("values",        ".5;0;.5")
          .attr("dur",           "3s")
          .attr("repeatCount",   "indefinite")
          .attr("begin",         `${i * 0.35}s`);

        // Solid green dot
        g.append("circle")
          .attr("r",            4.5)
          .attr("fill",         "#afff74")
          .attr("stroke",       "#020d10")
          .attr("stroke-width", "1.5")
          .attr("filter",       "url(#pglow)");

        // Label tooltip — auto-flip when near right or top edge
        const bW = Math.max(o.city.length, o.sub.length) * 5.8 + 18;
        const bH = 28;
        let bx =  9, by = -bH - 5;
        if (x + bx + bW > W - 10) bx = -bW - 9;
        if (y + by       <      8) by = 8;

        const lg = g.append("g").attr("transform", `translate(${bx},${by})`);

        lg.append("rect")
          .attr("width",        bW)
          .attr("height",       bH)
          .attr("rx",           "3")
          .attr("fill",         "rgba(8,36,38,0.95)")
          .attr("stroke",       "rgba(175,255,116,0.4)")
          .attr("stroke-width", "0.8");

        lg.append("text")
          .attr("x",                8)
          .attr("y",                11)
          .attr("fill",             "#afff74")
          .attr("font-size",        "7.5")
          .attr("font-family",      "DM Mono,monospace")
          .attr("font-weight",      "700")
          .attr("dominant-baseline","middle")
          .text(o.city);

        lg.append("text")
          .attr("x",                8)
          .attr("y",                21)
          .attr("fill",             "rgba(175,255,116,0.55)")
          .attr("font-size",        "6")
          .attr("font-family",      "DM Mono,monospace")
          .attr("dominant-baseline","middle")
          .text(o.sub);
      });
    }

    build().catch(console.error);
    return () => { cancelled = true; };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width:      "100%",
        height:     "100%",
        background: "#020d10",
        position:   "relative",
        overflow:   "hidden",
      }}
    >
      <svg ref={svgRef} style={{ display: "block", width: "100%", height: "100%" }} />

      {/* Legend — identical to HTML page 1 */}
      <div style={{
        position:      "absolute",
        bottom:        16,
        left:          16,
        background:    "rgba(5,15,18,0.9)",
        border:        "1px solid rgba(0,229,255,0.1)",
        borderRadius:  8,
        padding:       "10px 14px",
        display:       "flex",
        flexDirection: "column",
        gap:           5,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "DM Mono,monospace", fontSize: 11, color: "#6a9aaa" }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#afff74", flexShrink: 0 }} />
          Office location
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "DM Mono,monospace", fontSize: 11, color: "#6a9aaa" }}>
          <div style={{ width: 14, height: 1, borderTop: "1px dashed rgba(0,229,255,0.4)", flexShrink: 0 }} />
          Connection
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SHARED HELPERS
// ─────────────────────────────────────────────────────────────────────────────

const searchInputStyle = {
  background: "rgba(0,0,0,0)", border: "none", outline: "none",
  color: "inherit", width: "100%", fontSize: "15px",
};

function initialsAvatar(name) {
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='30' fill='%230a1a2a'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%2300e5ff' font-size='18' font-family='monospace'%3E${initials}%3C/text%3E%3C/svg%3E`;
}

function toolBadgeIcon(name) {
  const initials = name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 72'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230f2d30'/%3E%3Cstop offset='100%25' stop-color='%23051a1c'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='4' y='4' width='64' height='64' rx='18' fill='url(%23g)' stroke='%2300e5ff' stroke-opacity='0.35'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%2300e5ff' font-size='22' font-family='monospace'%3E${initials}%3C/text%3E%3C/svg%3E`;
}

function SnImg({ username, name, className, photo }) {
  const isSysId = typeof photo === "string" && photo.length === 32;
  const [src, setSrc] = useState(isSysId ? `/${photo}.iix` : initialsAvatar(name));
  return (
    <img className={className} src={src} alt={name}
      onError={() => { if (isSysId) setSrc(initialsAvatar(name)); }} />
  );
}

function ToolIcon({ name, icon }) {
  const [src, setSrc] = useState(icon || toolBadgeIcon(name));
  return (
    <img src={src} alt={name} className="ceo-tool-card__icon"
      onError={() => setSrc(toolBadgeIcon(name))} />
  );
}

function ArcNode({ member, style, active, onClick, onNova, size = "dir", label }) {
  const sizeClass =
    size === "ceo"       ? " arc-node--ceo"      :
    size === "principal" ? " arc-node--principal" :
                           " arc-node--dir";
  return (
// REPLACE WITH:
<div
  className={`arc-node${sizeClass}${active ? " active" : ""}${member.orionPrincipal ? " arc-node--orion" : ""}`}
  style={{ position: "absolute", display: 'flex', flexDirection: 'column', alignItems: 'center', ...style }}
  onClick={onClick}
>
      <div className="arc-node__glow" />
      <SnImg username={member.username} name={member.name} className="arc-node__img" photo={member.photo} />
     
<div className="arc-node__label" style={{ textAlign: 'center', marginTop: 8, marginLeft: 0 }}>
        <div className="arc-node__name">{member.name}</div>
        <div className="arc-node__role">{member.role}</div>
        {label && <div className="arc-node__dept">{label}</div>}
      </div>
      {active && (
        <div className="arc-node__popup" onClick={e => e.stopPropagation()}>
          <button className="ceo-org__popup-btn" onClick={onNova}>✦ NOVA Thread</button>
          <button className="ceo-org__popup-btn">📞 Call</button>
          <button className="ceo-org__popup-btn">💬 Msg</button>
        </div>
      )}
    </div>
  );
}

const SN_BASE = "https://demoalectriallwfzu137645.service-now.com";

const NT_COLORS = {
  nova:    "#00c0e8",
  sarah:   "#e8b84b",
  claire:  "#5b9fe0",
  andrew:  "#e05b6a",
  dominic: "#52c49a",
  agent:   "#9b6fe8",
  default: "#4a7090",
};

const NT_IMG = {
  nova:    `${SN_BASE}/579c30870f3f7ad012b216d300d1b219.iix`,
  sarah:   `${SN_BASE}/15f8bd192fea76507a7fc13cbfa4e387.iix`,
  claire:  `${SN_BASE}/088caaef933372542c3ff77da503d664.iix`,
  andrew:  `${SN_BASE}/361b8f1b972d2654381cf907f053af78.iix`,
  dominic: `${SN_BASE}/385095042b3ca610bf1ef7634391bf87.iix`,
  agent:   null,
};

const NT_R = 26; // single radius variable for all nodemap nodes

// ── NT Graph data for the full Orion Acquisition nodemap ─────────────────────
const NT_GRAPH_FULL = {
  nodes: [
    { id:"sarah",         label:"Sarah",   sub:"CEO",          color:NT_COLORS.sarah,   imgKey:"sarah",   col:0, row:0 },
    { id:"nova_1",        label:"NOVA",    sub:"Now Assist",   color:NT_COLORS.nova,    imgKey:"nova",    col:1, row:0 },
    { id:"claire",        label:"Claire",  sub:"CSO/CFO",      color:NT_COLORS.claire,  imgKey:"claire",  col:2, row:0 },
    { id:"andrew",        label:"Andrew",  sub:"CRO/CISO",     color:NT_COLORS.andrew,  imgKey:"andrew",  col:2, row:1 },
    { id:"dominic",       label:"Dominic", sub:"COO",          color:NT_COLORS.dominic, imgKey:"dominic", col:2, row:2 },
    { id:"agent_npv",     label:"Agent",   sub:"NPV",          color:NT_COLORS.agent,   imgKey:"agent",   col:3, row:0 },
    { id:"agent_erosion", label:"Agent",   sub:"Erosion",      color:NT_COLORS.agent,   imgKey:"agent",   col:3, row:1 },
    { id:"agent_rev",     label:"Agent",   sub:"Revenue QA",   color:NT_COLORS.agent,   imgKey:"agent",   col:3, row:2 },
    { id:"agent_dora",    label:"Agent",   sub:"DORA",         color:"#e06a7a",          imgKey:"agent",   col:3, row:3 },
    { id:"agent_legal",   label:"Agent",   sub:"Legal/SPA",    color:"#e06a7a",          imgKey:"agent",   col:3, row:4 },
    { id:"agent_cap",     label:"Agent",   sub:"Capacity",     color:NT_COLORS.dominic, imgKey:"agent",   col:3, row:5 },
    { id:"nova_2",        label:"NOVA",    sub:"Synthesis",    color:NT_COLORS.nova,    imgKey:"nova",    col:4, row:0 },
  ],
  edges: [
    { source:"sarah",         target:"nova_1",        color:NT_COLORS.sarah,   type:"forward"    },
    { source:"nova_1",        target:"claire",         color:NT_COLORS.claire,  type:"forward"    },
    { source:"nova_1",        target:"andrew",         color:NT_COLORS.andrew,  type:"forward"    },
    { source:"nova_1",        target:"dominic",        color:NT_COLORS.dominic, type:"forward"    },
    { source:"claire",        target:"agent_npv",      color:NT_COLORS.agent,   type:"forward"    },
    { source:"claire",        target:"agent_erosion",  color:NT_COLORS.agent,   type:"forward"    },
    { source:"claire",        target:"agent_rev",      color:NT_COLORS.agent,   type:"forward"    },
    { source:"andrew",        target:"agent_dora",     color:"#e06a7a",          type:"forward"    },
    { source:"andrew",        target:"agent_legal",    color:"#e06a7a",          type:"forward"    },
    { source:"dominic",       target:"agent_cap",      color:NT_COLORS.dominic, type:"forward"    },
    { source:"agent_npv",     target:"nova_2",         color:NT_COLORS.agent,   type:"return"     },
    { source:"agent_erosion", target:"nova_2",         color:NT_COLORS.agent,   type:"return"     },
    { source:"agent_rev",     target:"nova_2",         color:NT_COLORS.agent,   type:"return"     },
    { source:"agent_dora",    target:"nova_2",         color:"#e06a7a",          type:"return"     },
    { source:"agent_legal",   target:"nova_2",         color:"#e06a7a",          type:"return"     },
    { source:"agent_cap",     target:"nova_2",         color:NT_COLORS.dominic, type:"return"     },
    { source:"nova_2",        target:"sarah",          color:NT_COLORS.nova,    type:"return-arc" },
  ],
};

// ── Nodemap renderer component ───────────────────────────────────────────────
function NTNodeMap({ graphData, uid, collapsed }) {
  const svgRef       = useRef(null);
  const builtRef     = useRef(false);
  // collapsed = set of col indices (>=3 by default) whose nodes are hidden
  const [collapsedCols, setCollapsedCols] = useState(new Set([3]));

  const toggleCol = (col) => {
    setCollapsedCols(prev => {
      const next = new Set(prev);
      next.has(col) ? next.delete(col) : next.add(col);
      return next;
    });
  };

  useEffect(() => {
    if (builtRef.current) return;
    builtRef.current = true;

    loadScript("https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js").then(() => {
      const d3 = window.d3;
      if (!svgRef.current) return;

      const COL_W = 160, ROW_H = 78, PAD_X = 70, PAD_Y = 40;
      const colRows = {};
      graphData.nodes.forEach(n => { colRows[n.col] = Math.max(colRows[n.col]||0, n.row+1); });
      const maxRows = Math.max(...Object.values(colRows));
      const totalH  = maxRows * ROW_H + PAD_Y * 2;
      const totalW  = (Math.max(...graphData.nodes.map(n=>n.col))+1) * COL_W + PAD_X * 2;

      const nodeMap = {};
      graphData.nodes.forEach(n => {
        const colH   = colRows[n.col] * ROW_H;
        const colTop = PAD_Y + (maxRows * ROW_H - colH) / 2;
        n.x = PAD_X + n.col * COL_W;
        n.y = colTop + n.row * ROW_H + ROW_H / 2;
        nodeMap[n.id] = n;
      });

      const svg = d3.select(svgRef.current);
      svg.selectAll('*').remove();
      svg.attr('viewBox', `0 0 ${totalW} ${totalH}`).attr('width','100%').attr('height','100%');

      const defs = svg.append('defs');
      defs.append('marker').attr('id',`arr-${uid}`).attr('viewBox','0 0 10 10')
        .attr('refX',9).attr('refY',5).attr('markerWidth',5).attr('markerHeight',5).attr('orient','auto')
        .append('path').attr('d','M1 1.5L8.5 5L1 8.5').attr('fill','none').attr('stroke','context-stroke')
        .attr('stroke-width',1.6).attr('stroke-linecap','round').attr('stroke-linejoin','round');

      const glowN = defs.append('filter').attr('id',`gn-${uid}`);
      glowN.append('feGaussianBlur').attr('stdDeviation',5).attr('result','b');
      glowN.append('feMerge').selectAll('feMergeNode').data(['b','SourceGraphic']).join('feMergeNode').attr('in',d=>d);

      const glowS = defs.append('filter').attr('id',`gs-${uid}`);
      glowS.append('feGaussianBlur').attr('stdDeviation',2.5).attr('result','b');
      glowS.append('feMerge').selectAll('feMergeNode').data(['b','SourceGraphic']).join('feMergeNode').attr('in',d=>d);

      const scene = svg.append('g');

      // Zoom/pan
      svg.call(d3.zoom().scaleExtent([.1,6]).on('zoom', e => scene.attr('transform', e.transform)));

      // Collapse toggle buttons above col 3+
      const maxCol = Math.max(...graphData.nodes.map(n=>n.col));
      for (let c = 3; c <= maxCol; c++) {
        const bx = PAD_X + c * COL_W;
        const by = 8;
        const isCollapsed = collapsedCols.has(c);
        const grp = scene.append('g').attr('cursor','pointer')
          .on('click', () => toggleCol(c));
        grp.append('rect')
          .attr('x', bx - 24).attr('y', by).attr('width', 48).attr('height', 16)
          .attr('rx', 8).attr('fill','rgba(0,192,232,0.1)')
          .attr('stroke','rgba(0,192,232,0.3)').attr('stroke-width',.8);
        grp.append('text')
          .text(isCollapsed ? `Col ${c} ▶` : `Col ${c} ▼`)
          .attr('x', bx).attr('y', by + 11)
          .attr('text-anchor','middle').attr('fill','#00c0e8')
          .attr('font-size', 7).attr('font-family','monospace');
      }

      // Edges
      const edgeG = scene.append('g');
      graphData.edges.forEach(e => {
        const s = nodeMap[e.source], t = nodeMap[e.target];
        if (!s || !t) return;
        const srcHidden = collapsedCols.has(s.col);
        const tgtHidden = collapsedCols.has(t.col);
        if (srcHidden || tgtHidden) return;

        let d;
        const R = NT_R;
        if (e.type === 'return-arc') {
          const loopY = totalH + 20;
          d = `M${s.x},${s.y} C${s.x},${loopY} ${t.x},${loopY} ${t.x},${t.y}`;
        } else {
          const x1=s.x+R, y1=s.y, x2=t.x-R-4, y2=t.y, dx=x2-x1;
          d = `M${x1},${y1} C${x1+dx*.5},${y1} ${x2-dx*.5},${y2} ${x2},${y2}`;
        }

        edgeG.append('path').attr('d',d).attr('fill','none')
          .attr('stroke', e.color)
          .attr('stroke-width', e.type==='forward' ? 1.2 : .9)
          .attr('stroke-opacity', e.type==='forward' ? .55 : .28)
          .attr('stroke-dasharray', (e.type==='return'||e.type==='return-arc') ? '3,4' : null)
          .attr('marker-end', `url(#arr-${uid})`);
      });

      // Nodes
      const nodeG = scene.append('g');
      graphData.nodes.forEach(n => {
        if (collapsedCols.has(n.col)) return;

        const isNova  = n.id.startsWith('nova');
        const isAgent = n.id.startsWith('agent');
        const R = NT_R;

        const g = nodeG.append('g')
          .attr('transform', `translate(${n.x},${n.y})`)
          .attr('cursor','default');

        if (isNova) {
          g.append('circle').attr('r', R+12).attr('fill','none')
            .attr('stroke', n.color).attr('stroke-width',.8).attr('stroke-opacity',.15);
        }

        // clip
        const clipId = `cl-${uid}-${n.id}`;
        defs.append('clipPath').attr('id', clipId).append('circle').attr('r', R-2);

        g.append('circle').attr('r', R)
          .attr('fill', ntHexAlpha(n.color, isNova?.14:isAgent?.07:.11))
          .attr('stroke', n.color)
          .attr('stroke-width', isNova?1.6:isAgent?.8:1.2)
          .attr('stroke-opacity', isNova?.9:.5)
          .attr('filter', isNova?`url(#gn-${uid})`:`url(#gs-${uid})`);

        const imgUrl = NT_IMG[n.imgKey];
        if (imgUrl) {
          g.append('image').attr('href', imgUrl)
            .attr('x',-(R-2)).attr('y',-(R-2))
            .attr('width',(R-2)*2).attr('height',(R-2)*2)
            .attr('clip-path',`url(#${clipId})`)
            .attr('preserveAspectRatio','xMidYMid slice')
            .on('error', function() {
              d3.select(this).remove();
              g.append('text').text(ntInitials(n.label))
                .attr('text-anchor','middle').attr('dominant-baseline','central')
                .attr('fill',n.color).attr('font-size',R*.42).attr('font-weight','600');
            });
        } else {
          g.append('text').text(ntInitials(n.label))
            .attr('text-anchor','middle').attr('dominant-baseline','central')
            .attr('fill',n.color).attr('font-size',R*.42).attr('font-weight','600');
        }

        g.append('text').text(n.label)
          .attr('text-anchor','middle').attr('y',R+12)
          .attr('fill','#c8d4e8').attr('font-size',9).attr('font-weight','500');
        g.append('text').text(n.sub)
          .attr('text-anchor','middle').attr('y',R+22)
          .attr('fill','#2a3d55').attr('font-size',7).attr('font-family','monospace');
      });

      // col expand/collapse toggle buttons re-render when collapsedCols changes
      // handled by React re-rendering the component

    });
  });

  // Re-render on collapsedCols change by clearing builtRef
  useEffect(() => {
    builtRef.current = false;
    if (svgRef.current) {
      const d3 = window.d3;
      if (d3) d3.select(svgRef.current).selectAll('*').remove();
    }
  }, [collapsedCols]);

  return (
    <div style={{ width:'100%', height:'100%', background:'#06090f', borderRadius:8, overflow:'hidden', position:'relative' }}>
      <div style={{ position:'absolute', top:8, right:8, display:'flex', gap:4, zIndex:10 }}>
        {[3,4].map(col => (
          <button key={col} onClick={() => toggleCol(col)} style={{
            background: 'rgba(0,192,232,0.1)', border:'1px solid rgba(0,192,232,0.3)',
            borderRadius:6, color:'#00c0e8', fontSize:11, padding:'3px 8px',
            cursor:'pointer', fontFamily:'monospace',
          }}>
            {collapsedCols.has(col) ? `▶ Layer ${col}` : `▼ Layer ${col}`}
          </button>
        ))}
      </div>
      <svg ref={svgRef} style={{ display:'block', width:'100%', height:'100%' }} />
    </div>
  );
}

// ── Nodemap for a single supporting thread (NOVA → person) ───────────────────
function NTNodeMapSimple({ member, uid }) {
  const svgRef   = useRef(null);
  const builtRef = useRef(false);

  useEffect(() => {
    if (builtRef.current) return;
    builtRef.current = true;
    loadScript("https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js").then(() => {
      const d3 = window.d3;
      if (!svgRef.current) return;

      const W = 320, H = 120;
      const svg = d3.select(svgRef.current)
        .attr('viewBox',`0 0 ${W} ${H}`).attr('width','100%').attr('height','100%');
      svg.selectAll('*').remove();

      const defs = svg.append('defs');
      defs.append('marker').attr('id',`arr-s-${uid}`).attr('viewBox','0 0 10 10')
        .attr('refX',9).attr('refY',5).attr('markerWidth',5).attr('markerHeight',5).attr('orient','auto')
        .append('path').attr('d','M1 1.5L8.5 5L1 8.5').attr('fill','none').attr('stroke','context-stroke')
        .attr('stroke-width',1.6).attr('stroke-linecap','round').attr('stroke-linejoin','round');

      const R = NT_R;
      const nx = 80, ny = H/2, px = 240, py = H/2;
      const color = NT_COLORS[member.id] || NT_COLORS.default;

      // Edge
      const x1=nx+R, y1=ny, x2=px-R-4, y2=py, dx=x2-x1;
      const path = `M${x1},${y1} C${x1+dx*.5},${y1} ${x2-dx*.5},${y2} ${x2},${y2}`;
      svg.append('path').attr('d',path).attr('fill','none')
        .attr('stroke',NT_COLORS.nova).attr('stroke-width',1.2).attr('stroke-opacity',.5)
        .attr('marker-end',`url(#arr-s-${uid})`);

      // NOVA node
// REPLACE WITH — adds NOVA image with initials fallback:
const ng = svg.append('g').attr('transform',`translate(${nx},${ny})`);
ng.append('circle').attr('r',R).attr('fill',ntHexAlpha(NT_COLORS.nova,.12))
  .attr('stroke',NT_COLORS.nova).attr('stroke-width',1.6).attr('stroke-opacity',.9);
const novaClip = `csnova-${uid}`;
defs.append('clipPath').attr('id',novaClip).append('circle').attr('r',R-2);
ng.append('image').attr('href',NT_IMG.nova)
  .attr('x',-(R-2)).attr('y',-(R-2)).attr('width',(R-2)*2).attr('height',(R-2)*2)
  .attr('clip-path',`url(#${novaClip})`).attr('preserveAspectRatio','xMidYMid slice')
  .on('error', function() {
    d3.select(this).remove();
    ng.append('text').text('N').attr('text-anchor','middle').attr('dominant-baseline','central')
      .attr('fill',NT_COLORS.nova).attr('font-size',R*.42).attr('font-weight','600');
  });
ng.append('text').text('NOVA').attr('text-anchor','middle').attr('y',R+12)
  .attr('fill','#c8d4e8').attr('font-size',9).attr('font-weight','500');

      // Person node
      const isSysId = typeof member.photo==='string' && member.photo.length===32;
      const pg = svg.append('g').attr('transform',`translate(${px},${py})`);
      const clipId = `csp-${uid}`;
      defs.append('clipPath').attr('id',clipId).append('circle').attr('r',R-2);
      pg.append('circle').attr('r',R).attr('fill',ntHexAlpha(color,.12))
        .attr('stroke',color).attr('stroke-width',1.3).attr('stroke-opacity',.6);
      if (isSysId) {
        const snUrl = `${SN_BASE}/${member.photo}.iix`;
        pg.append('image').attr('href',snUrl)
          .attr('x',-(R-2)).attr('y',-(R-2))
          .attr('width',(R-2)*2).attr('height',(R-2)*2)
          .attr('clip-path',`url(#${clipId})`)
          .attr('preserveAspectRatio','xMidYMid slice')
          .on('error', function() {
            d3.select(this).remove();
            pg.append('text').text(ntInitials(member.name))
              .attr('text-anchor','middle').attr('dominant-baseline','central')
              .attr('fill',color).attr('font-size',R*.42).attr('font-weight','600');
          });
      } else {
        pg.append('text').text(ntInitials(member.name))
          .attr('text-anchor','middle').attr('dominant-baseline','central')
          .attr('fill',color).attr('font-size',R*.42).attr('font-weight','600');
      }
      pg.append('text').text(member.name.split(' ')[0])
        .attr('text-anchor','middle').attr('y',R+12)
        .attr('fill','#c8d4e8').attr('font-size',9).attr('font-weight','500');
    });
  }, []);

  return <svg ref={svgRef} style={{ display:'block', width:'100%', height:120 }} />;
}

function ntHexAlpha(hex, a) {
  const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}
function ntInitials(name) {
  return (name||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
}

// ── Main NovaThreadsTab component ────────────────────────────────────────────
function NovaThreadsTab({ onOpenNova }) {
// REPLACE WITH — adds mapFullscreen state:
const [openPanel,     setOpenPanel]     = useState(0);
const [innerTab,      setInnerTab]      = useState({});
const [orionSub,      setOrionSub]      = useState(0);
const [mapFullscreen, setMapFullscreen] = useState(false);

  const getInnerTab = (key) => innerTab[key] || 'chrono';
  const setIT = (key, val) => setInnerTab(prev => ({ ...prev, [key]: val }));

  // ── Orion panel (panel 0) ─────────────────────────────────────────────────
  const ORION_SUBS = [
    { label:'Sarah',   id:0, color:NT_COLORS.sarah,   member:TEAM[0] },
    { label:'Claire',  id:1, color:NT_COLORS.claire,  member:TEAM[1] },
    { label:'Andrew',  id:2, color:NT_COLORS.andrew,  member:TEAM[2] },
    { label:'Dominic', id:3, color:NT_COLORS.dominic, member:TEAM[3] },
  ];

  // ── Supporting panels (panels 1-8 = TEAM ids 4-11) ───────────────────────
  const SUPPORTING = TEAM.filter(m => !m.orionPrincipal && m.id !== 0);

  const panelHeaderStyle = (isOpen, color) => ({
    display:'flex', alignItems:'center', gap:10,
    padding:'12px 16px', cursor:'pointer',
    background: isOpen ? `rgba(${hexToRgb(color)},.06)` : 'rgba(255,255,255,.02)',
    borderBottom: isOpen ? `1px solid rgba(${hexToRgb(color)},.2)` : '1px solid transparent',
    borderRadius: isOpen ? '10px 10px 0 0' : 10,
    transition:'all .2s',
    userSelect:'none',
  });

  const innerTabStyle = (active, color) => ({
    padding:'5px 14px', fontSize:12, cursor:'pointer', borderRadius:12,
    background: active ? `rgba(${hexToRgb(color)},.15)` : 'transparent',
    border: `1px solid ${active ? `rgba(${hexToRgb(color)},.4)` : 'transparent'}`,
    color: active ? color : '#ffffff',
    transition:'all .15s',
  });

  function hexToRgb(hex) {
    const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
    return `${r},${g},${b}`;
  }

  function renderMessages(msgs, member) {
    const days = [];
    let curDay = null;
    msgs.forEach((m, i) => {
      if (m.day !== curDay) { days.push({ day: m.day, items:[] }); curDay = m.day; }
      days[days.length-1].items.push({ ...m, idx: i });
    });

    return (
      <div style={{ padding:'12px 16px', display:'flex', flexDirection:'column', gap:2 }}>
        {days.map(dg => (
          <div key={dg.day}>
            <div style={{
              display:'flex', alignItems:'center', gap:10, padding:'8px 0 6px',
            }}>
              <span style={{ fontSize:11, letterSpacing:'.15em', textTransform:'uppercase', color:'#2a3d55' }}>{dg.day}</span>
              <div style={{ flex:1, height:1, background:'rgba(255,255,255,.05)' }} />
            </div>
            {dg.items.map(m => {
              const isNova  = m.from === 'nova';
              const isSarah = m.from === 'sarah';
              const senderColor = isNova ? NT_COLORS.nova : isSarah ? NT_COLORS.sarah : (NT_COLORS[member?.id] || NT_COLORS.default);
              const senderName  = isNova ? 'NOVA' : isSarah ? 'Sarah Chen' : (member?.name || 'User');
              const senderPhoto = isNova ? '579c30870f3f7ad012b216d300d1b219' : isSarah ? TEAM[0].photo : member?.photo;
              const isSysId = typeof senderPhoto==='string' && senderPhoto.length===32;
              const photoUrl = isSysId ? `${SN_BASE}/${senderPhoto}.iix` : null;

              return (
                <div key={m.idx} style={{
                  display:'flex', gap:8, alignItems:'flex-start',
                  padding:'6px 4px', borderRadius:6,
                }}>
                  {/* avatar */}
<div style={{
  width:22, height:22, borderRadius:'50%', flexShrink:0,
  background:`rgba(${hexToRgb(senderColor)},.15)`,
  border:`1px solid rgba(${hexToRgb(senderColor)},.35)`,
  display:'flex', alignItems:'center', justifyContent:'center',
  overflow:'hidden', marginTop:2,
}}>
  {isNova
    ? <img src={NT_IMG.nova} style={{ width:'100%', height:'100%', objectFit:'cover' }}
        onError={e => { e.target.style.display='none'; }} />
    : photoUrl
      ? <img src={photoUrl} style={{ width:'100%', height:'100%', objectFit:'cover' }}
          onError={e => { e.target.style.display='none'; }} />
      : <span style={{ fontSize:9, fontWeight:600, color:senderColor }}>
          {ntInitials(senderName)}
        </span>
  }
</div>
                  {/* bubble */}
                  <div style={{
                    flex:1, background:`rgba(${hexToRgb(senderColor)},.05)`,
                    borderLeft:`2px solid rgba(${hexToRgb(senderColor)},.3)`,
                    borderRadius:'0 6px 6px 0', padding:'5px 10px',
                  }}>
                    <div style={{ fontSize:11, color:senderColor, fontWeight:500, marginBottom:3, letterSpacing:'.04em' }}>
                      {senderName.toUpperCase()} · {m.time}
                    </div>
                    <div style={{ fontSize:13.5, color:'#5a7090', lineHeight:1.6 }}>{m.text}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ padding:'20px 24px', display:'flex', flexDirection:'column', gap:10, overflowY:'auto', height:'100%' }}>

      {/* ── Panel 0: Orion Acquisition ── */}
      <div style={{
        background:'rgba(255,255,255,.02)', borderRadius:10,
        border:`1px solid rgba(${hexToRgb(NT_COLORS.nova)},.15)`,
        overflow:'hidden',
      }}>
        {/* header */}
        <div style={panelHeaderStyle(openPanel===0, NT_COLORS.nova)} onClick={() => setOpenPanel(openPanel===0 ? -1 : 0)}>
          <div style={{
            width:8, height:8, borderRadius:'50%', background:'#00ff88',
            boxShadow:'0 0 6px #00ff88', flexShrink:0,
            animation:'pulse 2s infinite',
          }} />
          <div style={{ flex:1 }}>
            <div style={{ fontSize:15, fontWeight:500, color:'#e0eaf8' }}>Orion Acquisition Thread</div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,1)', marginTop:2 }}>
              NOVA · 4 Principal Threads · Day 0 → Day 10
            </div>
          </div>
{openPanel===0 && (
  <button
    onClick={e => { e.stopPropagation(); setMapFullscreen(f => !f); }}
    style={{
      background:'rgba(0,192,232,0.08)', border:'1px solid rgba(0,192,232,0.25)',
      borderRadius:6, color:'#00c0e8', fontSize:11, padding:'3px 10px',
      cursor:'pointer', fontFamily:'monospace', letterSpacing:'.06em', marginRight:4,
    }}
  >
    {mapFullscreen ? '⊠ Exit' : '⛶ Fullscreen'}
  </button>
)}

          <span style={{
            fontSize:11, padding:'2px 8px', borderRadius:8,
            background:'rgba(0,255,136,.1)', border:'1px solid rgba(0,255,136,.3)',
            color:'#00ff88', letterSpacing:'.1em',
          }}>ONGOING</span>
          <span style={{ fontSize:14, color:'rgba(255,255,255,1)', marginLeft:8 }}>{openPanel===0 ? '▲' : '▼'}</span>
        </div>

        {openPanel===0 && (
  <div>
    {/* inner tabs */}
    <div style={{ display:'flex', alignItems:'center', gap:6, padding:'10px 16px', borderBottom:'1px solid rgba(255,255,255,.05)' }}>
      <button style={innerTabStyle(getInnerTab('orion')==='chrono', NT_COLORS.nova)} onClick={() => setIT('orion','chrono')}>Chronological</button>
      <button style={innerTabStyle(getInnerTab('orion')==='map', NT_COLORS.nova)} onClick={() => setIT('orion','map')}>Node Map</button>
    </div>

    {getInnerTab('orion')==='chrono' && !mapFullscreen && (
      <div>
        <div style={{ display:'flex', gap:0, borderBottom:'1px solid rgba(255,255,255,.05)' }}>
          {ORION_SUBS.map(s => (
            <button key={s.id} onClick={() => setOrionSub(s.id)} style={{
              flex:1, padding:'8px 4px', fontSize:12, cursor:'pointer',
              background: orionSub===s.id ? `rgba(${hexToRgb(s.color)},.1)` : 'transparent',
              color: orionSub===s.id ? s.color : 'rgba(255,255,255,1)',
              border:'none', borderBottom: orionSub===s.id ? `2px solid ${s.color}` : '2px solid transparent',
              transition:'all .15s',
            }}>
              {s.label}
            </button>
          ))}
        </div>
        <div style={{ maxHeight:360, overflowY:'auto' }}>
          {renderMessages(NOVA_TRANSCRIPTS[orionSub] || [], ORION_SUBS[orionSub]?.member)}
        </div>
      </div>
    )}

    {getInnerTab('orion')==='map' && !mapFullscreen && (
      <div style={{ height:420 }}>
        <NTNodeMap graphData={NT_GRAPH_FULL} uid="orion-full" />
      </div>
    )}

    {mapFullscreen && (
      <div style={{ position:'fixed', inset:0, zIndex:9999, background:'#06090f', display:'flex', flexDirection:'column' }}>
        {/* header bar */}
        
   
<div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 16px', flexShrink:0, background:'rgba(0,0,0,.5)', borderBottom:'1px solid rgba(0,192,232,.12)' }}>
  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
    <div style={{ width:7, height:7, borderRadius:'50%', background:'#00ff88', boxShadow:'0 0 6px #00ff88' }} />
    <span style={{ fontSize:15, color:'#e0eaf8', fontWeight:500 }}>Orion Acquisition</span>
    <span style={{ fontSize:11, padding:'2px 8px', borderRadius:8, background:'rgba(0,255,136,.08)', border:'1px solid rgba(0,255,136,.25)', color:'#00ff88', letterSpacing:'.1em' }}>ONGOING</span>
  </div>
  {/* ── inner tab switcher inside fullscreen ── */}
  <div style={{ display:'flex', gap:4 }}>
    <button
      onClick={() => setIT('orion','chrono')}
      style={{
        padding:'4px 12px', fontSize:12, cursor:'pointer', borderRadius:8,
        background: getInnerTab('orion')==='chrono' ? 'rgba(0,192,232,.15)' : 'transparent',
        border: `1px solid ${getInnerTab('orion')==='chrono' ? 'rgba(0,192,232,.4)' : 'rgba(255,255,255,.1)'}`,
        color: getInnerTab('orion')==='chrono' ? '#00c0e8' : 'rgba(255,255,255,1)',
        transition:'all .15s',
      }}
    >Chronological</button>
    <button
      onClick={() => setIT('orion','map')}
      style={{
        padding:'4px 12px', fontSize:12, cursor:'pointer', borderRadius:8,
        background: getInnerTab('orion')==='map' ? 'rgba(0,192,232,.15)' : 'transparent',
        border: `1px solid ${getInnerTab('orion')==='map' ? 'rgba(0,192,232,.4)' : 'rgba(255,255,255,.1)'}`,
        color: getInnerTab('orion')==='map' ? '#00c0e8' : 'rgba(255,255,255,1)',
        transition:'all .15s',
      }}
    >Node Map</button>
  </div>
  <button onClick={() => setMapFullscreen(false)} style={{ background:'rgba(0,192,232,0.08)', border:'1px solid rgba(0,192,232,0.25)', borderRadius:6, color:'#00c0e8', fontSize:12, padding:'5px 14px', cursor:'pointer', fontFamily:'monospace', letterSpacing:'.06em' }}>
    ⊠ Exit Fullscreen
  </button>
</div>

        {/* content fills remaining height */}
        <div style={{ flex:1, overflow:'hidden' }}>
          {getInnerTab('orion')==='map'
            ? <NTNodeMap graphData={NT_GRAPH_FULL} uid="orion-full-fs" />
            : (
              <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
                <div style={{ display:'flex', gap:0, borderBottom:'1px solid rgba(255,255,255,.05)', background:'rgba(0,0,0,.3)', flexShrink:0 }}>
                  {ORION_SUBS.map(s => (
                    <button key={s.id} onClick={() => setOrionSub(s.id)} style={{
                      flex:1, padding:'10px 4px', fontSize:12, cursor:'pointer',
                      background: orionSub===s.id ? `rgba(${hexToRgb(s.color)},.1)` : 'transparent',
                      color: orionSub===s.id ? s.color : 'rgba(255,255,255,1)',
                      border:'none', borderBottom: orionSub===s.id ? `2px solid ${s.color}` : '2px solid transparent',
                      transition:'all .15s',
                    }}>
                      {s.label}
                    </button>
                  ))}
                </div>
                <div style={{ flex:1, overflowY:'auto' }}>
                  {renderMessages(NOVA_TRANSCRIPTS[orionSub] || [], ORION_SUBS[orionSub]?.member)}
                </div>
              </div>
            )
          }
        </div>

        {/* supporting panels strip */}
        <div style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 16px', overflowX:'auto', background:'rgba(0,0,0,.45)', borderTop:'1px solid rgba(255,255,255,.05)', flexShrink:0 }}>
          <span style={{ fontSize:11, color:'#2a3d55', letterSpacing:'.12em', flexShrink:0, paddingRight:8, borderRight:'1px solid rgba(255,255,255,.06)' }}>OTHER THREADS</span>
          {TEAM.filter(m => !m.orionPrincipal && m.id!==0).map(m => (
            <div key={m.id} onClick={() => setMapFullscreen(false)} style={{ flexShrink:0, display:'flex', alignItems:'center', gap:6, padding:'4px 10px', borderRadius:8, background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.06)', fontSize:11, color:'rgba(255,255,255,1)', whiteSpace:'nowrap', cursor:'pointer' }}>
              {m.thread || m.name}
            </div>
          ))}
        </div>
      </div>
    )}

  </div>
)}
      </div>

      {/* ── Panels 1-8: Supporting threads ── */}
      {SUPPORTING.map((member, idx) => {
        const panelKey  = `sup-${member.id}`;
        const isOpen    = openPanel === `s${member.id}`;
        const msgs      = NOVA_TRANSCRIPTS[member.id] || [];
        const threadName = member.thread || `${member.name} Thread`;
        const color     = NT_COLORS[member.id] || NT_COLORS.default;

        return (
          <div key={member.id} style={{
            background:'rgba(255,255,255,.02)', borderRadius:10,
            border:`1px solid rgba(255,255,255,.06)`,
            overflow:'hidden',
          }}>
            {/* header */}
            <div style={panelHeaderStyle(isOpen, color)} onClick={() => setOpenPanel(isOpen ? -1 : `s${member.id}`)}>
              {/* avatar */}
              <div style={{
                width:28, height:28, borderRadius:'50%', flexShrink:0,
                background:`rgba(0,0,0,.3)`,
                border:`1px solid rgba(255,255,255,.1)`,
                overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                {member.photo?.length===32
                  ?<img src={`${SN_BASE}/${member.photo}.iix`}
                      style={{ width:'100%', height:'100%', objectFit:'cover' }}
                      onError={e => { e.target.style.display='none'; }} />
                  : <span style={{ fontSize:11, fontWeight:600, color:'#7a9aaa' }}>{ntInitials(member.name)}</span>
                }
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:500, color:'#c8d4e8' }}>{threadName}</div>
                <div style={{ fontSize:11, color:'rgba(255,255,255,1)', marginTop:2 }}>
                  {member.name} · {member.role} · {msgs.length} message{msgs.length!==1?'s':''}
                </div>
              </div>
              <span style={{
                fontSize:11, padding:'1px 7px', borderRadius:6,
                background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)',
                color:'rgba(255,255,255,1)',
              }}>Active</span>
              <span style={{ fontSize:14, color:'rgba(255,255,255,1)', marginLeft:8 }}>{isOpen ? '▲' : '▼'}</span>
            </div>

            {isOpen && (
              <div>
                {/* inner tabs */}
                <div style={{ display:'flex', gap:6, padding:'10px 16px', borderBottom:'1px solid rgba(255,255,255,.05)' }}>
                  <button style={innerTabStyle(getInnerTab(panelKey)==='chrono', color)} onClick={() => setIT(panelKey,'chrono')}>Chronological</button>
                  <button style={innerTabStyle(getInnerTab(panelKey)==='map', color)} onClick={() => setIT(panelKey,'map')}>Node Map</button>
                </div>

                {getInnerTab(panelKey)==='chrono' && (
                  <div style={{ maxHeight:280, overflowY:'auto' }}>
                    {renderMessages(msgs, member)}
                  </div>
                )}

                {getInnerTab(panelKey)==='map' && (
                  <div style={{ background:'#06090f', padding:16, borderRadius:'0 0 10px 10px' }}>
                    <NTNodeMapSimple member={member} uid={`sup-${member.id}`} />
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* pulse keyframe — injected once */}
      <style>{`@keyframes ntpulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.85)}}`}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DOMAIN KPI COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────



function OrgChart({ activeCard, setActiveCard, setNovaModal, novaModal, onOpenNova }) {
  const containerRef = useRef(null);
  const nodeRefs = useRef({});
  const [edges, setEdges] = useState([]);

  // Node definitions — id, team index, column, role
  const NODES = [
    { id: 'ceo',     teamIdx: 0,  col: 1 },
    { id: 'claire',  teamIdx: 1,  col: 2 },
    { id: 'andrew',  teamIdx: 2,  col: 2 },
    { id: 'dominic', teamIdx: 3,  col: 2 },
    { id: 'ava',     teamIdx: 4,  col: 3 },
    { id: 'james',   teamIdx: 6,  col: 3 },
    { id: 'lena',    teamIdx: 7,  col: 3 },
    { id: 'rachel',  teamIdx: 11, col: 3 },
    { id: 'priya',   teamIdx: 5,  col: 3 },
    { id: 'nina',    teamIdx: 9,  col: 3 },
    { id: 'chris',   teamIdx: 10, col: 3 },
  ];

  const EDGES = [
    { from: 'ceo', to: 'claire',  solid: true  },
    { from: 'ceo', to: 'andrew',  solid: true  },
    { from: 'ceo', to: 'dominic', solid: true  },
    { from: 'claire',  to: 'ava',    solid: false },
    { from: 'claire',  to: 'james',  solid: false },
    { from: 'claire',  to: 'lena',   solid: false },
    { from: 'andrew',  to: 'rachel', solid: false },
    { from: 'dominic', to: 'priya',  solid: false },
    { from: 'dominic', to: 'nina',   solid: false },
    { from: 'dominic', to: 'chris',  solid: false },
  ];

  // Measure node positions and compute edges
  const computeEdges = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();

    const positions = {};
    Object.entries(nodeRefs.current).forEach(([id, el]) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      positions[id] = {
        x: r.left - cRect.left + r.width / 2,
        y: r.top  - cRect.top  + r.height / 2,
        w: r.width,
        h: r.height,
      };
    });

// REPLACE WITH — starts/ends at circle edge with 8px gap, avoids profile overlap:
const computed = EDGES.map(e => {
  const s = positions[e.from];
  const t = positions[e.to];
  if (!s || !t) return null;

  // Use actual rendered node radius + gap so lines don't overlap the circle
  const srcR = s.w / 2 + 10;
  const tgtR = t.w / 2 + 10;

  // Direction vector from source to target
  const dx = t.x - s.x;
  const dy = t.y - s.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist === 0) return null;

  // Unit vector
  const ux = dx / dist;
  const uy = dy / dist;

  // Start point — right edge of source circle
// REPLACE WITH:
const isCEOEdge = e.from === 'ceo';
const x1 = isCEOEdge ? s.x : s.x + ux * srcR;
const y1 = isCEOEdge ? s.y : s.y + uy * srcR;

  // End point — left edge of target circle
  const x2 = t.x - ux * tgtR;
  const y2 = t.y - uy * tgtR;

  // Control points — horizontal pull for smooth S-curve

const cx = (x2 - x1) * 0.5;
// For nearly horizontal edges (Sarah→Andrew), add a slight vertical bow
// so the line is visible and doesn't render flat behind other elements
const bow = Math.abs(dy) < 20 ? -18 : 0;
const d = `M${x1},${y1} C${x1 + cx},${y1 + bow} ${x2 - cx},${y2 + bow} ${x2},${y2}`;
  return { ...e, d };
}).filter(Boolean);

    setEdges(computed);
  }, []);

  useEffect(() => {
    computeEdges();
    window.addEventListener('resize', computeEdges);
    return () => window.removeEventListener('resize', computeEdges);
  }, [computeEdges]);

  // Re-measure when cards expand/collapse
  useEffect(() => {
    setTimeout(computeEdges, 50);
  }, [activeCard, computeEdges]);

useEffect(() => {
  const t1 = setTimeout(computeEdges, 100);
  const t2 = setTimeout(computeEdges, 500);
  return () => { clearTimeout(t1); clearTimeout(t2); };
}, [computeEdges]);

  // Layout — column positions

const colLeft = { 1: '10%', 2: '38%', 3: '66%' };

const colTop = {
  ceo:     '55%',
  claire:  '32%',
  andrew:  '55%',
  dominic: '78%',
  ava:     '20%',
  james:   '32%',
  lena:    '43%',
  rachel:  '55%',
  priya:   '65%',
  nina:    '76%',
  chris:   '87%',
};
  const colSize = { 1: 'ceo', 2: 'principal', 3: 'dir' };
  const colLabels = {
    claire:  'Strategy & Finance',
    andrew:  'Risk & Security',
    dominic: 'Operations',
  };

  return (
    <div ref={containerRef} className="ceo-org__arc-container" style={{ position: 'relative', width: '100%', height: '100%', top: '-100px', left: '100px' }}>

      {/* SVG overlay — drawn on top, pointer-events none so clicks pass through */}
      <svg style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none', overflow: 'visible', zIndex: 0,
      }}>
        <defs>
          <filter id="edgeGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <marker id="arr-solid" viewBox="0 0 10 10" refX="8" refY="5"
            markerWidth="5" markerHeight="5" orient="auto">
            <path d="M1 1.5L8.5 5L1 8.5" fill="none"
              stroke="rgba(0,229,255,0.7)" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" />
          </marker>
          <marker id="arr-dashed" viewBox="0 0 10 10" refX="8" refY="5"
            markerWidth="5" markerHeight="5" orient="auto">
            <path d="M1 1.5L8.5 5L1 8.5" fill="none"
              stroke="rgba(0,229,255,0.35)" strokeWidth="1.4"
              strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Ambient glow ellipse */}
       

        {edges.map((e, i) => (
          <path key={i} d={e.d}
            fill="none"
            stroke={e.solid ? 'rgba(0,229,255,0.65)' : 'rgba(0,229,255,0.25)'}
            strokeWidth={e.solid ? 1.6 : 1}
            strokeDasharray={e.solid ? undefined : '5 4'}
            filter={e.solid ? 'url(#edgeGlow)' : undefined}
            markerEnd={e.solid ? 'url(#arr-solid)' : 'url(#arr-dashed)'}
          />
        ))}
      </svg>

      {/* Nodes */}
      {NODES.map(({ id, teamIdx, col }) => {
        const member = TEAM[teamIdx];
        const size = colSize[col];
        const label = colLabels[id];
        const cardIdx = teamIdx;
        return (
          <div
            key={id}
            ref={el => { nodeRefs.current[id] = el; }}
            style={{
              position: 'absolute',
              left: colLeft[col],
              top: colTop[id],
              transform: 'translate(-50%, -50%)',
              zIndex: 1,
            }}
          >
            <ArcNode
              member={member}
              style={{ position: 'relative' }}
              active={activeCard === cardIdx}
              onClick={() => setActiveCard(activeCard === cardIdx ? null : cardIdx)}
              onNova={() => setNovaModal(cardIdx)}
              size={size}
              label={label}
            />
          </div>
        );
      })}

      <div className="ceo-org__arc-badge" style={{ zIndex: 2, right: '100px', top: '100px' }}>
        <span className="ceo-org__arc-badge-dot" />
        Executive Leadership Team
      </div>

      {/* NOVA transcript modal — unchanged */}
      {novaModal !== null && (() => {
        const member      = TEAM.find(m => m.id === novaModal);
        const transcript  = NOVA_TRANSCRIPTS[novaModal] || [];
        const isPrincipal = member.orionPrincipal;
        const threadTabs  = isPrincipal
          ? [
              { label: "Orion Acquisition",   active: true  },
              { label: "Annual Budget Review", active: false },
              { label: "Digital Strategy",     active: false },
              { label: "Regulatory Audit",     active: false },
            ]
          : [
              { label: member.thread || "My Thread", active: true  },
              { label: "Orion Acquisition",           active: false, locked: true },
              { label: "Annual Budget Review",        active: false },
            ];

        return (
          <div className="nova-transcript-overlay" onClick={() => setNovaModal(null)}>
            <div className="nova-transcript-modal" onClick={e => e.stopPropagation()}>
              <div className="ntm__header">
                <div className="ntm__header-left">
                  <SnImg username={member.username} name={member.name} className="ntm__avatar" photo={member.photo} />
                  <div>
                    <div className="ntm__name">{member.name}</div>
                    <div className="ntm__role">{member.role} · {member.dept}</div>
                  </div>
                  <div className="ntm__nova-badge"><span className="ntm__nova-dot" />NOVA THREAD</div>
                </div>
                <button className="ntm__close" onClick={() => setNovaModal(null)} aria-label="Close">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="11" stroke="rgba(0,229,255,0.4)" strokeWidth="1" />
                    <line x1="8" y1="8" x2="16" y2="16" stroke="#00e5ff" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="16" y1="8" x2="8"  y2="16" stroke="#00e5ff" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <div className="ntm__threads">
                <span className="ntm__threads-label">THREADS</span>
                {threadTabs.map((t, i) => (
                  <div key={i} className={`ntm__thread-tab${t.active ? " ntm__thread-tab--active" : ""}${t.locked ? " ntm__thread-tab--locked" : ""}`}>
                    {t.active && <span className="ntm__thread-dot" />}
                    {t.locked && <span className="ntm__thread-lock">🔒</span>}
                    {t.label}
                  </div>
                ))}
              </div>
              <div className="ntm__stats">
                <div className="ntm__stat"><span>{transcript.length}</span> Messages</div>
                <div className="ntm__stat"><span>{transcript.filter(t => t.from === "nova").length}</span> NOVA Actions</div>
                <div className="ntm__stat"><span>{transcript.filter(t => t.from === "user" || t.from === "sarah").length}</span> Inputs</div>
                <div className="ntm__stat-badge">{isPrincipal ? "Orion Acquisition" : (member.thread || "Active Thread")}</div>
              </div>
              <div className="ntm__transcript">
                {transcript.map((msg, i) => {
                  const showDay = i === 0 || transcript[i - 1].day !== msg.day;
                  return (
                    <React.Fragment key={i}>
                      {showDay && (
                        <div className="ntm__day-separator">
                          <span className="ntm__day-label">{msg.day}</span>
                        </div>
                      )}
                      <div className={`ntm__msg ntm__msg--${msg.from}`}>
                        <div className="ntm__msg-avatar">
                          {msg.from === "nova"
                            ? <SnImg username="NOVA" name="NOVA" photo="579c30870f3f7ad012b216d300d1b219" />
                            : msg.from === "sarah"
                              ? <SnImg username="sarah.chen" name="Sarah Chen" photo="15f8bd192fea76507a7fc13cbfa4e387" />
                              : <SnImg username={member.username} name={member.name} photo={member.photo} />
                          }
                        </div>
                        <div className="ntm__msg-body">
                          <div className="ntm__msg-meta">
                            {msg.from === "nova"   ? "NOVA · NOW ASSIST"
                             : msg.from === "sarah" ? "SARAH CHEN · CEO"
                             : member.name.toUpperCase()} · {msg.time}
                          </div>
                          <div className="ntm__msg-bubble">{msg.text}</div>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
              <div className="ntm__footer">
                <button className="ntm__footer-btn">📞 Call {member.name.split(" ")[0]}</button>
                <button className="ntm__footer-btn">💬 Message</button>
                <button
                  className="ntm__footer-btn ntm__footer-btn--nova"
                  onClick={() => { setNovaModal(null); onOpenNova && onOpenNova(`Brief me on ${member.name}, ${member.role}`); }}
                >
                  ✦ Ask NOVA
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

function DomainDashboard({ domainTab }) {
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [insightRenderKey, setInsightRenderKey] = useState(0);
  const insightsTimerRef = useRef(null);
  const isRiskCompliance = domainTab === 1;

  const theme = DOMAIN_THEME[domainTab] || DOMAIN_THEME[0];
  const tabData = DOMAIN_DASHBOARD_DATA[domainTab] || DOMAIN_DASHBOARD_DATA[0];
  const bars = tabData.bars;
  const wavesA = tabData.wavesA;
  const wavesB = tabData.wavesB;
  const timeline = ["Q1", "Q2", "Q3", "Q4"];
  const donut = [theme.score, Math.round((100 - theme.score) * 0.6), Math.round((100 - theme.score) * 0.4)];
  const ring = donut.reduce((a, b) => a + b, 0);
  const insights = DOMAIN_INSIGHTS[domainTab] || [];
  const tableRows = tabData.tableRows;
  const kpiCards = tabData.kpiCards || [
    ["Planned Costs", "4.68M"],
    ["Budget Costs", "1.09M"],
    ["Actual Costs", "0"],
    ["Planned Benefits", "0"],
    ["Actual Benefits", "0"],
  ];
  const goals = tabData.goals || [
    { label: "Prioritized", value: "66", tone: theme.accent },
    { label: "At Risk", value: "6", tone: theme.secondary },
    { label: "Completed", value: "30", tone: "#57e6d8" },
  ];
  const reportTitle = tabData.reportTitle || "Top Portfolios";
  const perfTitle = tabData.perfTitle || "Planned vs Budget Mix";
  const bubbleTitle = tabData.bubbleTitle || "Top Goals Momentum";
  const tabRingMetrics = DOMAIN_RING_METRICS[domainTab] || DOMAIN_RING_METRICS[0];
  const ringMetrics = [
    { label: "Overall Score", value: theme.score, color: theme.accent },
    ...tabRingMetrics,
  ];
  const bubbleBase = [
    { x: 8, y: 24, size: 14 }, { x: 16, y: 68, size: 22 }, { x: 24, y: 40, size: 16 },
    { x: 33, y: 74, size: 28 }, { x: 41, y: 28, size: 18 }, { x: 50, y: 56, size: 34 },
    { x: 59, y: 20, size: 14 }, { x: 67, y: 66, size: 24 }, { x: 75, y: 38, size: 30 },
    { x: 83, y: 78, size: 20 }, { x: 90, y: 26, size: 26 }, { x: 96, y: 52, size: 17 },
  ];
  const toneSet = [theme.accent, theme.secondary, "#57e6d8", "#7ecbff", "#f6a54f", "#c785ff", "#6dffcf", "#ff8fd9"];
  const bubbleCloud = bubbleBase.map((pt, i) => {
    const shift = (domainTab * 3) % 9;
    const nextX = Math.max(4, Math.min(98, pt.x + (i % 2 ? shift : -shift)));
    const nextY = Math.max(8, Math.min(82, pt.y + (i % 3 ? shift : -shift)));
    return {
      id: `b-${domainTab}-${i}`,
      x: nextX,
      y: nextY,
      size: pt.size,
      color: toneSet[(i + domainTab) % toneSet.length]
    };
  });
  const tabLinkSets = [
    WORKSPACE_LINKS.strategy,
    WORKSPACE_LINKS.rc,
    WORKSPACE_LINKS.ai,
    WORKSPACE_LINKS.security,
    WORKSPACE_LINKS.itops,
  ];
  const actionLinks = (tabLinkSets[domainTab] || []).slice(0, 5);
  const complianceScore = 89;
  const complianceTarget = 80;
  const complianceGap = complianceScore - complianceTarget;
  const authorityDocuments = [
    { name: "EU DORA - Regulation (EU) 2022/2554", priority: 0, score: 100, cases: 0 },
    { name: "FCA Consumer Duty Framework", priority: 1, score: 96, cases: 2 },
    { name: "Operational Resilience Policy", priority: 0, score: 92, cases: 1 },
    { name: "Third-Party ICT Risk Standard", priority: 2, score: 88, cases: 3 },
    { name: "Business Continuity & Incident Playbook", priority: 0, score: 94, cases: 1 },
  ];
  const riskProfileStats = [
    { label: "Top Risks", value: "9", tone: theme.accent },
    { label: "Net Loss - year to date", value: "£0.3M", tone: "#f6a54f" },
    { label: "KRI Breaches", value: "0", tone: "#57e6d8" },
  ];
  const riskCategoryData = [
    { label: "Operational", values: [{ name: "Medium", value: 22, color: "#f6a54f" }, { name: "Low", value: 15, color: "#8bd425" }, { name: "High", value: 12, color: "#ff6b57" }, { name: "Critical", value: 7, color: "#8c3157" }, { name: "Very Low", value: 10, color: "#0fa958" }] },
    { label: "IT", values: [{ name: "Medium", value: 5, color: "#f6a54f" }, { name: "Low", value: 8, color: "#8bd425" }, { name: "High", value: 8, color: "#ff6b57" }, { name: "Critical", value: 1, color: "#8c3157" }, { name: "Very Low", value: 1, color: "#0fa958" }] },
    { label: "Legal/Regulatory", values: [{ name: "Medium", value: 9, color: "#f6a54f" }, { name: "Low", value: 8, color: "#8bd425" }, { name: "High", value: 1, color: "#ff6b57" }, { name: "Critical", value: 0, color: "#8c3157" }, { name: "Very Low", value: 0, color: "#0fa958" }] },
    { label: "Cyber", values: [{ name: "Medium", value: 3, color: "#f6a54f" }, { name: "Low", value: 3, color: "#8bd425" }, { name: "High", value: 4, color: "#ff6b57" }, { name: "Critical", value: 0, color: "#8c3157" }, { name: "Very Low", value: 0, color: "#0fa958" }] },
    { label: "Financial", values: [{ name: "Medium", value: 2, color: "#f6a54f" }, { name: "Low", value: 1, color: "#8bd425" }, { name: "High", value: 3, color: "#ff6b57" }, { name: "Critical", value: 0, color: "#8c3157" }, { name: "Very Low", value: 0, color: "#0fa958" }] },
    { label: "Market", values: [{ name: "Medium", value: 1, color: "#f6a54f" }, { name: "Low", value: 1, color: "#8bd425" }, { name: "High", value: 0, color: "#ff6b57" }, { name: "Critical", value: 0, color: "#8c3157" }, { name: "Very Low", value: 0, color: "#0fa958" }] },
  ];
  const maxRiskCategoryTotal = Math.max(...riskCategoryData.map((row) => row.values.reduce((sum, item) => sum + item.value, 0)));
  const heatmapCells = [
    ["0", "0", "2"],
    ["0", "0", "0"],
    ["0", "0", "0"],
  ];
  const heatmapLabelsX = ["Low", "Medium", "High"];
  const heatmapLabelsY = ["Almost Certain", "Likely", "Unlikely"];
  const heatmapTones = [
    ["#f6c45b", "#ef2139", "#ef2139"],
    ["#338f09", "#f6c45b", "#ef2139"],
    ["#338f09", "#338f09", "#f6c45b"],
  ];

  useEffect(() => () => {
    if (insightsTimerRef.current) clearTimeout(insightsTimerRef.current);
  }, []);

  const handleRefreshInsights = () => {
    if (insightsLoading) return;
    setInsightsLoading(true);
    if (insightsTimerRef.current) clearTimeout(insightsTimerRef.current);
    insightsTimerRef.current = setTimeout(() => {
      setInsightsLoading(false);
      setInsightRenderKey((v) => v + 1);
    }, 3000);
  };

  const chartFrame = { left: 1.5, right: 99.2, top: 12, bottom: 74, fillBottom: 86, labelY: 94 };
  const allWaveVals = [...wavesA, ...wavesB];
  const waveMin = Math.min(...allWaveVals);
  const waveMax = Math.max(...allWaveVals);
  const waveRange = Math.max(1, waveMax - waveMin);
  const xAt = (i) => chartFrame.left + (i / (wavesA.length - 1)) * (chartFrame.right - chartFrame.left);
  const yAt = (v) => chartFrame.bottom - ((v - waveMin) / waveRange) * (chartFrame.bottom - chartFrame.top);
  const linePoints = (arr) => arr.map((v, i) => ({ x: xAt(i), y: yAt(v) }));
  const smoothPath = (pts) => {
    const clean = (pts || []).filter((p) => p && Number.isFinite(p.x) && Number.isFinite(p.y));
    if (clean.length < 2) return "";
    if (clean.length === 2) return `M${clean[0].x},${clean[0].y} L${clean[1].x},${clean[1].y}`;

    // Catmull-Rom style cubic conversion gives rounded, organic wave peaks.
    let d = `M${clean[0].x},${clean[0].y}`;
    for (let i = 0; i < clean.length - 1; i += 1) {
      const p0 = clean[i - 1] || clean[i];
      const p1 = clean[i];
      const p2 = clean[i + 1];
      const p3 = clean[i + 2] || p2;
      const c1x = p1.x + (p2.x - p0.x) / 6;
      const c1y = p1.y + (p2.y - p0.y) / 6;
      const c2x = p2.x - (p3.x - p1.x) / 6;
      const c2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
    }
    return d;
  };
  const linePath = (arr) => smoothPath(linePoints(arr));
  const areaPath = (arr) => {
    const pts = linePoints(arr);
    if (!pts.length) return "";
    const d = smoothPath(pts);
    return `${d} L${pts[pts.length - 1].x},${chartFrame.fillBottom} L${pts[0].x},${chartFrame.fillBottom} Z`;
  };
  const months = timeline;
  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const val = waveMax - (i * waveRange) / 4;
    return { val: Math.round(val), y: yAt(val) };
  });

  const glassCard = {
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 12,
    background: "linear-gradient(140deg, rgba(14,105,96,0.2), rgba(6,44,40,0.2))",
    backdropFilter: "blur(18px) saturate(1.15)",
    WebkitBackdropFilter: "blur(18px) saturate(1.15)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.13), 0 10px 26px rgba(2,5,15,0.36)",
  };

  return (
    <div
      style={{
        height: "100%",
        background: "linear-gradient(145deg, rgba(5,44,45,0.78) 0%, rgba(4,32,35,0.72) 45%, rgba(3,24,28,0.76) 100%)",
        border: "1px solid rgba(255,255,255,0.14)",
        borderRadius: 16,
        padding: 14,
        display: "grid",
        gridTemplateRows: "minmax(0,1fr) auto",
        gap: 10,
        overflow: "hidden",
        boxShadow: "0 24px 50px rgba(0,0,0,0.35)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2.1fr 1fr",
          gridTemplateRows: "minmax(0,1fr) minmax(0,.85fr)",
          gap: 10,
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <div style={{ ...glassCard, padding: 12, display: "grid", gridTemplateRows: "auto 1fr auto", gap: 8, overflow: "hidden", gridColumn: "1", gridRow: "1" }}>
          <div style={{ color: "#f0eaff", fontSize: 20, fontWeight: 700 }}>{theme.ringTitle}</div>
          <div style={{ display: "grid", gridTemplateRows: "1fr auto", alignItems: "center", justifyItems: "center", minHeight: 0 }}>
            <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", minHeight: 0 }}>
              <g transform="translate(60 60)">
                {ringMetrics.map((metric, i) => {
                  const r = 42 - i * 7;
                  const val = metric.value;
                  const c = 2 * Math.PI * r;
                  const dash = `${(val / ring) * c} ${c}`;
                  const color = metric.color;
                  return (
                    <g key={i} transform="rotate(-90)">
                      <circle r={r} cx="0" cy="0" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                      <circle r={r} cx="0" cy="0" fill="none" stroke={color} strokeWidth="6" strokeDasharray={dash} strokeLinecap="round" />
                    </g>
                  );
                })}
                <text x="0" y="0" fill="#fff" textAnchor="middle" dominantBaseline="middle" fontSize="16" fontWeight="700">{theme.score}</text>
              </g>
            </svg>
            
          </div>
          <div style={{ display: "grid", gap: 6 }}>
            {ringMetrics.map((metric) => (
              <div key={metric.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "5px 8px", background: "rgba(255,255,255,0.03)" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#d8d1ff", fontSize: 12, whiteSpace: "nowrap" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: metric.color, flexShrink: 0 }} />
                  {metric.label}
                </span>
                <span style={{ color: metric.color, fontSize: 12, fontWeight: 700 }}>{metric.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...glassCard, padding: 12, minWidth: 0, display: "grid", gridTemplateRows: "auto 1fr", gap: 10, overflow: "hidden", gridColumn: "2", gridRow: "1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
            <div>
              <div style={{ color: "#f0eaff", fontWeight: 700, fontSize: 24, letterSpacing: ".01em" }}>{isRiskCompliance ? "Compliance Score" : theme.title}</div>
              <div style={{ color: "#b9afe8", fontSize: 15, marginTop: 2 }}>
                {isRiskCompliance ? "Stable since April 2" : `Last quarter: ${theme.delta}`}
              </div>
              {isRiskCompliance && (
                <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 10 }}>
                  <span style={{ color: "#f5fff8", fontSize: 56, fontWeight: 700, lineHeight: 0.95 }}>{complianceScore}%</span>
                  <span style={{ color: "#b9afe8", fontSize: 16 }}>Target {complianceTarget}% | Gap {complianceGap}%</span>
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {["Daily", "Weekly", "Quarterly", "Monthly", "Yearly"].map((p, i) => (
                <span key={p} style={{ fontSize: 12, padding: "5px 10px", borderRadius: 8, color: i === 2 ? "#fff" : "#a99fe3", background: i === 2 ? "rgba(255,255,255,0.12)" : "transparent", border: "1px solid rgba(255,255,255,0.15)", fontFamily: "DM Mono, monospace", letterSpacing: ".04em" }}>
                  {p}
                </span>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: "100%", height: "100%", minHeight: 0, borderRadius: 8, background: "linear-gradient(180deg, rgba(9,84,79,0.24), rgba(5,37,39,0.08))" }}>
            <defs>
              <linearGradient id={`gradA-${domainTab}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={theme.accent} stopOpacity="0.38" />
                <stop offset="58%" stopColor="#8a2f9f" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#2b2e7a" stopOpacity="0.02" />
              </linearGradient>
              <filter id={`lineGlowA-${domainTab}`} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="0.95" floodColor={theme.accent} floodOpacity="0.6" />
              </filter>
            </defs>
            {(Array.isArray(yTicks) ? yTicks : []).filter(Boolean).map((tick, i) => {
              const ty = Number.isFinite(tick?.y) ? tick.y : chartFrame.bottom;
              const tval = Number.isFinite(tick?.val) ? tick.val : "";
              return (
                <g key={`yt-${i}`}>
                <line x1={chartFrame.left} y1={ty} x2={chartFrame.right} y2={ty} stroke="rgba(255,255,255,0.27)" strokeWidth="0.24" strokeDasharray="0.7 1.3" />
                <line x1={chartFrame.left - 0.95} y1={ty} x2={chartFrame.left} y2={ty} stroke="rgba(255,255,255,0.56)" strokeWidth="0.36" />
                <foreignObject
                  x={chartFrame.left - 6.6}
                  y={ty - 1.15}
                  width="5"
                  height="2.6"
                  style={{ overflow: "visible" }}
                >
                  <div
                    xmlns="http://www.w3.org/1999/xhtml"
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                    }}
                  >
                    <span
                      style={{
                        color: "rgba(255,255,255,0.84)",
                        fontSize: "11px",
                        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                        fontWeight: 600,
                        lineHeight: 1,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {tval}
                    </span>
                  </div>
                </foreignObject>
              </g>
            );
          })}
            <path d={areaPath(wavesA)} fill={`url(#gradA-${domainTab})`} />
            <path d={linePath(wavesA)} stroke={theme.accent} strokeWidth="0.68" fill="none" strokeLinecap="round" strokeLinejoin="round" filter={`url(#lineGlowA-${domainTab})`} shapeRendering="geometricPrecision" />
          </svg>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#8f86ca", fontSize: 13, marginTop: -12, padding: "0 2px" }}>
            {(Array.isArray(months) ? months : []).filter(Boolean).map((m) => <span key={m}>{m}</span>)}
          </div>
        </div>

        <div style={{ ...glassCard, padding: 12, display: "grid", gridTemplateRows: "auto 1fr", minHeight: 0, overflow: "hidden", gridColumn: "3", gridRow: "1 / span 2" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <div style={{ color: "#f0eaff", fontSize: 18, fontWeight: 700 }}>Insights</div>
            <button
              className="ceo-insights-refresh-icon"
              onClick={handleRefreshInsights}
              disabled={insightsLoading}
              aria-label="Refresh insights"
              title="Refresh insights"
            >
              <span className="ceo-news-sparkle" style={{ pointerEvents: "none" }}>
                <svg viewBox="0 0 20 20" width="20" height="20" fill="none">
                  <path d="M10 1C10 1 11 5.8 11.9 8C14.1 9 19 10 19 10C19 10 14.1 11 11.9 12C11 14.2 10 19 10 19C10 19 9 14.2 8.1 12C5.9 11 1 10 1 10C1 10 5.9 9 8.1 8C9 5.8 10 1 10 1Z" fill="currentColor" />
                  <path d="M16.5 2.5C16.5 2.5 16.9 4 17.2 5C18.2 5.4 19.5 5.4 19.5 5.4C19.5 5.4 18.2 5.9 17.2 6.3C16.9 7.3 16.5 8.5 16.5 8.5C16.5 8.5 16.1 7.3 15.8 6.3C14.8 5.9 13.5 5.4 13.5 5.4C13.5 5.4 14.8 5.4 15.8 5C16.1 4 16.5 2.5 16.5 2.5Z" fill="currentColor" opacity="0.6" />
                </svg>
              </span>
            </button>
          </div>
          {insightsLoading ? (
            <div className="ceo-insights-loader-wrap">
              <div className="ceo-insights-loader ceo-insights-loader--gradient">
                <span className="ceo-insights-loader__ring ceo-insights-loader__ring--1" />
                <span className="ceo-insights-loader__ring ceo-insights-loader__ring--2" />
                <span className="ceo-insights-loader__ring ceo-insights-loader__ring--3" />
               
              </div>
              <div className="ceo-insights-loader__text">Refreshing insights</div>
              <div className="ceo-insights-loader__subtext">Generating data — please wait.</div>
              <div className="ceo-insights-loader__pulse-dots">
                <span />
                <span />
                <span />
              </div>
            </div>
          ) : (
            <div key={`insights-${insightRenderKey}`} style={{ overflowY: "auto", display: "grid", gap: 8, paddingRight: 2, alignContent: "start" }}>
              {insights.map((insight, i) => (
                <div key={`${insightRenderKey}-${i}-${insight.slice(0, 16)}`} className="ceo-insights-card" style={{ border: "1px solid rgba(255,255,255,0.09)", borderLeft: `3px solid ${i % 2 ? theme.secondary : theme.accent}`, borderRadius: 8, padding: "10px 10px", color: "#cfc7ff", fontSize: 14, lineHeight: 1.45, background: "rgba(255,255,255,0.02)" }}>
                  {insight}
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.45fr 1fr", gap: 10, minHeight: 0, overflow: "hidden", gridColumn: "1 / span 2", gridRow: "2" }}>
          <div style={{ display: "grid", gridTemplateRows: "minmax(0, 1fr) minmax(196px, 1fr)", gap: 10, minHeight: 0, overflow: "visible" }}>
            <div style={{ ...glassCard, padding: 12, overflow: "hidden", minHeight: 0, display: "grid", gridTemplateRows: "auto 1fr" }}>
              <div style={{ color: "#eee8ff", fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{isRiskCompliance ? "Authority Document List" : reportTitle}</div>
              {isRiskCompliance ? (
                <div style={{ display: "grid", gap: 8, overflow: "auto", alignContent: "start" }}>
                  {authorityDocuments.map((doc) => (
                    <div key={doc.name} style={{ display: "grid", gridTemplateColumns: "1.9fr .5fr .6fr .5fr", gap: 10, alignItems: "center", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 12px", color: "#c7beff", fontSize: 12, background: "rgba(255,255,255,0.02)" }}>
                      <span style={{ color: "#f2f7ff" }}>{doc.name}</span>
                      <span style={{ color: doc.priority > 0 ? "#ff8b7a" : "#8de6b5", textAlign: "center" }}>{doc.priority}</span>
                      <span style={{ display: "inline-flex", justifyContent: "center" }}>
                        <span style={{ minWidth: 44, textAlign: "center", padding: "3px 8px", borderRadius: 999, color: "#06191c", background: "linear-gradient(90deg, #71f7b0, #a8ff8d)", fontWeight: 700 }}>{doc.score}</span>
                      </span>
                      <span style={{ textAlign: "right", color: "#d4ccff" }}>{doc.cases}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: "grid", gap: 7, overflow: "auto", alignContent: "start" }}>
                  {tableRows.map((r) => (
                    <div key={r.title} style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr 1.2fr", gap: 10, alignItems: "center", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 10px", color: "#c7beff", fontSize: 12 }}>
                      <span>{r.title}</span>
                      <span style={{ color: "#a79de6" }}>{r.owner}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ flex: 1, height: 7, background: "rgba(255,255,255,0.12)", borderRadius: 999 }}>
                          <span style={{ display: "block", width: `${r.progress}%`, height: "100%", background: `linear-gradient(90deg, ${theme.secondary}, ${theme.accent})`, borderRadius: 999 }} />
                        </span>
                        <span style={{ minWidth: 34, textAlign: "right", fontWeight: 600 }}>{r.progress}%</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ ...glassCard, padding: 12, overflow: "hidden", minHeight: 0, display: "grid", gridTemplateRows: "auto 1fr", background: "rgba(255,255,255,0.03)" }}>
              <div style={{ color: "#f0eaff", fontSize: 19, fontWeight: 700, marginBottom: 8 }}>{isRiskCompliance ? "Risk Profile Overview" : "Top Goals"}</div>
              {isRiskCompliance ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10, minHeight: 0 }}>
                  {riskProfileStats.map((item) => (
                    <div key={item.label} style={{ border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "18px 14px 36px", background: "rgba(255,255,255,0.02)", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", gap: 18, textAlign: "center" }}>
                      <div style={{ color: "rgba(255,255,255,0.92)", fontSize: 15, fontWeight: 700, lineHeight: 1.2 }}>{item.label}</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", color: item.tone, fontSize: item.label === "Net Loss - year to date" ? 28 : 40, fontWeight: 800, lineHeight: 1.08 }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10, alignItems: "stretch", minHeight: 0 }}>
                  {goals.map((it) => (
                    <div key={it.label} style={{ border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "18px 14px 16px", background: "rgba(255,255,255,0.02)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18, minHeight: 0, height: "76%", overflow: "visible" }}>
                      <div style={{ fontSize: 15, color: "rgba(255,255,255,0.92)", textAlign: "center", fontWeight: 700, lineHeight: 1.2, wordBreak: "break-word" }}>{it.label}</div>
                      <div style={{ fontSize: "40px", fontWeight: 800, color: it.tone, textAlign: "center", lineHeight: 1.14, wordBreak: "break-word", paddingBottom: 16 }}>{it.value}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ ...glassCard, padding: 12, display: "grid", gridTemplateRows: "1fr 1fr", gap: 10, minHeight: 0, overflow: "hidden" }}>
            <div style={{ borderRadius: 8, border: "1px solid rgba(255,255,255,0.14)", padding: 10, display: "grid", gridTemplateRows: "auto 1fr auto", minHeight: 0, background: "rgba(255,255,255,0.03)" }}>
              <div style={{ color: "#f0eaff", fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{isRiskCompliance ? "Risk Heatmap" : perfTitle}</div>
              {isRiskCompliance ? (
                <div style={{ display: "grid", gridTemplateColumns: "70px repeat(3, 1fr)", gridTemplateRows: "repeat(3, minmax(0, 1fr))", gap: 2, minHeight: 0 }}>
                  {heatmapLabelsY.map((label, rowIdx) => (
                    <React.Fragment key={label}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "#c9d4df", fontSize: 11, paddingRight: 6, textAlign: "center" }}>{label}</div>
                      {heatmapLabelsX.map((_, colIdx) => (
                        <div key={`${label}-${colIdx}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8, background: heatmapTones[rowIdx][colIdx], color: "#fff", fontWeight: 700, fontSize: 16, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.16)" }}>
                          <span style={{ minWidth: 24, textAlign: "center", padding: "3px 7px", borderRadius: 6, background: "rgba(255,255,255,0.22)", fontSize: 13 }}>{heatmapCells[rowIdx][colIdx]}</span>
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: "100%" }}>
                  {bars.map((b, i) => (
                    <div key={i} style={{ flex: 1, height: "100%", display: "flex", alignItems: "flex-end" }}>
                      <span style={{ width: "100%", height: `${b}%`, minHeight: 18, borderRadius: 5, background: i % 2 ? `linear-gradient(180deg, ${theme.secondary}, rgba(255,255,255,0.12))` : `linear-gradient(180deg, ${theme.accent}, rgba(255,255,255,0.12))` }} />
                    </div>
                  ))}
                </div>
              )}
              <div style={{ display: "flex", justifyContent: isRiskCompliance ? "flex-end" : "space-between", color: "#8f86ca", fontSize: 13, marginTop: 4 }}>
                {isRiskCompliance ? (
                  <div style={{ display: "grid", gridTemplateColumns: "70px repeat(3, 1fr)", width: "100%", gap: 2 }}>
                    <div />
                    {heatmapLabelsX.map((label) => <span key={label} style={{ textAlign: "center" }}>{label}</span>)}
                  </div>
                ) : (
                  timeline.map((q) => <span key={`mix-${q}`}>{q}</span>)
                )}
              </div>
            </div>
            <div style={{ borderRadius: 8, border: "1px solid rgba(255,255,255,0.14)", padding: 10, display: "grid", gridTemplateRows: "auto 1fr auto", minHeight: 0, background: "rgba(255,255,255,0.03)" }}>
              <div style={{ color: "#f0eaff", fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{isRiskCompliance ? "Risk by Category" : bubbleTitle}</div>
              {isRiskCompliance ? (
                <div style={{ display: "grid", gap: 10, alignContent: "start", minHeight: 0, overflow: "auto" }}>
                  {riskCategoryData.map((row) => {
                    const total = row.values.reduce((sum, item) => sum + item.value, 0);
                    return (
                      <div key={row.label} style={{ display: "grid", gridTemplateColumns: "106px 1fr", gap: 10, alignItems: "center" }}>
                        <div style={{ color: "#c7d1df", fontSize: 12 }}>{row.label}</div>
                        <div style={{ display: "flex", height: 18, borderRadius: 999, overflow: "hidden", background: "rgba(255,255,255,0.06)" }}>
                          {row.values.map((item) => (
                            <div key={item.name} style={{ width: `${(item.value / maxRiskCategoryTotal) * 100}%`, minWidth: item.value ? 10 : 0, background: item.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 700 }}>
                              {item.value ? item.value : ""}
                            </div>
                          ))}
                          {total < maxRiskCategoryTotal && <div style={{ flex: 1, background: "transparent" }} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ position: "relative", height: "100%", minHeight: 96, borderRadius: 8, background: "rgba(255,255,255,0.01)", overflow: "hidden" }}>
                  {(Array.isArray(bubbleCloud) ? bubbleCloud : []).map((pt, i) => {
                    const safe = pt && typeof pt === "object"
                      ? pt
                      : { id: `fallback-${i}`, x: 50, y: 50, size: 10, color: theme.accent };
                    return (
                      <span
                        className="ceo-goal-bubble"
                        key={safe.id || `b-${i}`}
                        style={{
                          position: "absolute",
                          left: `${Number.isFinite(safe.x) ? safe.x : 50}%`,
                          top: `${Number.isFinite(safe.y) ? safe.y : 50}%`,
                          width: Number.isFinite(safe.size) ? safe.size : 10,
                          height: Number.isFinite(safe.size) ? safe.size : 10,
                          transform: "translate(-50%, -50%)",
                          borderRadius: "50%",
                          background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.75) 0%, ${safe.color || theme.accent} 34%, ${safe.color || theme.accent} 62%, rgba(0,0,0,0) 100%)`,
                          opacity: Number.isFinite(safe.opacity) ? safe.opacity : 1,
                          boxShadow: `0 0 14px ${(safe.color || theme.accent)}55, 0 0 30px ${(safe.color || theme.accent)}26`,
                          animationDuration: `${2.2 + (i % 5) * 0.35}s`,
                          animationDelay: `${(i % 6) * 0.18}s`,
                        }}
                      />
                    );
                  })}
                </div>
              )}
              <div style={{ display: "flex", justifyContent: isRiskCompliance ? "center" : "space-between", gap: isRiskCompliance ? 18 : 0, color: "#8f86ca", fontSize: 13, marginTop: 6, flexWrap: "wrap" }}>
                {isRiskCompliance ? (
                  ["Medium", "Low", "High", "Critical", "Very Low"].map((label, idx) => {
                    const colors = ["#f6a54f", "#8bd425", "#ff6b57", "#8c3157", "#0fa958"];
                    return (
                      <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 9, height: 9, borderRadius: 2, background: colors[idx] }} />
                        {label}
                      </span>
                    );
                  })
                ) : (
                  timeline.map((m) => <span key={m}>{m}</span>)
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ ...glassCard, padding: 10, display: "flex", alignItems: "center", gap: 8, overflowX: "auto", overflowY: "hidden" }}>
        <div style={{ color: "#dce8ff", fontSize: 14, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", marginRight: 6, whiteSpace: "nowrap" }}>
          Workspaces
        </div>
        {actionLinks.map((link) => (
          <button
            key={link.label}
            onClick={() => window.open(link.url, "_blank", "noopener,noreferrer")}
            style={{
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "8px 12px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
              color: "#e9f1ff",
              fontSize: 14,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            <span>{link.label}</span>
            <span style={{ color: theme.accent, fontWeight: 700 }}>↗</span>
          </button>
        ))}
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────

export default function CEOLens({ onOpenNova }) {
  const [activeTab,   setActiveTab]   = useState(0);
  const [domainTab, setDomainTab] = useState(0);
  const [activeCard,  setActiveCard]  = useState(null);
  const [novaModal,   setNovaModal]   = useState(null);
  const [newsModal,   setNewsModal]   = useState(null);
  const [appsOpen,    setAppsOpen]    = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen,  setSearchOpen]  = useState(false);

  const searchRef      = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (!appsOpen) return;
    const close = () => setAppsOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [appsOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const close = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [searchOpen]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) searchInputRef.current.focus();
  }, [searchOpen]);

  return (
    <>
    <div className="ceo-lens">

      {/* ── TOP NAV ── */}
      <nav className="ceo-nav">
        <div className="ceo-nav__brand">
          <img className="ceo-nav__brand-logo" src="/0be3634d2bec6a90ea6ff71ec891bfc0.iix" alt="Alectri Bank" />
        </div>

        <div className="ceo-nav__tabs-center" style={{position: "absolute", left: "200px"}}>
          {TABS.map((tab, i) => (
            <button
              key={tab}
              className={`ceo-tab${activeTab === i ? " active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="ceo-nav__search-region" style={{position: "absolute", left:"1000px"}} ref={searchRef} onClick={e => e.stopPropagation()}>
          {searchOpen && (
            <div className="ceo-nav__search-slot">
              <div className="ceo-nav__search-shell">
                <input
                  ref={searchInputRef}
                  className="ceo-nav__search-input"
                  style={searchInputStyle}
                  type="text"
                  value={searchQuery}
                  placeholder="Search..."
                  onChange={e => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button className="ceo-nav__search-clear" aria-label="Clear" onClick={() => setSearchQuery("")}>×</button>
                )}
              </div>
            </div>
          )}
        </div>

<div className="ceo-nav__actions" style={{ alignSelf: "center" }}>
          <button
            className={`ceo-nav__icon-btn${searchOpen ? " ceo-nav__icon-btn--active" : ""}`}
            aria-label="Search"
            onClick={e => { e.stopPropagation(); setSearchOpen(o => !o); }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.4" />
              <line x1="11.5" y1="11.5" x2="16" y2="16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>

          <div className="ceo-nav__apps-wrap">
            <button className="ceo-nav__icon-btn" aria-label="Apps" onClick={() => setAppsOpen(o => !o)}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="1"  y="1"  width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="7"  y="1"  width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="13" y="1"  width="4" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="1"  y="7"  width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="7"  y="7"  width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="13" y="7"  width="4" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="1"  y="13" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="7"  y="13" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="13" y="13" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            {appsOpen && (
              <div className="ceo-apps-dropdown" onClick={e => e.stopPropagation()}>
                {[
                  { label: "Inbox",      dot: true,  icon: <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/><polyline points="3,5 12,13 21,5" stroke="currentColor" strokeWidth="1.5"/></svg> },
                  { label: "POS System", dot: false, icon: <svg viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><line x1="4" y1="17" x2="20" y2="17" stroke="currentColor" strokeWidth="1.5"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="1.5"/><line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="1.5"/></svg> },
                  { label: "Calendar",   dot: false, icon: <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" strokeWidth="1.5"/><line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.5"/><line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="1.5"/><line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="1.5"/></svg> },
                  { label: "Helper",     dot: false, icon: <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/><line x1="6" y1="8" x2="12" y2="8" stroke="currentColor" strokeWidth="1.5"/><line x1="6" y1="11" x2="10" y2="11" stroke="currentColor" strokeWidth="1.5"/></svg> },
                  { label: "Settings",   dot: true,  icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
                  { label: "Widgets",    dot: false, icon: <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="13" y="3" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="3" y="13" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="13" y="13" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg> },
                ].map(app => (
                  <div key={app.label} className="ceo-apps-item">
                    {app.dot && <span className="ceo-apps-item__dot" />}
                    <div className="ceo-apps-item__icon">{app.icon}</div>
                    <div className="ceo-apps-item__label">{app.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="ceo-nav__notif-wrap">
            <button className="ceo-nav__icon-btn ceo-nav__icon-btn--notif" aria-label="Notifications">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 1.5C6.1 1.5 3.75 3.85 3.75 6.75V10.5L2.25 12v.75h13.5V12L14.25 10.5V6.75C14.25 3.85 11.9 1.5 9 1.5Z" stroke="currentColor" strokeWidth="1.3" />
                <path d="M7.5 13.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <span className="ceo-nav__notif-badge">3</span>
            </button>
          </div>

          <div className="ceo-nav__avatar-wrap" title="Profile">
            <SnImg username="current_user" name="Me" className="ceo-nav__avatar" photo="15f8bd192fea76507a7fc13cbfa4e387" />
          </div>
        </div>
      </nav>

      {/* ── VIEWS ── */}
      <div className="ceo-content">

        {/* ── TAB 0: CEO LENS DASHBOARD ── */}
        {/* ── TAB 0: CEO LENS — DOMAIN TABS ── */}
        {activeTab === 0 && (
          <div className="ceo-view" style={{ display: 'flex', flexDirection: 'column', gap: 0, padding: '0', height: '100%', overflow: 'hidden' }}>
            {/* Domain sub-tab bar */}
            <div style={{
              display: 'flex', gap: 0, padding: '12px 24px 0',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              flexShrink: 0,
            }}>
              {DOMAIN_TABS.map((tab, i) => (
                <button key={tab} onClick={() => setDomainTab(i)} style={{
                  padding: '8px 18px', fontSize: 10, cursor: 'pointer',
                  background: 'transparent', border: 'none',
                  borderBottom: domainTab === i ? '2px solid #00e5ff' : '2px solid transparent',
                  color: domainTab === i ? '#00e5ff' : 'rgba(255,255,255,1)',
                  fontFamily: 'DM Mono,monospace', letterSpacing: '.1em',
                  textTransform: 'uppercase', transition: 'all .15s',
                  marginBottom: -1,
                }}>
                  {tab}
                </button>
              ))}
            </div>
        
            {/* Domain content */}
            <div style={{ flex: 1, overflow: 'hidden', padding: '12px 16px 16px' }}>
              <DomainDashboard domainTab={domainTab} />
            </div>
          </div>
        )}

        {/* ── TAB 1: NEWS FEED ── */}
        {activeTab === 1 && (
          <div className="ceo-view ceo-news">
            <div className="ceo-section-title">Intelligence Feed</div>
            <div className="ceo-news__grid">
              {NEWS.map((n, i) => (
                <div
                  key={i}
                  className={`ceo-news-card${n.hero ? " ceo-news-card--hero" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setNewsModal(n)}
                >
                  {/* top row: category tag + (hero: pulse dot) + source tags */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {n.hero && <span className="ceo-news-alert-dot" />}
                      <span className="ceo-news-card__tag" style={n.hero ? { color: "#f87171", borderColor: "rgba(248,113,113,0.45)" } : {}}>{n.tag}</span>
                    </div>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "flex-end", flexShrink: 0, maxWidth: "60%" }}>
                      {n.sources.map(src => {
                        const s = SOURCE_STYLES[src] || SOURCE_STYLES["Web"];
                        return (
                          <span key={src} style={{ fontSize: 10, padding: "2px 7px", borderRadius: 4, background: s.bg, border: `1px solid ${s.border}`, color: s.color, fontFamily: "DM Mono, monospace", letterSpacing: ".04em", whiteSpace: "nowrap" }}>
                            {src}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <div className="ceo-news-card__title" style={n.hero ? { fontSize: 18 } : {}}>{n.title}</div>
                  <div className="ceo-news-card__body">{n.body}</div>
                  {/* hero metrics row */}
                  {n.hero && n.metrics && (
                    <div style={{ display: "flex", gap: 24, marginTop: 4, padding: "10px 16px", background: "rgba(248,113,113,0.05)", borderRadius: 8, border: "1px solid rgba(248,113,113,0.14)" }}>
                      {n.metrics.map(m => (
                        <div key={m.label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <span style={{ fontSize: 20, fontWeight: 700, color: "#f87171", letterSpacing: "-0.02em", lineHeight: 1.1 }}>{m.value}</span>
                          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontFamily: "DM Mono, monospace", letterSpacing: ".04em" }}>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {/* footer: timestamp + sparkle */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: 4 }}>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.28)", fontFamily: "DM Mono, monospace" }}>{n.time}</span>
                    <span className="ceo-news-sparkle" style={{ color: "#8ff8f0" }} aria-label="View full article">
                      <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
                        <path d="M10 1C10 1 11 5.8 11.9 8C14.1 9 19 10 19 10C19 10 14.1 11 11.9 12C11 14.2 10 19 10 19C10 19 9 14.2 8.1 12C5.9 11 1 10 1 10C1 10 5.9 9 8.1 8C9 5.8 10 1 10 1Z" fill="currentColor" />
                        <path d="M16.5 2.5C16.5 2.5 16.9 4 17.2 5C18.2 5.4 19.5 5.4 19.5 5.4C19.5 5.4 18.2 5.9 17.2 6.3C16.9 7.3 16.5 8.5 16.5 8.5C16.5 8.5 16.1 7.3 15.8 6.3C14.8 5.9 13.5 5.4 13.5 5.4C13.5 5.4 14.8 5.4 15.8 5C16.1 4 16.5 2.5 16.5 2.5Z" fill="currentColor" opacity="0.6" />
                      </svg>
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ── TAB 2: BUSINESS MAP — D3 + TopoJSON ── */}
        {activeTab === 2 && <BusinessMapD3 />}

        {/* ── TAB 3: TOOLS ── */}
        {activeTab === 3 && (
          <div className="ceo-view ceo-tools">
            <div className="ceo-section-title">Integrated Tools</div>
            <div className="ceo-tools__grid">
              {TOOLS.map((t, i) => (
                <div key={i} className="ceo-tool-card">
                  <ToolIcon name={t.name} icon={t.icon} />
                  <div className="ceo-tool-card__name">{t.name}</div>
                  <div className="ceo-tool-card__desc">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 4: STOCK ──
        {activeTab === 4 && (
          <div className="ceo-view ceo-stock">
            <div className="ceo-section-title">EBC · Stock Overview</div>
            <div className="ceo-stock__header">
              <span className="ceo-stock__price">$229.40</span>
              <span className="ceo-stock__change up">▲ +4.2% today</span>
            </div>
            <svg className="ceo-chart ceo-stock__chart" viewBox="0 0 520 180" preserveAspectRatio="none">
              <defs>
                <linearGradient id="stockFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#00ff88" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon
                fill="url(#stockFill)"
                points={[
                  ...STOCK_DATA.map((d, i) => {
                    const x = (i / (STOCK_DATA.length - 1)) * 500 + 10;
                    const y = 165 - ((d.val - minStock) / (maxStock - minStock)) * 140;
                    return `${x},${y}`;
                  }),
                  "510,165", "10,165",
                ].join(" ")}
              />
              <polyline
                fill="none" stroke="#00ff88" strokeWidth="2"
                points={STOCK_DATA.map((d, i) => {
                  const x = (i / (STOCK_DATA.length - 1)) * 500 + 10;
                  const y = 165 - ((d.val - minStock) / (maxStock - minStock)) * 140;
                  return `${x},${y}`;
                }).join(" ")}
              />
            </svg>
            <div className="ceo-chart__labels">
              {STOCK_DATA.map(d => <span key={d.month}>{d.month}</span>)}
            </div>
            <div className="ceo-stock__stats">
              {[["Open","$219.80"],["High","$231.20"],["Low","$218.40"],["Vol","4.2M"],["Mkt Cap","$48.3B"],["P/E","22.4"]].map(([k, v]) => (
                <div key={k} className="ceo-stock__stat">
                  <span className="ceo-stock__stat-label">{k}</span>
                  <span className="ceo-stock__stat-value">{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        */}

        {/* ── TAB 4: EXECUTIVE HUB ── */}
       
{activeTab === 4 && (
  <div className="ceo-view ceo-org">
    <OrgChart
      activeCard={activeCard}
      setActiveCard={setActiveCard}
      setNovaModal={setNovaModal}
      novaModal={novaModal}
      onOpenNova={onOpenNova}
    />
  </div>
)}
        {/* ── TAB 5: NOVA THREADS ── */}
        {activeTab === 5 && (
          <div className="ceo-view" style={{ padding:0, height:'100%', overflow:'hidden' }}>
            <NovaThreadsTab onOpenNova={onOpenNova} />
          </div>
        )}


      </div>

    </div>

    {/* ── News modal — sibling of ceo-lens so position:fixed is always viewport-relative ── */}
    {newsModal && (
      <div className="ceo-news-modal-overlay" style= {{position: "relative", zIndex: 1000, background: "#95b09fdb", height: "100%"}} onClick={() => setNewsModal(null)}>
        <div className="ceo-news-modal" style = {{margin: "20px", padding: "20px", alignSelf: "center", background: "black", top: "300px", margin: 60, position: "fixed", borderRadius: "20px", maxWidth: "40%", left: "25%"}} onClick={e => e.stopPropagation()}>
          {/* header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
            <div>
              <span className="ceo-news-card__tag" style={{ fontSize: 11, ...(newsModal.hero ? { color: "#f87171", borderColor: "rgba(248,113,113,0.45)" } : {}) }}>{newsModal.tag}</span>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#e6ffff", marginTop: 10, lineHeight: 1.3 }}>{newsModal.title}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 6, fontFamily: "DM Mono, monospace" }}>{newsModal.time}</div>
            </div>
            <button className="ceo-news-modal__close" style= {{borderRadius: "25px"}} onClick={() => setNewsModal(null)} aria-label="Close">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <line x1="7" y1="7" x2="15" y2="15" stroke="#00e5ff" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="15" y1="7" x2="7" y2="15" stroke="#00e5ff" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          {/* sources */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
            {newsModal.sources.map(src => {
              const s = SOURCE_STYLES[src] || SOURCE_STYLES["Web"];
              return (
                <span key={src} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 6, background: s.bg, border: `1px solid ${s.border}`, color: s.color, fontFamily: "DM Mono, monospace", letterSpacing: ".04em" }}>
                  {src}
                </span>
              );
            })}
          </div>
          {/* divider */}
          <div style={{ height: 1, background: "rgba(0,229,255,0.1)", marginBottom: 20 }} />
          {/* body */}
          <div style={{ fontSize: 15, color: "rgba(200,220,240,0.85)", lineHeight: 1.8 }}>{newsModal.detail}</div>
          {/* ask nova */}
          <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "flex-end" }}>
            <button
              style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "8px 16px", borderRadius: 8, background: "rgba(0,229,255,0.06)", border: "1px solid rgba(0,229,255,0.25)", color: "#00e5ff", fontSize: 13, fontFamily: "DM Mono, monospace", letterSpacing: ".06em", cursor: "pointer" }}
              onClick={() => { setNewsModal(null); onOpenNova && onOpenNova(`Tell me more about: ${newsModal.title}`); }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", color: "#8ff8f0" }}>
                <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor"><path d="M10 1C10 1 11 5.8 11.9 8C14.1 9 19 10 19 10C19 10 14.1 11 11.9 12C11 14.2 10 19 10 19C10 19 9 14.2 8.1 12C5.9 11 1 10 1 10C1 10 5.9 9 8.1 8C9 5.8 10 1 10 1Z" /></svg>
              </span>
              Ask NOVA
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

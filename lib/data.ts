export interface SectorDomain {
  slug: string;
  name: string;
  shortName: string;
  category: "Public systems" | "Markets" | "Research & communications";
  bottleneck: string;
  intervention: string;
  outcome: string;
  outcomeContext: string;
}

export interface WiredPillar {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  inputs: string;
  value: string;
}

export interface LlmService {
  title: string;
  input: string;
  engine: string;
  output: string;
  guardrail: string;
}

export interface EngagementModel {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export interface AuditDeliverable {
  title: string;
  description: string;
}

export interface Convention {
  name: string;
  standard: string;
  enables: string;
}

export interface CaseStudyMeta {
  slug: string;
  label: string;
  title: string;
  summary: string;
  sector: string;
  geography: string;
  outcomeMetric: string;
  published: string;
  readingTime: string;
  illustrative: boolean;
  metrics: Array<{
    label: string;
    value: string;
    context: string;
  }>;
  challenge: string;
  architecture: string[];
  governance: string[];
  source: string;
}

export interface PolicyBrief {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  date: string;
  readingTime: string;
  sector: string;
  geography: string;
  pillar: string;
  outcomeMetric: string;
}

export interface Profile {
  name: string;
  role: string;
  biography: string;
  focus: string[];
}

export interface PracticePage {
  slug: string;
  eyebrow: string;
  title: string;
  introduction: string;
  method: string[];
  deliverables: AuditDeliverable[];
  engagement: string;
}

export const sectors: SectorDomain[] = [
  {
    slug: "healthcare",
    name: "Hospitals & healthcare systems",
    shortName: "Healthcare",
    category: "Public systems",
    bottleneck: "Patient, billing and capacity records do not reconcile across facilities.",
    intervention: "Connect registration, bed, referral and billing events to a shared operating view.",
    outcome: "Time from admission to placement",
    outcomeContext: "tracked by facility and service line",
  },
  {
    slug: "government",
    name: "Government & public sector",
    shortName: "Government",
    category: "Public systems",
    bottleneck: "Programme teams cannot trace an application from intake through payment.",
    intervention: "Unify service identifiers, district hierarchies and case milestones.",
    outcome: "Application turnaround",
    outcomeContext: "with exception and leakage checks",
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    shortName: "E-commerce",
    category: "Markets",
    bottleneck: "Demand, inventory, fulfilment and returns are planned in separate systems.",
    intervention: "Join order and stock events to identify conversion and return drivers.",
    outcome: "Return rate by product cohort",
    outcomeContext: "alongside inventory availability",
  },
  {
    slug: "political-communications",
    name: "Political communications",
    shortName: "Political communications",
    category: "Research & communications",
    bottleneck: "Field feedback, public signals and campaign activity use inconsistent geographies.",
    intervention: "Standardise booth and constituency references with consent-aware research records.",
    outcome: "Validated coverage by geography",
    outcomeContext: "not individual-level voter profiling",
  },
  {
    slug: "household-surveys",
    name: "Household surveys",
    shortName: "Household surveys",
    category: "Research & communications",
    bottleneck: "Field teams submit records with inconsistent timing, location and response codes.",
    intervention: "Apply survey metadata, enumerator telemetry and validation rules at collection.",
    outcome: "First-pass valid interview rate",
    outcomeContext: "reviewed by sample stratum",
  },
  {
    slug: "market-communications",
    name: "Market communications",
    shortName: "Market communications",
    category: "Markets",
    bottleneck: "Channel spend and downstream outcomes are attributed using different definitions.",
    intervention: "Create a consistent campaign taxonomy and connect exposure to business events.",
    outcome: "Cost per qualified action",
    outcomeContext: "compared across channels",
  },
  {
    slug: "consumer-analytics",
    name: "Consumer analytics",
    shortName: "Consumer analytics",
    category: "Markets",
    bottleneck: "Retention and customer value are measured differently across products.",
    intervention: "Build governed cohorts from shared identity, product and transaction events.",
    outcome: "Cohort retention",
    outcomeContext: "with documented definitions",
  },
  {
    slug: "ai-cloud",
    name: "AI & cloud operations",
    shortName: "AI & cloud",
    category: "Markets",
    bottleneck: "Promising pilots lack governed data, operational ownership or a route to production.",
    intervention: "Connect model inputs, service workflows, access controls and monitoring.",
    outcome: "Time from validated pilot to service",
    outcomeContext: "with quality and cost controls",
  },
];

export const wiredPillars: WiredPillar[] = [
  {
    slug: "consulting",
    name: "Consulting",
    shortName: "Consulting",
    description: "Translate institutional priorities into decisions, operating measures and a buildable roadmap.",
    inputs: "Mandate, service objectives and operating baseline",
    value: "A decision-ready blueprint with owners and measures",
  },
  {
    slug: "business-services",
    name: "Business development & services",
    shortName: "Business services",
    description: "Improve the service journeys, business processes and delivery models that depend on trusted data.",
    inputs: "Case events, service levels and customer journeys",
    value: "Less avoidable rework and clearer service performance",
  },
  {
    slug: "product-engineering",
    name: "Product engineering",
    shortName: "Product engineering",
    description: "Wire APIs, data products and workflow tools into the systems people already use.",
    inputs: "Operational systems, event streams and user needs",
    value: "Reliable data capture and useful tools at the point of work",
  },
  {
    slug: "governance",
    name: "Governance structures",
    shortName: "Governance",
    description: "Set stewardship, access, quality and escalation responsibilities across the data lifecycle.",
    inputs: "Data assets, risk appetite and accountable roles",
    value: "Named owners, controlled access and reviewable decisions",
  },
  {
    slug: "compliance-audits",
    name: "Compliance audits",
    shortName: "Compliance audits",
    description: "Make consent, lineage, retention and changes visible for accountable oversight.",
    inputs: "Policies, consent records and system activity",
    value: "Evidence trails aligned to applicable requirements",
  },
];

export const llmServices: LlmService[] = [
  {
    title: "Structured query & synthesis",
    input: "Approved operational datasets, metric definitions and a question from an authorised user.",
    engine: "Retrieval grounded in governed tables and source documentation.",
    output: "A concise answer with citations, filters applied and an exportable query trail.",
    guardrail: "Role-based access; no answer when source coverage or permissions are insufficient.",
  },
  {
    title: "Workflow execution & triage",
    input: "Applications, service requests, policy documents and defined triage rules.",
    engine: "Task orchestration with classification, extraction and deterministic checks.",
    output: "A prioritised review queue, draft compliance brief or exception for staff attention.",
    guardrail: "Human approval before decisions, communications or changes to a case record.",
  },
  {
    title: "Decision support & scenarios",
    input: "Validated assumptions, historical outcomes and proposed policy or resource changes.",
    engine: "Scenario models with explicit constraints, uncertainty and comparison baselines.",
    output: "Comparable options for allocation, pricing or service planning—not an automated decision.",
    guardrail: "Model limitations and assumptions travel with each scenario; accountable owners sign off.",
  },
  {
    title: "Trust & service-level layer",
    input: "Identity, source lineage, service thresholds and audit requirements.",
    engine: "RAG grounding, RBAC, quality checks, monitoring and immutable event records.",
    output: "A bounded service with traceable sources, review states and a measurable service level.",
    guardrail: "Hallucination checks, incident escalation and a human route for contested outputs.",
  },
];

export const conventions: Convention[] = [
  {
    name: "Primary keys",
    standard: "Stable IDs, documented joins and duplicate-resolution rules.",
    enables: "Reliable entity matching and cohort construction",
  },
  {
    name: "Time & events",
    standard: "ISO 8601 timestamps, time zones and explicit event definitions.",
    enables: "Service-cycle analysis and forecasting",
  },
  {
    name: "Metadata & vocabulary",
    standard: "Named owners, versioned schemas and controlled category values.",
    enables: "Comparable reporting across teams",
  },
  {
    name: "Geography",
    standard: "WGS84 coordinates and a maintained District → Block → Ward/Village crosswalk.",
    enables: "Spatial clustering and public-service coverage analysis",
  },
];

export const spatialMethods = [
  {
    title: "Spatial clustering & hotspot detection",
    description: "Locate persistent concentrations while accounting for exposure, boundary changes and data quality.",
  },
  {
    title: "Network & catchment optimisation",
    description: "Compare access, travel time and facility catchments against demand and service capacity.",
  },
  {
    title: "Geographically weighted regression",
    description: "Test where relationships vary by place; report assumptions, uncertainty and limits of interpolation.",
  },
];

export const engagements: EngagementModel[] = [
  {
    number: "01",
    title: "Diagnostic & blueprint",
    duration: "2–4 weeks",
    summary: "Establish the operating baseline, data constraints and value case before committing to a build.",
    deliverables: ["Data and workflow map", "Prioritised value blueprint", "Governance and delivery plan"],
  },
  {
    number: "02",
    title: "Build & wire",
    duration: "8–16 weeks",
    summary: "Connect priority systems, agree conventions and put a measured service or product into use.",
    deliverables: ["Working integration", "Quality and access controls", "Adoption and outcome measures"],
  },
  {
    number: "03",
    title: "Managed governance & audit retainer",
    duration: "Ongoing",
    summary: "Keep data quality, access, evidence and service performance under active review.",
    deliverables: ["Stewardship reviews", "Audit-ready evidence", "Continuous improvement backlog"],
  },
];

export const auditDeliverables: AuditDeliverable[] = [
  {
    title: "A clear record of what is collected",
    description: "Map purposes, data categories, access, retention and collection points before configuring controls.",
  },
  {
    title: "Consent and preference evidence",
    description: "Connect notices, lawful basis and consent records to the relevant service and data lifecycle.",
  },
  {
    title: "Accountable access and retention",
    description: "Define role-based access, review intervals, deletion rules and escalation owners.",
  },
  {
    title: "Traceable changes",
    description: "Record lineage and material actions so authorised reviewers can reconstruct what happened.",
  },
];

export const caseStudies: CaseStudyMeta[] = [
  {
    slug: "district-welfare",
    label: "Illustrative case study",
    title: "Make welfare case records traceable before payment",
    summary: "A district-level operating model for reconciling beneficiary records, routing exceptions and documenting decisions.",
    sector: "Government & public sector",
    geography: "District administration · India",
    outcomeMetric: "Application turnaround",
    published: "Illustrative scenario",
    readingTime: "6 min read",
    illustrative: true,
    metrics: [
      { label: "Duplicate records", value: "Baseline → target", context: "Measure matched records after human review; no target is represented as achieved." },
      { label: "Case cycle time", value: "Intake → decision", context: "Track elapsed time by stage and exception category." },
      { label: "Decision traceability", value: "Every change logged", context: "Record actor, timestamp, reason and source for each material update." },
    ],
    challenge: "Three programme teams maintain beneficiary lists with different identifiers and location names. Staff spend time reconciling records manually, and exceptions are difficult to follow across intake, verification and payment.",
    architecture: [
      "Inventory the purpose, ownership and quality of each source before joining records.",
      "Create stable case and location references with versioned District, Block and Ward/Village crosswalks.",
      "Use transparent match rules to suggest possible duplicates; route uncertain cases to authorised staff.",
      "Connect case milestones and payment status through a role-controlled operational view.",
      "Log source lineage, review outcomes and material changes for oversight.",
    ],
    governance: [
      "Collect and process only the data necessary for a defined programme purpose.",
      "Restrict access by role and separate matching suggestions from eligibility decisions.",
      "Retain a human review path, correction process and documented escalation owner.",
      "Assess notice, consent or other applicable legal basis with the responsible institution.",
    ],
    source: "Illustrative design example. It does not describe a completed Kshetra engagement or claim measured results. Governance should be assessed against the Digital Personal Data Protection Act, 2023 and applicable rules by qualified counsel.",
  },
];

export const policyBriefs: PolicyBrief[] = [
  {
    slug: "service-data-blueprint",
    tag: "Data design",
    title: "Start a data programme with the service decision—not the dashboard",
    summary: "A practical sequence for moving from an institutional objective to shared definitions, accountable data and an implementable integration plan.",
    date: "2026-10-14",
    readingTime: "5 min read",
    sector: "Government & public sector",
    geography: "India",
    pillar: "Consulting",
    outcomeMetric: "Service turnaround baseline",
  },
  {
    slug: "consent-by-design",
    tag: "Governance",
    title: "Make consent evidence part of the data architecture",
    summary: "How purpose, notice, access, retention and audit records can travel with data workflows rather than sit in disconnected policy files.",
    date: "2026-09-02",
    readingTime: "7 min read",
    sector: "Cross-sector",
    geography: "India",
    pillar: "Compliance audits",
    outcomeMetric: "Consent evidence coverage",
  },
  {
    slug: "spatial-service-planning",
    tag: "Spatial modelling",
    title: "Use geography to test service access, not just map activity",
    summary: "A concise guide to stable location hierarchies, catchment analysis and the assumptions behind spatial interpolation.",
    date: "2026-07-18",
    readingTime: "6 min read",
    sector: "Public health",
    geography: "South Asia",
    pillar: "Product engineering",
    outcomeMetric: "Service access by catchment",
  },
  {
    slug: "grounded-llm-workflows",
    tag: "Applied AI",
    title: "Put an LLM inside a bounded, reviewable service workflow",
    summary: "Design source-grounded answers, access controls and human approvals before automating triage or drafting.",
    date: "2026-05-26",
    readingTime: "8 min read",
    sector: "Cross-sector",
    geography: "India",
    pillar: "Governance structures",
    outcomeMetric: "Grounded response quality",
  },
];

export const leadershipProfile: Profile = {
  name: "Rishikesh Reddy Ravi",
  role: "Institutional leadership",
  biography: "Kshetra's work brings strategy, data design, engineering and governance into one accountable operating model. Leadership and delivery roles should remain transparent about mandate, decision rights and institutional oversight.",
  focus: ["Institutional strategy", "Data and service design", "Governance and accountability"],
};

export const practices: PracticePage[] = [
  {
    slug: "business-consulting",
    eyebrow: "Practice · Strategy",
    title: "Business consulting grounded in operating evidence",
    introduction: "Clarify the decision, map how work actually moves and connect the value case to measures that leaders and delivery teams can use.",
    method: ["Frame the mandate, decision owner and service outcomes.", "Map the operating model, evidence sources and constraints.", "Prioritise interventions by value, feasibility and governance risk."],
    deliverables: [
      { title: "Decision and value brief", description: "A concise statement of the decision, baseline and outcomes to measure." },
      { title: "Operating model", description: "Roles, workflows, hand-offs and controls needed to make the change work." },
      { title: "Delivery roadmap", description: "Sequenced initiatives, ownership, dependencies and review points." },
    ],
    engagement: "Diagnostic & blueprint · 2–4 weeks",
  },
  {
    slug: "value-services",
    eyebrow: "Practice · Business services",
    title: "Turn connected data into better services",
    introduction: "Redesign the moments where customers, citizens and teams encounter friction—then wire the supporting systems to make the improvement measurable.",
    method: ["Trace a service journey from request to resolution.", "Standardise the events, identifiers and service levels teams need.", "Prototype and connect a service workflow with adoption measures."],
    deliverables: [
      { title: "Service blueprint", description: "User journeys, backstage operations and sources of avoidable effort." },
      { title: "Measurement model", description: "Definitions for turnaround, quality, completion and exception rates." },
      { title: "Connected workflow", description: "A governed data flow or product improvement designed around frontline work." },
    ],
    engagement: "Build & wire · 8–16 weeks",
  },
  {
    slug: "operational-strategy",
    eyebrow: "Practice · Delivery",
    title: "Operational strategy for accountable execution",
    introduction: "Align institutional ambition with delivery capacity, data ownership and a practical cadence for decisions.",
    method: ["Assess the current portfolio, systems and decision cadence.", "Define accountable owners, dependencies and risk controls.", "Establish delivery measures and a governance rhythm."],
    deliverables: [
      { title: "Portfolio priorities", description: "A transparent sequence of initiatives tied to institutional outcomes." },
      { title: "Governance charter", description: "Decision rights, stewardship responsibilities and escalation paths." },
      { title: "Performance cadence", description: "Measures and review routines that expose issues early." },
    ],
    engagement: "Diagnostic followed by a managed governance retainer",
  },
];

export const stakeholderViews = {
  "Enterprise operations": [
    { label: "Inputs", value: "ERP, CRM, service desk and operational events" },
    { label: "Work", value: "Query, summarise, classify and route exceptions" },
    { label: "Output", value: "A sourced service view and a prioritised staff queue" },
    { label: "Guardrail", value: "RBAC, approvals, quality thresholds and an audit log" },
  ],
  "Public governance": [
    { label: "Inputs", value: "Programme records, official definitions and service rules" },
    { label: "Work", value: "Find patterns, draft a brief and test bounded scenarios" },
    { label: "Output", value: "Evidence-linked options for an accountable decision-maker" },
    { label: "Guardrail", value: "Purpose limitation, privacy review and human sign-off" },
  ],
  "Product & growth": [
    { label: "Inputs", value: "Consent-aware product, transaction and support events" },
    { label: "Work", value: "Explain cohorts, triage service issues and compare interventions" },
    { label: "Output", value: "A measurable product action with documented assumptions" },
    { label: "Guardrail", value: "Source grounding, experiment controls and rollback ownership" },
  ],
} as const;

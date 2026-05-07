import type {
  EvaluationPoint,
  IncidentItem,
  ModelRelease,
  ReviewQueueItem,
  ReviewStage,
  SignalCard
} from "./types";

export const signalCards: SignalCard[] = [
  {
    label: "Release-ready workflows",
    value: "14",
    note: "3 still waiting on policy sign-off",
    status: "watch"
  },
  {
    label: "Open governance incidents",
    value: "5",
    note: "2 require leadership review",
    status: "critical"
  },
  {
    label: "Policy pass rate",
    value: "96%",
    note: "+4 pts after prompt hardening",
    status: "stable"
  },
  {
    label: "Evaluation drift flags",
    value: "3",
    note: "1 customer-facing workflow affected",
    status: "watch"
  }
];

export const reviewStages: ReviewStage[] = [
  { stage: "Red-team review", count: 6, slaBreachRisk: "Medium" },
  { stage: "Legal and policy", count: 9, slaBreachRisk: "High" },
  { stage: "Model safety sign-off", count: 7, slaBreachRisk: "Medium" },
  { stage: "Release gate", count: 4, slaBreachRisk: "Low" }
];

export const evaluationTrend: EvaluationPoint[] = [
  { period: "Jan", quality: 82, policyPass: 88, driftRisk: 32 },
  { period: "Feb", quality: 84, policyPass: 90, driftRisk: 29 },
  { period: "Mar", quality: 86, policyPass: 92, driftRisk: 24 },
  { period: "Apr", quality: 89, policyPass: 95, driftRisk: 18 },
  { period: "May", quality: 91, policyPass: 96, driftRisk: 14 }
];

export const reviewQueue: ReviewQueueItem[] = [
  {
    title: "Executive board summary prompt",
    owner: "AI Governance",
    status: "Awaiting legal review",
    due: "Today",
    releaseTier: "Tier 1"
  },
  {
    title: "Customer support escalation assistant",
    owner: "Support Ops",
    status: "Pending safety sign-off",
    due: "24h",
    releaseTier: "Tier 2"
  },
  {
    title: "Partner policy response workflow",
    owner: "Channel Ops",
    status: "Red-team issues open",
    due: "48h",
    releaseTier: "Tier 1"
  },
  {
    title: "Content QA classifier rollout",
    owner: "Web Platform",
    status: "Ready for release gate",
    due: "72h",
    releaseTier: "Tier 3"
  }
];

export const incidents: IncidentItem[] = [
  {
    title: "Sensitive finance language leakage in board-summary fallback",
    area: "Policy exception",
    severity: "High",
    action: "Hold release and route to legal + finance approvers today."
  },
  {
    title: "Evaluation drift on partner-policy workflow",
    area: "Quality drift",
    severity: "Medium",
    action: "Re-run eval pack after retrieval tuning before release."
  },
  {
    title: "Prompt inheritance gap in customer escalation variant",
    area: "Guardrail mismatch",
    severity: "Low",
    action: "Update parent prompt policy tags and retest."
  }
];

export const modelReleases: ModelRelease[] = [
  {
    workflow: "Board summary",
    model: "GPT-5.5",
    approval: "Legal + finance",
    riskBand: "High",
    fallback: "Claude Sonnet"
  },
  {
    workflow: "Support escalation",
    model: "Claude Sonnet",
    approval: "Support director",
    riskBand: "Medium",
    fallback: "GPT-5.5 mini"
  },
  {
    workflow: "Content QA review",
    model: "GPT-5.5 mini",
    approval: "Auto-approved",
    riskBand: "Low",
    fallback: "Claude Haiku"
  },
  {
    workflow: "Identity risk summary",
    model: "Claude Sonnet",
    approval: "Security governance",
    riskBand: "High",
    fallback: "GPT-5.5"
  }
];

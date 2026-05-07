export type SignalCard = {
  label: string;
  value: string;
  note: string;
  status: "stable" | "watch" | "critical";
};

export type ReviewStage = {
  stage: string;
  count: number;
  slaBreachRisk: string;
};

export type EvaluationPoint = {
  period: string;
  quality: number;
  policyPass: number;
  driftRisk: number;
};

export type ReviewQueueItem = {
  title: string;
  owner: string;
  status: string;
  due: string;
  releaseTier: string;
};

export type IncidentItem = {
  title: string;
  area: string;
  severity: string;
  action: string;
};

export type ModelRelease = {
  workflow: string;
  model: string;
  approval: string;
  riskBand: string;
  fallback: string;
};

export interface Recommendation {
  id: string;
  title: string;
  action: string;
  expected_impact: string;
  priority: "high" | "medium" | "low";
  evidence: string[];
}

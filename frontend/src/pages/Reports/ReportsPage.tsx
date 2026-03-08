import { ExecutiveSummary } from "./components/ExecutiveSummary";
import { ReportExport } from "./components/ReportExport";

export function ReportsPage() {
  return (
    <section style={{ display: "grid", gap: 12 }}>
      <h1>Reports</h1>
      <ExecutiveSummary summary="Campaign efficiency improved week-over-week due to search optimization and better budget pacing. News sentiment remains a moderate tailwind for retail-focused segments." />
      <ReportExport />
    </section>
  );
}

import DashboardLayout from "../components/layout/DashboardLayout";
import SeverityCharts from "../components/dashboard/SeverityCharts";

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">Severity Analytics</h1>
          <p className="text-muted-foreground text-sm">Deep dive into pothole distribution and trends</p>
        </div>
        <SeverityCharts />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 h-[300px] flex items-center justify-center border-dashed border-2">
            <span className="text-muted-foreground">Geographic Distribution Heatmap Coming Soon</span>
          </div>
          <div className="glass-card rounded-2xl p-6 h-[300px] flex items-center justify-center border-dashed border-2">
            <span className="text-muted-foreground">Cost Estimation Analysis Coming Soon</span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
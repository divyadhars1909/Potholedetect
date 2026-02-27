import DashboardLayout from "../components/layout/DashboardLayout";
import KpiCard from "../components/dashboard/KpiCard";
import DetectionPanel from "../components/dashboard/DetectionPanel";
import SeverityCharts from "../components/dashboard/SeverityCharts";
import MapView from "../components/dashboard/MapView";
import DetectionTable from "../components/dashboard/DetectionTable";
import { AlertTriangle, AlertCircle, CheckCircle2, ActivitySquare, Clock } from "lucide-react";
import { mockKpis } from "../lib/dummy-data";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight mb-1">Command Center</h1>
            <p className="text-muted-foreground text-sm">Real-time infrastructure monitoring overview</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg text-sm font-medium transition-colors border border-border">
              Export Report
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm shadow-primary/20">
              Deploy Repair Unit
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <KpiCard 
            title="Total Detections" 
            value={mockKpis.total} 
            icon={ActivitySquare} 
            trend="12%" 
            trendUp={true} 
            delay={0.1} 
          />
          <KpiCard 
            title="High Severity" 
            value={mockKpis.high} 
            icon={AlertTriangle} 
            colorClass="text-destructive" 
            trend="5%" 
            trendUp={false} 
            delay={0.15} 
          />
          <KpiCard 
            title="Medium Severity" 
            value={mockKpis.medium} 
            icon={AlertCircle} 
            colorClass="text-warning" 
            delay={0.2} 
          />
          <KpiCard 
            title="Low Severity" 
            value={mockKpis.low} 
            icon={CheckCircle2} 
            colorClass="text-success" 
            delay={0.25} 
          />
          <KpiCard 
            title="Avg Latency (ms)" 
            value={mockKpis.latency} 
            icon={Clock} 
            colorClass="text-primary" 
            delay={0.3} 
          />
        </div>

        {/* Live Detection & Map Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <DetectionPanel />
          </div>
          <div className="lg:col-span-2">
            <MapView />
          </div>
        </div>

        {/* Analytics Row */}
        <SeverityCharts />

        {/* Table Row */}
        <DetectionTable />
      </div>
    </DashboardLayout>
  );
}
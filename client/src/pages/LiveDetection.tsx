import DashboardLayout from "../components/layout/DashboardLayout";
import DetectionPanel from "../components/dashboard/DetectionPanel";

export default function LiveDetection() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">Live AI Monitoring</h1>
          <p className="text-muted-foreground text-sm">Real-time computer vision analysis feed</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DetectionPanel />
          <div className="glass-card rounded-2xl p-6 flex flex-col justify-center items-center text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <DetectionPanel />
            </div>
            <h3 className="font-semibold">Secondary Camera Feed</h3>
            <p className="text-sm text-muted-foreground">Initializing connection to CAM-05...</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
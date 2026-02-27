import DashboardLayout from "../components/layout/DashboardLayout";
import MapView from "../components/dashboard/MapView";

export default function FullMapView() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">Geo Map View</h1>
          <p className="text-muted-foreground text-sm">Spatial distribution of detected infrastructure issues</p>
        </div>
        <div className="h-[calc(100vh-250px)]">
          <MapView />
        </div>
      </div>
    </DashboardLayout>
  );
}
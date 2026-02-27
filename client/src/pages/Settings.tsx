import DashboardLayout from "../components/layout/DashboardLayout";
import { User, Bell, Shield, Palette, Database } from "lucide-react";

export default function Settings() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6 pb-12">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">System Settings</h1>
          <p className="text-muted-foreground text-sm">Manage your account and platform preferences</p>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden divide-y divide-border">
          <div className="p-6 flex items-center gap-4 hover:bg-muted/30 transition-colors cursor-pointer">
            <div className="p-2 bg-primary/10 text-primary rounded-lg"><User className="h-5 w-5" /></div>
            <div className="flex-1">
              <h3 className="font-medium">Profile Information</h3>
              <p className="text-xs text-muted-foreground">Update your personal details and official credentials</p>
            </div>
          </div>
          <div className="p-6 flex items-center gap-4 hover:bg-muted/30 transition-colors cursor-pointer">
            <div className="p-2 bg-primary/10 text-primary rounded-lg"><Bell className="h-5 w-5" /></div>
            <div className="flex-1">
              <h3 className="font-medium">Notification Preferences</h3>
              <p className="text-xs text-muted-foreground">Choose when to be alerted about high-severity detections</p>
            </div>
          </div>
          <div className="p-6 flex items-center gap-4 hover:bg-muted/30 transition-colors cursor-pointer">
            <div className="p-2 bg-primary/10 text-primary rounded-lg"><Palette className="h-5 w-5" /></div>
            <div className="flex-1">
              <h3 className="font-medium">Appearance</h3>
              <p className="text-xs text-muted-foreground">Customize the dashboard theme and visual density</p>
            </div>
          </div>
          <div className="p-6 flex items-center gap-4 hover:bg-muted/30 transition-colors cursor-pointer">
            <div className="p-2 bg-primary/10 text-primary rounded-lg"><Shield className="h-5 w-5" /></div>
            <div className="flex-1">
              <h3 className="font-medium">Security & API Keys</h3>
              <p className="text-xs text-muted-foreground">Manage authentication and edge device integration keys</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
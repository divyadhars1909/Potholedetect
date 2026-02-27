import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Video, 
  BarChart3, 
  Map as MapIcon, 
  FileText, 
  Activity, 
  Settings 
} from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Live Detection", icon: Video, path: "/detection" },
  { name: "Severity Analytics", icon: BarChart3, path: "/analytics" },
  { name: "Geo Map View", icon: MapIcon, path: "/map" },
  { name: "Reports", icon: FileText, path: "/reports" },
  { name: "System Health", icon: Activity, path: "/health" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card/80 backdrop-blur-xl">
      <div className="flex h-16 items-center px-6 border-b border-border">
        <div className="flex items-center gap-3 text-primary">
          <Activity className="h-6 w-6" />
          <span className="text-lg font-bold text-foreground">SmartCity AI</span>
        </div>
      </div>
      
      <div className="px-4 py-6">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
          Monitoring System
        </div>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location === item.path;
            
            return (
              <Link key={item.name} href={item.path}>
                <span 
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 relative group cursor-pointer
                    ${isActive ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}
                  `}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 bg-primary/10 rounded-lg"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <item.icon className={`h-5 w-5 relative z-10 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
                  <span className="relative z-10">{item.name}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
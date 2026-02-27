import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass?: string;
  delay?: number;
}

export default function KpiCard({ title, value, icon: Icon, trend, trendUp, colorClass = "text-primary", delay = 0 }: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass-card rounded-2xl p-5 flex flex-col justify-between"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className={`p-2 rounded-lg bg-opacity-10 ${colorClass.replace('text-', 'bg-')}`}>
          <Icon className={`h-5 w-5 ${colorClass}`} />
        </div>
      </div>
      
      <div>
        <div className="text-3xl font-bold tracking-tight mb-1 tabular-nums">{value}</div>
        {trend && (
          <div className="flex items-center gap-1 text-sm">
            <span className={trendUp ? "text-success" : "text-destructive"}>
              {trendUp ? "↑" : "↓"} {trend}
            </span>
            <span className="text-muted-foreground text-xs">vs last week</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
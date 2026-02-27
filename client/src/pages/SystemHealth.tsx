import DashboardLayout from "../components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { Server, Activity, Database, Cpu, HardDrive } from "lucide-react";
import { systemHealth } from "../lib/dummy-data";
import StatusBadge from "../components/ui/StatusBadge";

const ProgressBar = ({ label, value, color }: { label: string, value: number, color: string }) => (
  <div className="mb-4">
    <div className="flex justify-between items-end mb-1">
      <span className="text-sm font-medium">{label}</span>
      <span className="text-xs text-muted-foreground">{value}%</span>
    </div>
    <div className="w-full bg-muted/50 rounded-full h-2.5 overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-2.5 rounded-full ${color}`}
      ></motion.div>
    </div>
  </div>
);

export default function SystemHealth() {
  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6 pb-12">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">System Health</h1>
          <p className="text-muted-foreground text-sm">Hardware and connection status</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <Server className="text-primary h-5 w-5" />
              <h3 className="font-semibold text-sm">Edge Devices</h3>
            </div>
            <div className="text-2xl font-bold mb-2">98/100</div>
            <StatusBadge status="Success" />
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <Activity className="text-primary h-5 w-5" />
              <h3 className="font-semibold text-sm">Model Inference</h3>
            </div>
            <div className="text-2xl font-bold mb-2">{systemHealth.modelInferenceTime}ms</div>
            <span className="text-xs text-muted-foreground">Optimal latency</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <Database className="text-primary h-5 w-5" />
              <h3 className="font-semibold text-sm">Cloud Sync</h3>
            </div>
            <div className="text-2xl font-bold mb-2">Active</div>
            <StatusBadge status="Success" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <Activity className="text-primary h-5 w-5" />
              <h3 className="font-semibold text-sm">Data Throughput</h3>
            </div>
            <div className="text-2xl font-bold mb-2">{systemHealth.dataThroughput} MB/s</div>
            <span className="text-xs text-success">↑ 2.1% from avg</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card rounded-2xl p-6">
            <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-primary" />
              Compute Resources
            </h3>
            <ProgressBar label="CPU Utilization (Server)" value={systemHealth.cpuUtilization} color="bg-primary" />
            <ProgressBar label="GPU Utilization (Inference)" value={systemHealth.gpuUtilization} color="bg-warning" />
            <ProgressBar label="Memory Usage" value={systemHealth.memoryUsage} color="bg-success" />
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card rounded-2xl p-6">
            <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-primary" />
              Storage & Network
            </h3>
            <ProgressBar label="Local Storage (Edge)" value={42} color="bg-primary" />
            <ProgressBar label="Database Capacity" value={68} color="bg-warning" />
            <ProgressBar label="Network Bandwidth" value={89} color="bg-destructive" />
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
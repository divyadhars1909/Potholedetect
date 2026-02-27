import { motion } from "framer-motion";
import { mockDetections } from "../../lib/dummy-data";
import StatusBadge from "../ui/StatusBadge";
import { formatDistanceToNow } from "date-fns";

export default function DetectionTable() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      className="glass-card rounded-2xl overflow-hidden"
    >
      <div className="p-5 border-b border-border flex justify-between items-center bg-muted/10">
        <h3 className="font-semibold text-sm">Recent Detections</h3>
        <button className="text-xs font-medium text-primary hover:underline">View All</button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase bg-muted/30 border-b border-border">
            <tr>
              <th className="px-5 py-3 font-medium">Detection ID</th>
              <th className="px-5 py-3 font-medium">Location</th>
              <th className="px-5 py-3 font-medium">Depth/Width</th>
              <th className="px-5 py-3 font-medium">Severity</th>
              <th className="px-5 py-3 font-medium">Time</th>
              <th className="px-5 py-3 font-medium">Action Status</th>
            </tr>
          </thead>
          <tbody>
            {mockDetections.map((det, index) => (
              <tr 
                key={det.id} 
                className="border-b border-border/50 hover:bg-muted/20 transition-colors"
              >
                <td className="px-5 py-3.5 font-medium">{det.id}</td>
                <td className="px-5 py-3.5 text-muted-foreground">{det.location}</td>
                <td className="px-5 py-3.5">{det.depth}cm / {det.width}cm</td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={det.severity} />
                </td>
                <td className="px-5 py-3.5 text-muted-foreground">
                  {formatDistanceToNow(new Date(det.timestamp), { addSuffix: true })}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={det.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
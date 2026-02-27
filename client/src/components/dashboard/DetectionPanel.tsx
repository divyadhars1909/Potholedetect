import { motion } from "framer-motion";
import { Maximize, Cpu } from "lucide-react";
import StatusBadge from "../ui/StatusBadge";
import { useState, useEffect } from "react";

export default function DetectionPanel() {
  const [confidence, setConfidence] = useState(94.2);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setConfidence(90 + Math.random() * 8);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass-card rounded-2xl overflow-hidden flex flex-col h-full"
    >
      <div className="p-5 border-b border-border flex justify-between items-center bg-muted/20">
        <h2 className="font-semibold text-lg flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
          Live Detection Stream
        </h2>
        <div className="flex items-center gap-2 text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
          <Cpu className="h-3.5 w-3.5" />
          CNN + Transformer
        </div>
      </div>
      
      <div className="relative flex-1 bg-black p-2 min-h-[300px]">
        {/* Mock camera feed */}
        <div className="absolute inset-2 border-2 border-white/10 rounded-lg overflow-hidden bg-[url('https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40" />
          
          {/* Animated bounding box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-1/3 left-1/4 w-32 h-24 border-2 border-destructive bg-destructive/20 flex flex-col justify-between"
          >
            <div className="bg-destructive text-white text-[10px] font-bold px-1 py-0.5 inline-block self-start">
              High Severity: {confidence.toFixed(1)}%
            </div>
            <div className="flex justify-between p-1">
              <span className="w-2 h-2 border-l-2 border-b-2 border-destructive" />
              <span className="w-2 h-2 border-r-2 border-b-2 border-destructive" />
            </div>
          </motion.div>
          
          {/* Crosshair / UI elements */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="p-1.5 bg-black/50 hover:bg-black/70 rounded text-white backdrop-blur-sm transition-colors">
              <Maximize className="h-4 w-4" />
            </button>
          </div>
          
          <div className="absolute bottom-4 left-4 text-white text-xs font-mono space-y-1 drop-shadow-md">
            <div>CAM-04 | 40.7128° N, -74.0060° W</div>
            <div>FPS: 30 | Latency: 42ms</div>
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-muted/20 border-t border-border grid grid-cols-3 gap-4">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Status</div>
          <StatusBadge status="High" />
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">Est. Depth</div>
          <div className="font-semibold text-sm">12.5 cm</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">Est. Width</div>
          <div className="font-semibold text-sm">45.0 cm</div>
        </div>
      </div>
    </motion.div>
  );
}
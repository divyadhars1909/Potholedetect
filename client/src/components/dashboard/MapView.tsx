import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { mockDetections } from "../../lib/dummy-data";

export default function MapView() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      // Dark map tiles setup for Smart City vibe
      mapInstance.current = L.map(mapRef.current, {
        center: [40.7580, -73.9855], // NY Center
        zoom: 13,
        zoomControl: false,
        attributionControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapInstance.current);

      // Add custom markers
      mockDetections.forEach(det => {
        const color = det.severity === 'High' ? '#EF4444' : 
                      det.severity === 'Medium' ? '#F97316' : '#22C55E';
        
        const markerHtml = `
          <div style="
            background-color: ${color};
            width: 16px;
            height: 16px;
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 0 10px ${color};
          "></div>
        `;

        const customIcon = L.divIcon({
          html: markerHtml,
          className: '',
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        });

        const popupContent = `
          <div class="p-2 min-w-[150px] font-sans">
            <div class="font-bold text-sm mb-1">${det.id}</div>
            <div class="text-xs text-gray-500 mb-2">${det.location}</div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div><span class="text-gray-500">Depth:</span> <br/><b>${det.depth}cm</b></div>
              <div><span class="text-gray-500">Width:</span> <br/><b>${det.width}cm</b></div>
            </div>
            <div class="mt-2 text-xs font-bold text-[${color}]">${det.severity.toUpperCase()}</div>
          </div>
        `;

        L.marker([det.coords[0], det.coords[1]], { icon: customIcon })
          .addTo(mapInstance.current!)
          .bindPopup(popupContent, { className: 'custom-popup' });
      });
    }

    return () => {
      // Map cleanup if needed
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="glass-card rounded-2xl overflow-hidden h-[400px] flex flex-col relative"
    >
      <div className="absolute top-4 left-4 z-[400] bg-card/90 backdrop-blur-md px-4 py-2 rounded-lg border border-border shadow-lg">
        <h3 className="font-semibold text-sm mb-2">Live Geo-Detections</h3>
        <div className="flex gap-3 text-xs">
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span> High</div>
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning shadow-[0_0_8px_rgba(249,115,22,0.8)]"></span> Med</div>
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span> Low</div>
        </div>
      </div>
      <div ref={mapRef} className="w-full h-full z-10 bg-muted/20" />
      
      {/* Required style to override leaflet popup for dark mode */}
      <style>{`
        .leaflet-popup-content-wrapper {
          background-color: hsl(var(--card));
          color: hsl(var(--foreground));
          border-radius: 12px;
          border: 1px solid hsl(var(--border));
        }
        .leaflet-popup-tip {
          background-color: hsl(var(--card));
        }
      `}</style>
    </motion.div>
  );
}
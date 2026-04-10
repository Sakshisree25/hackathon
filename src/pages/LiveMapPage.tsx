import { useEffect, useRef, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { shipments } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function LiveMapPage() {
  const [selectedShipment, setSelectedShipment] = useState(shipments[0]);
  const activeShipments = shipments.filter((s) => s.status !== "Delivered");
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([20.5937, 78.9629], 5);
    mapRef.current = map;

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
    }).addTo(map);

    activeShipments.forEach((s) => {
      L.circleMarker(s.originCoords, {
        radius: 6, fillColor: "#22c55e", color: "#fff", weight: 2, fillOpacity: 1,
      }).addTo(map).bindPopup(`<b>${s.origin}</b> (Origin)`);

      L.circleMarker(s.destCoords, {
        radius: 6, fillColor: "#ff4d6d", color: "#fff", weight: 2, fillOpacity: 1,
      }).addTo(map).bindPopup(`<b>${s.destination}</b> (Destination)`);

      L.polyline([s.originCoords, s.currentCoords, s.destCoords], {
        color: "#ff4d6d", weight: 2, dashArray: "8 4", opacity: 0.5,
      }).addTo(map);

      const truckIcon = L.divIcon({
        html: `<div style="background:#ff4d6d;width:30px;height:30px;border-radius:12px;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 4px 12px rgba(255,77,109,0.3);font-size:14px;">🚛</div>`,
        className: "",
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const truckMarker = L.marker(s.currentCoords, { icon: truckIcon })
        .addTo(map)
        .bindPopup(`<div style="font-size:12px;font-family:Inter,sans-serif;"><b>${s.trackingId}</b><br/>${s.origin} → ${s.destination}<br/>📍 ${s.currentLocation}</div>`);

      markersRef.current[s.id] = truckMarker;
    });

    const interval = setInterval(() => {
      Object.entries(markersRef.current).forEach(([id, marker]) => {
        const pos = marker.getLatLng();
        marker.setLatLng([
          pos.lat + (Math.random() - 0.5) * 0.02,
          pos.lng + (Math.random() - 0.5) * 0.02,
        ]);
      });
    }, 3000);

    return () => {
      clearInterval(interval);
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  useEffect(() => {
    if (mapRef.current && selectedShipment) {
      mapRef.current.flyTo(selectedShipment.currentCoords, 7, { duration: 1 });
    }
  }, [selectedShipment]);

  return (
    <DashboardLayout title="Live Map" subtitle="Real-time vehicle tracking">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 h-[calc(100vh-140px)]">
        {/* Sidebar list */}
        <div className="lg:col-span-1 space-y-3 overflow-auto">
          {activeShipments.map((s, i) => (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedShipment(s)}
              className={cn(
                "w-full text-left premium-card p-4",
                selectedShipment.id === s.id && "border-primary/30 shadow-[0_8px_30px_rgba(255,77,109,0.08)]"
              )}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-mono font-semibold">{s.trackingId}</span>
                <StatusBadge status={s.status} />
              </div>
              <p className="text-[11px] text-muted-foreground">{s.origin} → {s.destination}</p>
              <p className="text-[11px] text-primary mt-1.5 font-medium">📍 {s.currentLocation}</p>
            </motion.button>
          ))}
        </div>

        {/* Map */}
        <div className="lg:col-span-3 premium-card overflow-hidden relative">
          <div ref={mapContainerRef} className="h-full w-full rounded-2xl" style={{ minHeight: "400px" }} />

          {/* Info overlay */}
          <div className="absolute bottom-5 left-5 right-5 bg-card/80 backdrop-blur-2xl rounded-2xl p-4 z-[1000] border border-border/30 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono font-semibold">{selectedShipment.trackingId}</p>
                <p className="text-xs text-muted-foreground mt-0.5">🚛 Currently near {selectedShipment.currentLocation}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold">{selectedShipment.progress}% complete</p>
                <p className="text-xs text-muted-foreground mt-0.5">{selectedShipment.vehicle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

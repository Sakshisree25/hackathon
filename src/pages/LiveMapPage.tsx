import { useEffect, useRef, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { shipments } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { cn } from "@/lib/utils";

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

    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
    }).addTo(map);

    // Add routes and markers for each active shipment
    activeShipments.forEach((s) => {
      // Origin marker
      L.circleMarker(s.originCoords, {
        radius: 6, fillColor: "#10b981", color: "#fff", weight: 2, fillOpacity: 1,
      }).addTo(map).bindPopup(`<b>${s.origin}</b> (Origin)`);

      // Destination marker
      L.circleMarker(s.destCoords, {
        radius: 6, fillColor: "#ef4444", color: "#fff", weight: 2, fillOpacity: 1,
      }).addTo(map).bindPopup(`<b>${s.destination}</b> (Destination)`);

      // Route line
      L.polyline([s.originCoords, s.currentCoords, s.destCoords], {
        color: "#0070f3", weight: 2, dashArray: "8 4", opacity: 0.6,
      }).addTo(map);

      // Truck marker
      const truckIcon = L.divIcon({
        html: `<div style="background:#0070f3;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);font-size:14px;">🚛</div>`,
        className: "",
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const truckMarker = L.marker(s.currentCoords, { icon: truckIcon })
        .addTo(map)
        .bindPopup(`<div style="font-size:12px;"><b>${s.trackingId}</b><br/>${s.origin} → ${s.destination}<br/>📍 ${s.currentLocation}</div>`);

      markersRef.current[s.id] = truckMarker;
    });

    // Animate truck positions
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

  // Pan to selected shipment
  useEffect(() => {
    if (mapRef.current && selectedShipment) {
      mapRef.current.flyTo(selectedShipment.currentCoords, 7, { duration: 1 });
    }
  }, [selectedShipment]);

  return (
    <DashboardLayout title="Live Map" subtitle="Real-time vehicle tracking">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-140px)]">
        {/* Sidebar list */}
        <div className="lg:col-span-1 space-y-2 overflow-auto">
          {activeShipments.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedShipment(s)}
              className={cn(
                "w-full text-left glass-panel rounded-lg p-3 transition-all",
                selectedShipment.id === s.id && "border-primary/50 glow-primary"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono font-medium">{s.trackingId}</span>
                <StatusBadge status={s.status} />
              </div>
              <p className="text-[11px] text-muted-foreground">{s.origin} → {s.destination}</p>
              <p className="text-[11px] text-primary mt-1">📍 {s.currentLocation}</p>
            </button>
          ))}
        </div>

        {/* Map */}
        <div className="lg:col-span-3 glass-panel rounded-xl overflow-hidden relative">
          <div ref={mapContainerRef} className="h-full w-full" style={{ minHeight: "400px" }} />

          {/* Info overlay */}
          <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-lg p-3 z-[1000]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono font-medium">{selectedShipment.trackingId}</p>
                <p className="text-xs text-muted-foreground">🚛 Currently near {selectedShipment.currentLocation}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium">{selectedShipment.progress}% complete</p>
                <p className="text-xs text-muted-foreground">{selectedShipment.vehicle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

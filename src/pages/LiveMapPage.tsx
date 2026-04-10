import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { shipments } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { cn } from "@/lib/utils";

const truckIcon = new L.DivIcon({
  html: `<div style="background:#0070f3;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);font-size:14px;">🚛</div>`,
  className: "",
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const originIcon = new L.DivIcon({
  html: `<div style="background:#10b981;width:14px;height:14px;border-radius:50%;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`,
  className: "",
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

const destIcon = new L.DivIcon({
  html: `<div style="background:#ef4444;width:14px;height:14px;border-radius:50%;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`,
  className: "",
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

function MovingTruck({ shipment }: { shipment: typeof shipments[0] }) {
  const [pos, setPos] = useState<[number, number]>(shipment.currentCoords);

  useEffect(() => {
    const interval = setInterval(() => {
      setPos((prev) => [
        prev[0] + (Math.random() - 0.5) * 0.02,
        prev[1] + (Math.random() - 0.5) * 0.02,
      ]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Marker position={pos} icon={truckIcon}>
      <Popup>
        <div style={{ fontSize: "12px" }}>
          <strong>{shipment.trackingId}</strong>
          <br />
          {shipment.origin} → {shipment.destination}
          <br />
          📍 {shipment.currentLocation}
        </div>
      </Popup>
    </Marker>
  );
}

function ShipmentRoute({ shipment }: { shipment: typeof shipments[0] }) {
  return (
    <>
      <Marker position={shipment.originCoords} icon={originIcon}>
        <Popup>{shipment.origin} (Origin)</Popup>
      </Marker>
      <Marker position={shipment.destCoords} icon={destIcon}>
        <Popup>{shipment.destination} (Destination)</Popup>
      </Marker>
      <Polyline
        positions={[shipment.originCoords, shipment.currentCoords, shipment.destCoords]}
        pathOptions={{ color: "#0070f3", weight: 2, dashArray: "8 4", opacity: 0.6 }}
      />
    </>
  );
}

export default function LiveMapPage() {
  const [selectedShipment, setSelectedShipment] = useState(shipments[0]);
  const activeShipments = shipments.filter((s) => s.status !== "Delivered");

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
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            className="h-full w-full"
            style={{ minHeight: "400px" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://carto.com/">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {activeShipments.map((s) => (
              <MovingTruck key={`truck-${s.id}`} shipment={s} />
            ))}
            {activeShipments.map((s) => (
              <ShipmentRoute key={`route-${s.id}`} shipment={s} />
            ))}
          </MapContainer>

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

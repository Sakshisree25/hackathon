export type ShipmentStatus = "Picked" | "In Transit" | "Warehouse" | "Out for Delivery" | "Delivered";

export interface Shipment {
  id: string;
  trackingId: string;
  origin: string;
  destination: string;
  originCoords: [number, number];
  destCoords: [number, number];
  status: ShipmentStatus;
  progress: number;
  currentLocation: string;
  currentCoords: [number, number];
  weight: string;
  type: string;
  sender: string;
  receiver: string;
  createdAt: string;
  eta: string;
  temperatureControlled: boolean;
  tempRange?: [number, number];
  currentTemp?: number;
  vehicle: string;
  driver: string;
}

export interface Alert {
  id: string;
  type: "traffic" | "weather" | "breakdown" | "temperature" | "delay";
  severity: "low" | "medium" | "high" | "critical";
  message: string;
  shipmentId: string;
  timestamp: string;
  location: string;
  resolved: boolean;
}

export interface RouteOption {
  name: string;
  distance: string;
  duration: string;
  traffic: "Low" | "Medium" | "High";
  recommended: boolean;
  path: [number, number][];
}

// Indian cities with coordinates
export const cities: Record<string, [number, number]> = {
  "Bengaluru": [12.9716, 77.5946],
  "Delhi": [28.7041, 77.1025],
  "Mumbai": [19.076, 72.8777],
  "Chennai": [13.0827, 80.2707],
  "Hyderabad": [17.385, 78.4867],
  "Kolkata": [22.5726, 88.3639],
  "Pune": [18.5204, 73.8567],
  "Ahmedabad": [23.0225, 72.5714],
  "Jaipur": [26.9124, 75.7873],
  "Lucknow": [26.8467, 80.9462],
  "Nagpur": [21.1458, 79.0882],
  "Bhopal": [23.2599, 77.4126],
};

const waypointsBLRtoDEL: [number, number][] = [
  [12.9716, 77.5946], [14.68, 77.60], [17.385, 78.4867],
  [21.1458, 79.0882], [23.2599, 77.4126], [26.9124, 75.7873], [28.7041, 77.1025],
];

const waypointsMUMtoCHN: [number, number][] = [
  [19.076, 72.8777], [18.5204, 73.8567], [17.385, 78.4867],
  [15.3173, 75.7139], [13.0827, 80.2707],
];

export const shipments: Shipment[] = [
  {
    id: "1", trackingId: "TRK-2024-001", origin: "Bengaluru", destination: "Delhi",
    originCoords: cities["Bengaluru"], destCoords: cities["Delhi"],
    status: "In Transit", progress: 45, currentLocation: "Near Hyderabad",
    currentCoords: [17.385, 78.4867], weight: "250 kg", type: "Electronics",
    sender: "TechCorp India", receiver: "Delhi Distributors",
    createdAt: "2024-03-15T08:00:00Z", eta: "2024-03-17T14:00:00Z",
    temperatureControlled: false, vehicle: "TN-07-AB-1234", driver: "Rajesh Kumar",
  },
  {
    id: "2", trackingId: "TRK-2024-002", origin: "Mumbai", destination: "Chennai",
    originCoords: cities["Mumbai"], destCoords: cities["Chennai"],
    status: "Out for Delivery", progress: 88, currentLocation: "Near Vellore",
    currentCoords: [12.9165, 79.1325], weight: "50 kg", type: "Pharmaceuticals",
    sender: "MedLife Pharma", receiver: "Chennai Medical Store",
    createdAt: "2024-03-14T06:00:00Z", eta: "2024-03-16T10:00:00Z",
    temperatureControlled: true, tempRange: [2, 8], currentTemp: 5.3,
    vehicle: "MH-12-CD-5678", driver: "Suresh Patil",
  },
  {
    id: "3", trackingId: "TRK-2024-003", origin: "Kolkata", destination: "Pune",
    originCoords: cities["Kolkata"], destCoords: cities["Pune"],
    status: "Warehouse", progress: 30, currentLocation: "Nagpur Warehouse",
    currentCoords: cities["Nagpur"], weight: "1200 kg", type: "Machinery",
    sender: "Eastern Steel Works", receiver: "Pune Auto Components",
    createdAt: "2024-03-13T12:00:00Z", eta: "2024-03-18T08:00:00Z",
    temperatureControlled: false, vehicle: "WB-06-EF-9012", driver: "Amit Das",
  },
  {
    id: "4", trackingId: "TRK-2024-004", origin: "Ahmedabad", destination: "Hyderabad",
    originCoords: cities["Ahmedabad"], destCoords: cities["Hyderabad"],
    status: "Picked", progress: 5, currentLocation: "Ahmedabad Hub",
    currentCoords: cities["Ahmedabad"], weight: "80 kg", type: "Food Products",
    sender: "Gujarat Foods", receiver: "Hyderabad Stores",
    createdAt: "2024-03-16T04:00:00Z", eta: "2024-03-19T16:00:00Z",
    temperatureControlled: true, tempRange: [-5, 0], currentTemp: -2.1,
    vehicle: "GJ-01-GH-3456", driver: "Vikas Sharma",
  },
  {
    id: "5", trackingId: "TRK-2024-005", origin: "Delhi", destination: "Mumbai",
    originCoords: cities["Delhi"], destCoords: cities["Mumbai"],
    status: "Delivered", progress: 100, currentLocation: "Mumbai",
    currentCoords: cities["Mumbai"], weight: "500 kg", type: "Textiles",
    sender: "North Textiles", receiver: "Mumbai Fashion Hub",
    createdAt: "2024-03-10T10:00:00Z", eta: "2024-03-13T18:00:00Z",
    temperatureControlled: false, vehicle: "DL-01-IJ-7890", driver: "Mohan Singh",
  },
  {
    id: "6", trackingId: "TRK-2024-006", origin: "Chennai", destination: "Jaipur",
    originCoords: cities["Chennai"], destCoords: cities["Jaipur"],
    status: "In Transit", progress: 62, currentLocation: "Near Bhopal",
    currentCoords: cities["Bhopal"], weight: "300 kg", type: "Chemicals",
    sender: "Chennai Chemicals Ltd", receiver: "Jaipur Industrial",
    createdAt: "2024-03-14T09:00:00Z", eta: "2024-03-17T20:00:00Z",
    temperatureControlled: true, tempRange: [15, 25], currentTemp: 19.8,
    vehicle: "TN-09-KL-2345", driver: "Karthik Rajan",
  },
];

export const alerts: Alert[] = [
  { id: "a1", type: "traffic", severity: "high", message: "Heavy traffic detected on NH-48 near Mumbai highway. Estimated delay: 45 minutes.", shipmentId: "1", timestamp: "2024-03-16T10:30:00Z", location: "Mumbai Highway NH-48", resolved: false },
  { id: "a2", type: "weather", severity: "medium", message: "Rain warning in Hyderabad region. Possible 30 min delay.", shipmentId: "1", timestamp: "2024-03-16T09:15:00Z", location: "Hyderabad", resolved: false },
  { id: "a3", type: "temperature", severity: "critical", message: "Temperature spike detected! Current: 12°C, Required: 2-8°C. Shipment at risk.", shipmentId: "2", timestamp: "2024-03-16T11:00:00Z", location: "Near Vellore", resolved: false },
  { id: "a4", type: "breakdown", severity: "critical", message: "Vehicle breakdown reported on NH-44. Emergency dispatch initiated.", shipmentId: "3", timestamp: "2024-03-16T08:45:00Z", location: "Nagpur Highway", resolved: false },
  { id: "a5", type: "delay", severity: "low", message: "Warehouse sorting delay. Expected 15 min additional processing.", shipmentId: "4", timestamp: "2024-03-16T07:00:00Z", location: "Ahmedabad Hub", resolved: true },
  { id: "a6", type: "traffic", severity: "medium", message: "Moderate congestion near Bhopal. Auto-rerouting in progress.", shipmentId: "6", timestamp: "2024-03-16T12:00:00Z", location: "Bhopal", resolved: false },
];

export const routeOptions: RouteOption[] = [
  { name: "Fastest Route", distance: "2,150 km", duration: "28h 15m", traffic: "Medium", recommended: true, path: waypointsBLRtoDEL },
  { name: "Shortest Route", distance: "1,980 km", duration: "32h 40m", traffic: "High", recommended: false, path: waypointsBLRtoDEL },
  { name: "Low Traffic Route", distance: "2,340 km", duration: "30h 10m", traffic: "Low", recommended: false, path: waypointsBLRtoDEL },
];

export const serviceCenters = [
  { name: "Highway Assist Nagpur", phone: "+91 98765 43210", distance: "3.2 km", coords: [21.16, 79.10] as [number, number] },
  { name: "Truck Service Point", phone: "+91 98765 43211", distance: "5.8 km", coords: [21.13, 79.05] as [number, number] },
  { name: "National Highway Garage", phone: "+91 98765 43212", distance: "8.1 km", coords: [21.18, 79.12] as [number, number] },
];

export const analyticsData = {
  deliveryPerformance: [
    { month: "Jan", onTime: 85, delayed: 15 }, { month: "Feb", onTime: 88, delayed: 12 },
    { month: "Mar", onTime: 82, delayed: 18 }, { month: "Apr", onTime: 90, delayed: 10 },
    { month: "May", onTime: 87, delayed: 13 }, { month: "Jun", onTime: 91, delayed: 9 },
  ],
  routeEfficiency: [
    { route: "BLR→DEL", efficiency: 87 }, { route: "MUM→CHN", efficiency: 92 },
    { route: "KOL→PUN", efficiency: 78 }, { route: "AMD→HYD", efficiency: 85 },
    { route: "DEL→MUM", efficiency: 90 }, { route: "CHN→JAI", efficiency: 83 },
  ],
  statusDistribution: [
    { name: "Delivered", value: 42, fill: "hsl(160 84% 39%)" },
    { name: "In Transit", value: 28, fill: "hsl(210 100% 50%)" },
    { name: "Out for Delivery", value: 15, fill: "hsl(38 92% 50%)" },
    { name: "Warehouse", value: 10, fill: "hsl(270 60% 55%)" },
    { name: "Picked", value: 5, fill: "hsl(215 20% 55%)" },
  ],
};

export const mockKpis = {
  total: 1248,
  high: 312,
  medium: 540,
  low: 396,
  latency: 42.5
};

export const severityData = [
  { name: 'High', value: 312, color: 'hsl(var(--danger))' },
  { name: 'Medium', value: 540, color: 'hsl(var(--warning))' },
  { name: 'Low', value: 396, color: 'hsl(var(--success))' }
];

export const monthlyTrend = [
  { month: 'Jan', count: 400 },
  { month: 'Feb', count: 300 },
  { month: 'Mar', count: 550 },
  { month: 'Apr', count: 450 },
  { month: 'May', count: 700 },
  { month: 'Jun', count: 650 },
  { month: 'Jul', count: 800 }
];

export const trafficDensityData = [
  { name: 'Low Traffic', High: 40, Medium: 80, Low: 120 },
  { name: 'Med Traffic', High: 90, Medium: 150, Low: 140 },
  { name: 'High Traffic', High: 182, Medium: 310, Low: 136 }
];

export const mockDetections = [
  {
    id: "DET-9821",
    location: "Main St & 4th Ave",
    coords: [40.7128, -74.0060],
    depth: 12.5,
    width: 45.0,
    severity: "High",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    status: "Pending"
  },
  {
    id: "DET-9820",
    location: "Broadway & Wall St",
    coords: [40.7081, -74.0113],
    depth: 4.2,
    width: 20.5,
    severity: "Low",
    timestamp: new Date(Date.now() - 1000 * 60 * 22).toISOString(),
    status: "Scheduled"
  },
  {
    id: "DET-9819",
    location: "Park Ave & 59th St",
    coords: [40.7633, -73.9696],
    depth: 8.1,
    width: 32.0,
    severity: "Medium",
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: "Pending"
  },
  {
    id: "DET-9818",
    location: "Lexington Ave & 42nd St",
    coords: [40.7516, -73.9755],
    depth: 15.3,
    width: 55.2,
    severity: "High",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    status: "Repaired"
  },
  {
    id: "DET-9817",
    location: "5th Ave & 82nd St",
    coords: [40.7794, -73.9632],
    depth: 6.5,
    width: 28.0,
    severity: "Medium",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    status: "Scheduled"
  }
];

export const systemHealth = {
  edgeStatus: 'Online',
  modelInferenceTime: 42, // ms
  cloudSync: 'Synced',
  dataThroughput: 12.4, // mbps
  cpuUtilization: 68, // %
  gpuUtilization: 82, // %
  memoryUsage: 45 // %
};

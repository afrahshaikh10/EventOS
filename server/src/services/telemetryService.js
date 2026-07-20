/**
 * Telemetry Service - Generates realistic real-time simulated stadium telemetry.
 */

let telemetryState = {
  totalVisitors: 68450,
  maxCapacity: 75000,
  crowdDensity: 91.2, // %
  parkingOccupancy: 84.5, // %
  sustainabilityScore: 92, // /100
  weather: {
    temp: 24,
    condition: 'Clear',
    humidity: 52,
    windKm: 12
  },
  activeAlertsCount: 3,
  gates: [
    { id: 'Gate A (South)', occupancy: 88, status: 'RED', waitMin: 18, ratePerMin: 120 },
    { id: 'Gate B (West)', occupancy: 42, status: 'GREEN', waitMin: 3, ratePerMin: 210 },
    { id: 'Gate C (North)', occupancy: 55, status: 'YELLOW', waitMin: 7, ratePerMin: 180 },
    { id: 'Gate D (VIP/East)', occupancy: 28, status: 'GREEN', waitMin: 1, ratePerMin: 90 }
  ],
  parkingLots: [
    { id: 'Lot A (North)', occupancy: 96, status: 'FULL' },
    { id: 'Lot B (West)', occupancy: 78, status: 'OPEN' },
    { id: 'Lot C (South)', occupancy: 82, status: 'OPEN' },
    { id: 'Lot D (VIP)', occupancy: 64, status: 'OPEN' }
  ],
  restrooms: [
    { location: 'Concourse 1 West', waitMin: 2, status: 'LOW' },
    { location: 'Concourse 1 East', waitMin: 9, status: 'HIGH' },
    { location: 'Concourse 2 VIP', waitMin: 1, status: 'LOW' }
  ],
  incidents: [
    { id: 'INC-101', type: 'Medical', title: 'Heat exhaustion at Sec 114', status: 'DISPATCHED', priority: 'HIGH', time: '2 mins ago' },
    { id: 'INC-102', type: 'Crowd', title: 'Gate A turnstile bottleneck', status: 'REROUTING', priority: 'MEDIUM', time: '6 mins ago' },
    { id: 'INC-103', type: 'Security', title: 'Unattended item reported', status: 'INSPECTING', priority: 'HIGH', time: '12 mins ago' }
  ],
  sustainabilityMetrics: {
    co2AvoidedTons: 14.2,
    renewableEnergyPercent: 68,
    recyclingRatePercent: 84.5,
    waterSavedLiters: 12400
  }
};

export function getTelemetryData() {
  // Slightly drift metrics for live feel
  const drift = (Math.random() - 0.48) * 10;
  telemetryState.totalVisitors = Math.min(75000, Math.max(50000, Math.round(telemetryState.totalVisitors + drift)));
  telemetryState.crowdDensity = parseFloat(((telemetryState.totalVisitors / telemetryState.maxCapacity) * 100).toFixed(1));
  
  return telemetryState;
}

export type UserRole = 'visitor' | 'organizer' | 'security' | 'vendor';

export interface UserSession {
  name: string;
  email: string;
  role: UserRole;
  loggedAt: string;
}

export interface TelemetryData {
  totalVisitors: number;
  maxCapacity: number;
  crowdDensity: number;
  parkingOccupancy: number;
  sustainabilityScore: number;
  weather: {
    temp: number;
    condition: string;
    humidity: number;
    windKm: number;
  };
  activeAlertsCount: number;
  gates: Array<{
    id: string;
    occupancy: number;
    status: 'GREEN' | 'YELLOW' | 'RED';
    waitMin: number;
    ratePerMin: number;
  }>;
  parkingLots: Array<{
    id: string;
    occupancy: number;
    status: 'OPEN' | 'FULL';
  }>;
  restrooms: Array<{
    location: string;
    waitMin: number;
    status: 'LOW' | 'HIGH';
  }>;
  incidents: Array<{
    id: string;
    type: string;
    title: string;
    status: string;
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
    time: string;
  }>;
  sustainabilityMetrics: {
    co2AvoidedTons: number;
    renewableEnergyPercent: number;
    recyclingRatePercent: number;
    waterSavedLiters: number;
  };
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'alert' | 'success';
  timestamp: string;
}

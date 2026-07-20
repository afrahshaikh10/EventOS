import React from 'react';
import { TelemetryData } from '../types';
import { 
  Users, 
  Activity, 
  Car, 
  AlertTriangle, 
  Sun, 
  Leaf,
  TrendingUp
} from 'lucide-react';

interface Props {
  telemetry: TelemetryData | null;
}

export const TopKpiCards: React.FC<Props> = ({ telemetry }) => {
  if (!telemetry) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass-panel p-4 h-24 animate-pulse bg-[#161922]/50 border border-white/[0.08]" />
        ))}
      </div>
    );
  }

  const {
    totalVisitors,
    maxCapacity,
    crowdDensity,
    parkingOccupancy,
    sustainabilityScore,
    weather,
    activeAlertsCount
  } = telemetry;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      
      {/* 1. Total Visitors */}
      <div className="glass-panel p-4 glass-panel-hover border-l-4 border-l-violet-500 border-white/[0.08]">
        <div className="flex items-center justify-between text-slate-400 mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider">Visitors</span>
          <Users className="w-4 h-4 text-violet-400" />
        </div>
        <div className="text-xl font-extrabold text-white">
          {totalVisitors.toLocaleString()}
        </div>
        <div className="flex items-center space-x-1 text-[11px] text-slate-400 mt-1">
          <span>{((totalVisitors / maxCapacity) * 100).toFixed(0)}% Capacity</span>
        </div>
      </div>

      {/* 2. Crowd Level */}
      <div className="glass-panel p-4 glass-panel-hover border-l-4 border-l-indigo-500 border-white/[0.08]">
        <div className="flex items-center justify-between text-slate-400 mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider">Crowd Density</span>
          <Activity className="w-4 h-4 text-indigo-400" />
        </div>
        <div className="text-xl font-extrabold text-white flex items-center justify-between">
          <span>{crowdDensity}%</span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
            crowdDensity > 85 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
          }`}>
            {crowdDensity > 85 ? 'HIGH' : 'MOD'}
          </span>
        </div>
        <div className="w-full bg-slate-900 rounded-full h-1.5 mt-2 overflow-hidden border border-white/[0.08]">
          <div 
            className="bg-gradient-to-r from-violet-500 to-indigo-500 h-1.5 rounded-full transition-all duration-500" 
            style={{ width: `${crowdDensity}%` }} 
          />
        </div>
      </div>

      {/* 3. Parking Occupancy */}
      <div className="glass-panel p-4 glass-panel-hover border-l-4 border-l-purple-500 border-white/[0.08]">
        <div className="flex items-center justify-between text-slate-400 mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider">Parking</span>
          <Car className="w-4 h-4 text-purple-400" />
        </div>
        <div className="text-xl font-extrabold text-white">
          {parkingOccupancy}%
        </div>
        <div className="flex items-center text-[11px] text-purple-300 mt-1">
          <span>Lots B & C Open</span>
        </div>
      </div>

      {/* 4. Active Alerts */}
      <div className="glass-panel p-4 glass-panel-hover border-l-4 border-l-amber-500 border-white/[0.08]">
        <div className="flex items-center justify-between text-slate-400 mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider">Active Alerts</span>
          <AlertTriangle className="w-4 h-4 text-amber-400" />
        </div>
        <div className="text-xl font-extrabold text-amber-400 flex items-center gap-1.5">
          <span>{activeAlertsCount}</span>
          <span className="text-xs text-slate-400 font-normal">Active</span>
        </div>
        <div className="text-[11px] text-slate-400 mt-1">
          Gate A divert broadcast
        </div>
      </div>

      {/* 5. Weather */}
      <div className="glass-panel p-4 glass-panel-hover border-l-4 border-l-cyan-500 border-white/[0.08]">
        <div className="flex items-center justify-between text-slate-400 mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider">Weather</span>
          <Sun className="w-4 h-4 text-cyan-400" />
        </div>
        <div className="text-xl font-extrabold text-white">
          {weather ? `${weather.temp}°C` : '24°C'}
        </div>
        <div className="text-[11px] text-slate-400 mt-1">
          Clear | 12 km/h
        </div>
      </div>

      {/* 6. Eco Score */}
      <div className="glass-panel p-4 glass-panel-hover border-l-4 border-l-emerald-500 border-white/[0.08]">
        <div className="flex items-center justify-between text-slate-400 mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider">Eco Score</span>
          <Leaf className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="text-xl font-extrabold text-emerald-400 flex items-baseline gap-1">
          <span>{sustainabilityScore}</span>
          <span className="text-xs text-slate-400 font-normal">/ 100</span>
        </div>
        <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-semibold">
          <TrendingUp className="w-3 h-3" />
          <span>+4.2% vs target</span>
        </div>
      </div>

    </div>
  );
};

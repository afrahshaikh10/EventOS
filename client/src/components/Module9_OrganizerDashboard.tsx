import React from 'react';
import { TelemetryData } from '../types';
import { 
  Users, Activity, ShieldAlert, HeartPulse, Car, Sun, Radio, Layers, BarChart2 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  telemetry: TelemetryData | null;
}

export const Module9_OrganizerDashboard: React.FC<Props> = ({ telemetry }) => {
  if (!telemetry) return null;

  return (
    <div className="space-y-6">
      
      {/* Top Command Banner */}
      <div className="glass-panel p-6 border-l-4 border-l-purple-600 bg-slate-900/90 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-black text-white">Organizer Mission Control Center</h2>
            <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
              OPERATIONAL LEVEL 1
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Real-time gate processing, incident dispatch, and telemetry control</p>
        </div>

        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shadow-lg shadow-purple-500/20">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>Broadcast All Gates</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Gate Throughput Analytics */}
        <div className="lg:col-span-8 glass-panel p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-purple-400" />
              Live Gate Throughput & Wait Times
            </h3>
            <span className="text-xs text-slate-400">Target: &lt; 5 min per visitor</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={telemetry.gates}>
                <XAxis dataKey="id" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} unit=" min" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="waitMin" radius={[8, 8, 0, 0]}>
                  {telemetry.gates.map((entry, index) => (
                    <Cell key={`c-${index}`} fill={entry.waitMin > 10 ? '#ef4444' : entry.waitMin > 5 ? '#f59e0b' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400">Total Scanners Online</div>
              <div className="text-lg font-bold text-emerald-400">32 / 32 Active</div>
            </div>
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400">Avg Scan Speed</div>
              <div className="text-lg font-bold text-blue-400">3.2 sec / person</div>
            </div>
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400">Turnstile Error Rate</div>
              <div className="text-lg font-bold text-purple-400">0.02%</div>
            </div>
          </div>
        </div>

        {/* Live Incident Watch */}
        <div className="lg:col-span-4 glass-panel p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              Active Operations Incidents
            </h3>
            <span className="text-xs px-2 py-0.5 bg-red-500/20 text-red-400 font-bold rounded-full">
              {telemetry.incidents.length} Unresolved
            </span>
          </div>

          <div className="space-y-3">
            {telemetry.incidents.map((inc) => (
              <div key={inc.id} className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{inc.id} - {inc.type}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400">{inc.priority}</span>
                </div>
                <div className="text-xs text-slate-300 mt-1">{inc.title}</div>
                <div className="flex items-center justify-between mt-2 text-[10px] text-slate-500">
                  <span>Status: {inc.status}</span>
                  <span>{inc.time}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs transition-all">
            View All Incident Logs
          </button>
        </div>

      </div>

    </div>
  );
};

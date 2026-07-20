import React from 'react';
import { TelemetryData } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, Cell 
} from 'recharts';
import { Activity, Clock, ShieldAlert, Cpu, AlertCircle, ArrowUpRight } from 'lucide-react';

interface Props {
  telemetry: TelemetryData | null;
}

export const Module3_CrowdIntelligence: React.FC<Props> = ({ telemetry }) => {
  if (!telemetry) return null;

  const gateChartData = telemetry.gates.map((g) => ({
    name: g.id.split(' ')[0] + ' ' + g.id.split(' ')[1],
    occupancy: g.occupancy,
    wait: g.waitMin,
    status: g.status,
  }));

  const timeSeriesData = [
    { time: '16:00', visitors: 18000, congestion: 24 },
    { time: '16:30', visitors: 32000, congestion: 42 },
    { time: '17:00', visitors: 48000, congestion: 64 },
    { time: '17:30', visitors: 61000, congestion: 82 },
    { time: '18:00', visitors: 68450, congestion: 91 },
    { time: '18:30 (Predicted)', visitors: 73500, congestion: 98 },
    { time: '19:00 (Event Start)', visitors: 74200, congestion: 85 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner Predictive Insight */}
      <div className="glass-panel p-5 border-l-4 border-l-purple-500 bg-gradient-to-r from-purple-900/20 via-slate-900 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-purple-500/20 text-purple-400 rounded-xl border border-purple-500/30 mt-0.5">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-bold text-white">AI Crowd Congestion Predictor</h3>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-purple-500/20 text-purple-300 rounded-full">LIVE PREDICTION</span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              AI forecasts peak venue entry at <strong>18:30 (T-Minus 30 mins to Kickoff)</strong>. Gate A line wait time projected to reach <strong>24 minutes</strong>.
            </p>
          </div>
        </div>
        <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-purple-500/25 shrink-0">
          <span>Apply Divert Strategy</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Gate Occupancy & Wait Times Chart */}
        <div className="lg:col-span-7 glass-panel p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Gate Occupancy & Wait Times</h3>
              <p className="text-xs text-slate-400">Real-time throughput metrics per entrance</p>
            </div>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Live Camera Feeds
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gateChartData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Bar dataKey="occupancy" radius={[8, 8, 0, 0]}>
                  {gateChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.status === 'RED' ? '#ef4444' : entry.status === 'YELLOW' ? '#f59e0b' : '#10b981'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-slate-800 text-center">
            {telemetry.gates.map((g) => (
              <div key={g.id} className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
                <div className="text-xs font-bold text-white truncate">{g.id.split(' ')[0]}</div>
                <div className="text-sm font-extrabold text-blue-400">{g.waitMin} min wait</div>
                <div className="text-[10px] text-slate-400">{g.ratePerMin} pass/min</div>
              </div>
            ))}
          </div>
        </div>

        {/* Time-Series Crowd Arrival Trend */}
        <div className="lg:col-span-5 glass-panel p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Crowd Inflow Trend</h3>
              <p className="text-xs text-slate-400">Actual vs AI Projected Inflow</p>
            </div>
            <Activity className="w-4 h-4 text-blue-400" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
                <defs>
                  <linearGradient id="colorVis" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="visitors" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorVis)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Restroom & Amenities Queue Gauge */}
          <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
            <div className="text-xs font-bold text-slate-300">Restroom Queue Forecast</div>
            {telemetry.restrooms.map((r, i) => (
              <div key={i} className="flex items-center justify-between text-xs p-2 bg-slate-950/40 rounded-lg">
                <span className="text-slate-300">{r.location}</span>
                <span className={`font-bold ${r.status === 'HIGH' ? 'text-amber-400' : 'text-emerald-400'}`}>
                  ~{r.waitMin} min wait
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
};

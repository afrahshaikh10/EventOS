import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText, AgentBadge } from '../utils/formatText';
import { AgentOrchestrationVisualizer } from './AgentOrchestrationVisualizer';
import { MapPin, Navigation, Compass, Layers, ShieldCheck, Zap, CornerDownRight, CheckCircle2 } from 'lucide-react';

export const Module2_SmartNavigation: React.FC = () => {
  const [selectedGate, setSelectedGate] = useState<string>('Gate B (West)');
  const [destination, setDestination] = useState<string>('Section 104');
  const [accessibleOnly, setAccessibleOnly] = useState<boolean>(false);

  const [navigationAI, setNavigationAI] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleFetchRoute = async () => {
    setIsLoading(true);
    setNavigationAI('');

    await streamAIResponse(
      '/api/navigation',
      { origin: selectedGate, destination, accessibleOnly },
      (chunk) => setNavigationAI((prev) => prev + chunk),
      () => setIsLoading(false),
      () => setIsLoading(false)
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Interactive Stadium Map Visualization */}
      <div className="lg:col-span-7 glass-panel p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Compass className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">Interactive Venue & Gate Topology Map</h3>
          </div>
          <span className="px-2.5 py-1 text-[11px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
            Live Gate Telemetry Active
          </span>
        </div>

        {/* 2D SVG Interactive Stadium Layout Map */}
        <div className="relative w-full h-80 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center p-4">
          <svg viewBox="0 0 600 400" className="w-full h-full">
            {/* Outer Perimeter */}
            <rect x="20" y="20" width="560" height="360" rx="30" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 4" />
            
            {/* Stadium Pitch / Field */}
            <ellipse cx="300" cy="200" rx="200" ry="120" fill="#0f172a" stroke="#334155" strokeWidth="4" />
            <ellipse cx="300" cy="200" rx="140" ry="80" fill="#022c22" stroke="#059669" strokeWidth="2" />
            <line x1="300" y1="120" x2="300" y2="280" stroke="#059669" strokeWidth="2" />
            <circle cx="300" cy="200" r="30" fill="none" stroke="#059669" strokeWidth="2" />

            {/* Stadium Concourse Zones & Heatmaps */}
            {/* North Concourse */}
            <path d="M 160,110 A 180,100 0 0,1 440,110" fill="none" stroke="#ef4444" strokeWidth="16" opacity="0.3" />
            {/* South Concourse */}
            <path d="M 160,290 A 180,100 0 0,0 440,290" fill="none" stroke="#10b981" strokeWidth="16" opacity="0.4" />

            {/* Gate Markers & Pins */}
            {/* Gate A (Red - Heavy) */}
            <g className="cursor-pointer" onClick={() => setSelectedGate('Gate A (South)')}>
              <circle cx="300" cy="360" r="14" fill="#ef4444" className="animate-ping" opacity="0.4" />
              <circle cx="300" cy="360" r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
              <text x="300" y="388" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">Gate A (Red)</text>
            </g>

            {/* Gate B (Green - Clear) */}
            <g className="cursor-pointer" onClick={() => setSelectedGate('Gate B (West)')}>
              <circle cx="50" cy="200" r="10" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
              <text x="50" y="228" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold">Gate B (Fast)</text>
            </g>

            {/* Gate C (Yellow) */}
            <g className="cursor-pointer" onClick={() => setSelectedGate('Gate C (North)')}>
              <circle cx="300" cy="40" r="10" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
              <text x="300" y="28" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="bold">Gate C (Med)</text>
            </g>

            {/* Gate D (VIP) */}
            <g className="cursor-pointer" onClick={() => setSelectedGate('Gate D (VIP)')}>
              <circle cx="550" cy="200" r="10" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
              <text x="550" y="228" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="bold">Gate D (VIP)</text>
            </g>

            {/* Animated Path Overlay from Gate B to Sec 104 */}
            <path
              d="M 50,200 Q 150,150 220,160"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="4"
              strokeDasharray="6 6"
              className="animate-pulse"
            />
            <circle cx="220" cy="160" r="6" fill="#3b82f6" />
            <text x="220" y="148" textAnchor="middle" fill="#60a5fa" fontSize="10" fontWeight="bold">Sec 104</text>
          </svg>
        </div>

        {/* Legend & Gate Selectors */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
          <button
            onClick={() => setSelectedGate('Gate A (South)')}
            className={`p-2 rounded-xl text-xs border text-left transition-all ${
              selectedGate.includes('Gate A') ? 'bg-red-500/20 border-red-500 text-red-300' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="font-bold">Gate A (South)</div>
            <div className="text-[10px] text-red-400">88% Load - 18m wait</div>
          </button>

          <button
            onClick={() => setSelectedGate('Gate B (West)')}
            className={`p-2 rounded-xl text-xs border text-left transition-all ${
              selectedGate.includes('Gate B') ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="font-bold">Gate B (West)</div>
            <div className="text-[10px] text-emerald-400">42% Load - 3m wait</div>
          </button>

          <button
            onClick={() => setSelectedGate('Gate C (North)')}
            className={`p-2 rounded-xl text-xs border text-left transition-all ${
              selectedGate.includes('Gate C') ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="font-bold">Gate C (North)</div>
            <div className="text-[10px] text-amber-400">55% Load - 7m wait</div>
          </button>

          <button
            onClick={() => setSelectedGate('Gate D (VIP)')}
            className={`p-2 rounded-xl text-xs border text-left transition-all ${
              selectedGate.includes('Gate D') ? 'bg-blue-500/20 border-blue-500 text-blue-300' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="font-bold">Gate D (VIP)</div>
            <div className="text-[10px] text-blue-400">28% Load - 1m wait</div>
          </button>
        </div>

      </div>

      {/* AI Pathfinding & Guidance Controls */}
      <div className="lg:col-span-5 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Navigation className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">AI Pathfinding Assistant</h3>
          </div>

          <div className="space-y-4 mb-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Starting Point / Entry</label>
              <input
                type="text"
                value={selectedGate}
                onChange={(e) => setSelectedGate(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Destination Zone</label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
              >
                <option value="Section 104 (West Stand)">Section 104 (West Stand)</option>
                <option value="Section 210 (North Upper)">Section 210 (North Upper)</option>
                <option value="Food Court Central">Food Court Central</option>
                <option value="VIP Lounge Level 2">VIP Lounge Level 2</option>
                <option value="Medical Station 1">Medical Station 1</option>
              </select>
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <input
                type="checkbox"
                id="acc"
                checked={accessibleOnly}
                onChange={(e) => setAccessibleOnly(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded bg-slate-900 border-slate-700 focus:ring-0"
              />
              <label htmlFor="acc" className="text-xs text-slate-300">
                ♿ Prioritize Accessible Ramps & Elevators Only
              </label>
            </div>

            <button
              onClick={handleFetchRoute}
              disabled={isLoading}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              <Zap className="w-4 h-4" />
              <span>Calculate Optimal AI Route</span>
            </button>
          </div>

          <div className="prose prose-invert prose-sm bg-slate-950/70 p-4 rounded-xl border border-slate-800 min-h-[160px] text-slate-200">
            {isLoading && !navigationAI ? (
              <AgentOrchestrationVisualizer isStreaming={!!navigationAI} />
            ) : navigationAI ? (
              <>
                <AgentBadge name="🚦 Crowd & Navigation Agent" status="Calculating Optimal Pathway" />
                {renderFormattedText(navigationAI)}
              </>
            ) : (
              <p className="text-xs text-slate-500 text-center py-8">
                Click "Calculate Optimal AI Route" to generate real-time walking directions and crowd-avoidance pathways.
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Accuracy: ±1.2m via UWB Beacons</span>
          <span className="text-emerald-400 font-semibold">Low Crowd Route Sync</span>
        </div>
      </div>

    </div>
  );
};

import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText } from '../utils/formatText';
import { TelemetryData } from '../types';
import { Leaf, Zap, Droplets, Recycle, Sparkles, TrendingDown, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  telemetry: TelemetryData | null;
}

export const Module14_SustainabilityDashboard: React.FC<Props> = ({ telemetry }) => {
  const [aiEcoAdvice, setAiEcoAdvice] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleFetchEcoAdvice = async () => {
    setLoading(true);
    setAiEcoAdvice('');

    await streamAIResponse(
      '/api/sustainability',
      {},
      (chunk) => setAiEcoAdvice((prev) => prev + chunk),
      () => setLoading(false),
      () => setLoading(false)
    );
  };

  const wasteData = [
    { category: 'Recycled Compostable', amount: 84.5 },
    { category: 'Paper & Cardboard', amount: 11.2 },
    { category: 'Landfill Waste', amount: 4.3 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Sustainability Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glass-panel p-5 border-l-4 border-l-emerald-500">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Carbon Footprint Avoided</span>
            <Leaf className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">14.2 Tons</div>
          <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-semibold">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>-18% vs baseline target</span>
          </div>
        </div>

        <div className="glass-panel p-5 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Renewable Power Mix</span>
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white">68% Solar Grid</div>
          <div className="text-xs text-amber-300 mt-1">Stadia Solar Roof Active</div>
        </div>

        <div className="glass-panel p-5 border-l-4 border-l-sky-500">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Water Saved</span>
            <Droplets className="w-5 h-5 text-sky-400" />
          </div>
          <div className="text-2xl font-black text-white">12,400 Liters</div>
          <div className="text-xs text-sky-300 mt-1">Smart Low-Flow Sensor Valves</div>
        </div>

        <div className="glass-panel p-5 border-l-4 border-l-indigo-500">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Waste Diversion Score</span>
            <Recycle className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">84.5% Zero-Waste</div>
          <div className="text-xs text-indigo-300 mt-1">Compostable Packaging Only</div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Waste Composition Breakdown */}
        <div className="lg:col-span-5 glass-panel p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Recycle className="w-4 h-4 text-emerald-400" />
              Waste Diversion & Recycling Breakdown
            </h3>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteData} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={11} unit="%" />
                <YAxis dataKey="category" type="category" stroke="#64748b" fontSize={10} width={130} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="amount" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-300">
            <div className="font-bold text-emerald-400 mb-1">🌿 Green Stadium Pledge</div>
            <p>100% of vendor food containers and cutlery are made from biodegradable sugar cane fiber.</p>
          </div>
        </div>

        {/* AI Sustainability Recommendations Stream */}
        <div className="lg:col-span-7 glass-panel p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                AI Environmental Strategy Recommendations
              </h3>

              <button
                onClick={handleFetchEcoAdvice}
                disabled={loading}
                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-lg shadow-emerald-600/20"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Sustainability AI</span>
              </button>
            </div>

            <div className="prose prose-invert prose-sm min-h-[300px] bg-slate-950/80 p-5 rounded-xl border border-slate-800 text-slate-200 leading-relaxed">
              {aiEcoAdvice ? renderFormattedText(aiEcoAdvice) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-20">
                  <Leaf className="w-10 h-10 mb-3 text-slate-700 animate-bounce" />
                  <p className="text-sm font-medium">Click "Ask Sustainability AI" for carbon optimization suggestions.</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>ISO 20121 Sustainable Event Certified</span>
            <span className="text-emerald-400 font-semibold">Net Zero Target 2028</span>
          </div>
        </div>

      </div>

    </div>
  );
};

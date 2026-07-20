import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText } from '../utils/formatText';
import { Store, TrendingUp, AlertTriangle, Users, Sparkles, DollarSign, PackageCheck } from 'lucide-react';

export const Module13_VendorIntelligence: React.FC = () => {
  const [vendorName, setVendorName] = useState<string>('Concession Stall West 104');
  const [aiOutput, setAiOutput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleFetchVendorAI = async () => {
    setLoading(true);
    setAiOutput('');

    await streamAIResponse(
      '/api/vendor',
      { vendorName },
      (chunk) => setAiOutput((prev) => prev + chunk),
      () => setLoading(false),
      () => setLoading(false)
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Controls & Metrics */}
      <div className="lg:col-span-5 glass-panel p-6 border-l-4 border-l-amber-500">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Vendor Intelligence Portal</h2>
            <p className="text-xs text-slate-400">Predictive sales, inventory warnings & staff scheduling</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Select Concession / Store</label>
            <select
              value={vendorName}
              onChange={(e) => setVendorName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
            >
              <option value="Concession Stall West 104">Concession Stall West 104 (Green Bowl)</option>
              <option value="Concession Stall East 112">Concession Stall East 112 (Craft Burgers)</option>
              <option value="Official Merchandise Store South">Official Merchandise Store South</option>
              <option value="VIP Bar Lounge Level 2">VIP Bar Lounge Level 2</option>
            </select>
          </div>

          <button
            onClick={handleFetchVendorAI}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            <Sparkles className="w-5 h-5" />
            <span>Generate AI Demand Forecast</span>
          </button>
        </div>

        {/* Real-time Inventory Status Badges */}
        <div className="mt-6 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stock & Inventory Health</div>
          
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <PackageCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-slate-200">Bottled Mineral Water</span>
            </div>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              Low Stock (180 left)
            </span>
          </div>

          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <PackageCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-slate-200">Vegan Grain Bowls</span>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Optimal (540 left)
            </span>
          </div>

          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <PackageCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-slate-200">Matchday Scarves</span>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              High Demand (210 left)
            </span>
          </div>
        </div>

      </div>

      {/* AI Vendor Forecast Stream */}
      <div className="lg:col-span-7 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Concession Peak-Hour & Revenue Intelligence
            </h3>
          </div>

          <div className="prose prose-invert prose-sm min-h-[380px] bg-slate-950/80 p-5 rounded-xl border border-slate-800 text-slate-200 leading-relaxed">
            {aiOutput ? renderFormattedText(aiOutput) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-24">
                <Store className="w-12 h-12 mb-3 text-slate-700 animate-bounce" />
                <p className="text-sm font-medium">Click "Generate AI Demand Forecast" to view peak times and staffing tips.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Stall POS Terminal Connected</span>
          <span className="text-amber-400 font-semibold">Pre-Pour Beverages Recommended</span>
        </div>
      </div>

    </div>
  );
};

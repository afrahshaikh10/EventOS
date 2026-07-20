import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText, AgentBadge } from '../utils/formatText';
import { AgentOrchestrationVisualizer } from './AgentOrchestrationVisualizer';
import { Utensils, ShoppingBag, Clock, MapPin, Filter, Sparkles, DollarSign, Check } from 'lucide-react';

export const Module4_FoodMerchAssistant: React.FC = () => {
  const [diet, setDiet] = useState<string>('Vegetarian');
  const [budget, setBudget] = useState<string>('Medium ($10-$20)');
  const [location, setLocation] = useState<string>('Concourse 1 West');

  const [aiOutput, setAiOutput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleRecommend = async () => {
    setLoading(true);
    setAiOutput('');

    await streamAIResponse(
      '/api/food',
      { diet, budget, location },
      (chunk) => setAiOutput((prev) => prev + chunk),
      () => setLoading(false),
      () => setLoading(false)
    );
  };

  const stalls = [
    {
      name: 'Green Bowl Express',
      sec: 'Section 104',
      tags: ['Vegan', 'Halal', 'Gluten-Free'],
      wait: '3 mins',
      dist: '120m',
      rating: '4.9 ⭐',
      popular: 'Avocado Grain Bowl & Fresh Smoothies'
    },
    {
      name: 'Artisan Craft Burgers',
      sec: 'Section 112',
      tags: ['Plant-Based', 'Classic Beef'],
      wait: '7 mins',
      dist: '280m',
      rating: '4.8 ⭐',
      popular: 'Double Truffle Burger & Fries'
    },
    {
      name: 'Official Event Merch Store A',
      sec: 'South Plaza',
      tags: ['Jerseys', 'Caps', 'Limited Pins'],
      wait: '5 mins',
      dist: '150m',
      rating: '5.0 ⭐',
      popular: 'Official Tournament Match Jersey'
    },
    {
      name: 'Taco Fiesta & Nachos',
      sec: 'Section 204',
      tags: ['Vegetarian', 'Kids Friendly'],
      wait: '4 mins',
      dist: '210m',
      rating: '4.7 ⭐',
      popular: 'Loaded Loaded Nacho Bucket'
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Controls & Filters */}
      <div className="lg:col-span-5 glass-panel p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI Food & Merchandise Finder</h2>
            <p className="text-xs text-slate-400">Dietary filtered stall guide & queue monitor</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Dietary Preference</label>
            <div className="grid grid-cols-2 gap-2">
              {['Vegetarian', 'Vegan', 'Halal', 'Kids Friendly'].map((d) => (
                <button
                  key={d}
                  onClick={() => setDiet(d)}
                  className={`p-2 rounded-xl text-xs font-semibold border transition-all text-left flex items-center justify-between ${
                    diet === d ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <span>{d}</span>
                  {diet === d && <Check className="w-3.5 h-3.5 text-amber-400" />}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Budget Tier</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
              >
                <option value="Budget ($5-$10)">Budget ($5-$10)</option>
                <option value="Medium ($10-$20)">Medium ($10-$20)</option>
                <option value="Premium ($20+)">Premium ($20+)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Your Location</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
              >
                <option value="Concourse 1 West">Concourse 1 West</option>
                <option value="Concourse 1 East">Concourse 1 East</option>
                <option value="North Plaza">North Plaza</option>
                <option value="South Plaza">South Plaza</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleRecommend}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            <Sparkles className="w-5 h-5" />
            <span>Ask AI Food Assistant</span>
          </button>
        </div>

        {/* Live Stalls Cards */}
        <div className="mt-6 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nearby Verified Outlets</div>
          {stalls.map((s, i) => (
            <div key={i} className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between">
                <div className="font-bold text-sm text-white">{s.name}</div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">{s.wait} queue</span>
              </div>
              <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                <span>📍 {s.sec}</span>
                <span>• {s.dist} walk</span>
                <span className="text-amber-400">{s.rating}</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {s.tags.map((t, j) => (
                  <span key={j} className="text-[10px] px-2 py-0.5 bg-slate-900 text-slate-300 rounded-md border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* AI Detailed Recommendation Stream */}
      <div className="lg:col-span-7 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">AI Concession & Merch Synthesis</h3>
          </div>

          <div className="prose prose-invert prose-sm min-h-[380px] bg-slate-950/70 p-5 rounded-xl border border-slate-800 leading-relaxed text-slate-200">
            {loading && !aiOutput ? (
              <AgentOrchestrationVisualizer isStreaming={!!aiOutput} />
            ) : aiOutput ? (
              <>
                <AgentBadge name="🍔 Experience & Concession Agent" status="Matching Dietary Stalls" />
                {renderFormattedText(aiOutput)}
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-24">
                <Utensils className="w-10 h-10 mb-3 text-slate-700 animate-bounce" />
                <p className="text-sm font-medium">Select your dietary preferences and click "Ask AI Food Assistant"</p>
                <p className="text-xs text-slate-600 mt-1">AI will calculate walking distances, live queue times, & best stalls.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Stall POS Telemetry Connected</span>
          <span className="text-amber-400 font-semibold">100% Verified Food Outlets</span>
        </div>
      </div>

    </div>
  );
};

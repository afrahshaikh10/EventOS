import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText, AgentBadge } from '../utils/formatText';
import { AgentOrchestrationVisualizer } from './AgentOrchestrationVisualizer';
import { AlertTriangle, HeartPulse, Flame, UserX, ShieldAlert, PhoneCall, Radio, Loader2 } from 'lucide-react';

export const Module5_EmergencyAssistant: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Medical Emergency');
  const [details, setDetails] = useState<string>('Attendee experiencing dizziness near Section 114, Row H');

  const [aiOutput, setAiOutput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const categories = [
    { id: 'Medical Emergency', icon: HeartPulse, color: 'text-red-400 bg-red-500/20 border-red-500/30' },
    { id: 'Fire & Smoke Alert', icon: Flame, color: 'text-orange-400 bg-orange-500/20 border-orange-500/30' },
    { id: 'Lost Child / Missing Person', icon: UserX, color: 'text-amber-400 bg-amber-500/20 border-amber-500/30' },
    { id: 'Security Threat', icon: ShieldAlert, color: 'text-purple-400 bg-purple-500/20 border-purple-500/30' },
    { id: 'Evacuation Directive', icon: AlertTriangle, color: 'text-rose-400 bg-rose-500/20 border-rose-500/30' },
  ];

  const handleTriggerEmergency = async () => {
    setLoading(true);
    setAiOutput('');

    await streamAIResponse(
      '/api/emergency',
      { category: selectedCategory, details },
      (chunk) => setAiOutput((prev) => prev + chunk),
      () => setLoading(false),
      () => setLoading(false)
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Category Selectors & Incident Dispatch */}
      <div className="lg:col-span-5 glass-panel p-6 border-l-4 border-l-red-600">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center animate-pulse">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white">Emergency AI Assistant</h2>
            <p className="text-xs text-red-300 font-medium">1-Touch Instant Emergency Dispatch & Evacuation Guidance</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Select Incident Category</label>
          <div className="space-y-2">
            {categories.map((c) => {
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`w-full p-3 rounded-xl border text-left font-semibold text-xs transition-all flex items-center justify-between ${
                    selectedCategory === c.id
                      ? `${c.color} border-2 shadow-lg`
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{c.id}</span>
                  </div>
                  {selectedCategory === c.id && <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-400">ACTIVE</span>}
                </button>
              );
            })}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Incident Notes / Location</label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-red-500"
              placeholder="Specify section, row, or visual landmark..."
            />
          </div>

          <button
            onClick={handleTriggerEmergency}
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white font-extrabold rounded-xl shadow-xl shadow-red-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Synthesizing Emergency Response...</span>
              </>
            ) : (
              <>
                <Radio className="w-5 h-5 animate-pulse" />
                <span>ACTIVATE EMERGENCY AI DISPATCH</span>
              </>
            )}
          </button>
        </div>

        {/* Rapid Contact Hotline Card */}
        <div className="mt-6 p-4 bg-slate-950/80 rounded-xl border border-red-900/40 space-y-2">
          <div className="text-xs font-bold text-red-400 flex items-center gap-1.5">
            <PhoneCall className="w-4 h-4" />
            <span>Direct Stadium Emergency Hotline</span>
          </div>
          <div className="text-lg font-black text-white tracking-widest">+1-800-EVENT-911</div>
          <div className="text-[11px] text-slate-400">Command Control Center • Instant Response Desk</div>
        </div>

      </div>

      {/* AI Emergency Protocol Output */}
      <div className="lg:col-span-7 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              Live AI Triage & Safe Route Synthesis
            </h3>
            {loading && (
              <span className="text-xs text-red-400 flex items-center gap-1.5 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                Emergency Agent Active
              </span>
            )}
          </div>

          <div className="prose prose-invert prose-sm min-h-[380px] bg-slate-950/80 p-5 rounded-xl border border-slate-800 text-slate-200">
            {loading && !aiOutput ? (
              <AgentOrchestrationVisualizer isStreaming={!!aiOutput} />
            ) : aiOutput ? (
              <>
                <AgentBadge name="🚨 Emergency Agent" status="Triage & Evacuation Protocol" />
                {renderFormattedText(aiOutput)}
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-24">
                <AlertTriangle className="w-12 h-12 mb-3 text-red-500/40 animate-pulse" />
                <p className="text-sm font-medium text-slate-400">Select an emergency category and click "ACTIVATE EMERGENCY AI DISPATCH"</p>
                <p className="text-xs text-slate-600 mt-1">AI will output immediate steps, triage recommendations, & safe exit paths.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Multilingual Broadcast Ready (5 Languages)</span>
          <span className="text-red-400 font-semibold">Priority Level 1 Dispatch</span>
        </div>
      </div>

    </div>
  );
};

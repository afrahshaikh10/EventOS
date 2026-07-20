import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText } from '../utils/formatText';
import { ShieldAlert, AlertTriangle, Eye, ShieldCheck, UserCheck, Zap, Radio } from 'lucide-react';

export const Module12_SecurityIntelligence: React.FC = () => {
  const [incidents, setIncidents] = useState([
    {
      id: 'INC-892',
      type: 'Fight / Altercation',
      location: 'Section 118, Concourse Level 1',
      severity: 'HIGH',
      status: 'OPEN',
      summary: 'Disturbance between opposing fans near Beverage Counter 4.',
      time: '3 mins ago'
    },
    {
      id: 'INC-893',
      type: 'Suspicious Object',
      location: 'Gate 2 Ticket Booth East',
      severity: 'HIGH',
      status: 'INVESTIGATING',
      summary: 'Unattended black backpack under bench 12.',
      time: '7 mins ago'
    },
    {
      id: 'INC-894',
      type: 'Lost Child',
      location: 'Information Desk South',
      severity: 'MEDIUM',
      status: 'DISPATCHED',
      summary: '7-year-old boy in red shirt separated from parents.',
      time: '12 mins ago'
    },
    {
      id: 'INC-895',
      type: 'Medical Emergency',
      location: 'Section 204 Row F',
      severity: 'HIGH',
      status: 'TREATING',
      summary: 'Dehydration & fainting episode.',
      time: '18 mins ago'
    }
  ]);

  const [aiReport, setAiReport] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleRunSecurityTriage = async () => {
    setLoading(true);
    setAiReport('');

    await streamAIResponse(
      '/api/security',
      { incidents },
      (chunk) => setAiReport((prev) => prev + chunk),
      () => setLoading(false),
      () => setLoading(false)
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Incident Feed & Prioritization Board */}
      <div className="lg:col-span-6 glass-panel p-6 border-l-4 border-l-red-600">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center animate-pulse">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Security Command & Incident Feed</h2>
              <p className="text-xs text-slate-400">Real-time surveillance & priority triage</p>
            </div>
          </div>

          <button
            onClick={handleRunSecurityTriage}
            disabled={loading}
            className="px-3.5 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-lg shadow-red-600/20"
          >
            <Zap className="w-4 h-4" />
            <span>Run AI Triage Brief</span>
          </button>
        </div>

        <div className="space-y-3">
          {incidents.map((inc) => (
            <div key={inc.id} className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-black text-white">{inc.id}</span>
                  <span className="text-xs font-bold text-red-400">{inc.type}</span>
                </div>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                  inc.severity === 'HIGH' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {inc.severity} RISK
                </span>
              </div>
              <div className="text-xs text-slate-300 font-medium">{inc.summary}</div>
              <div className="flex items-center justify-between mt-3 text-[11px] text-slate-500 border-t border-slate-900 pt-2">
                <span>📍 {inc.location}</span>
                <span>⏱️ {inc.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
            <div className="text-xs text-slate-400">Guards Deployed</div>
            <div className="text-base font-extrabold text-emerald-400">48 / 50 Active</div>
          </div>
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
            <div className="text-xs text-slate-400">CCTV Lock On</div>
            <div className="text-base font-extrabold text-blue-400">99.4% Coverage</div>
          </div>
        </div>

      </div>

      {/* AI Security Tactical Briefing */}
      <div className="lg:col-span-6 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-red-400" />
              AI Threat Assessment & Action Directives
            </h3>
          </div>

          <div className="prose prose-invert prose-sm min-h-[380px] bg-slate-950/80 p-5 rounded-xl border border-slate-800 text-slate-200 leading-relaxed">
            {aiReport ? renderFormattedText(aiReport) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-24">
                <ShieldCheck className="w-12 h-12 mb-3 text-slate-700 animate-bounce" />
                <p className="text-sm font-medium">Click "Run AI Triage Brief" to prioritize incidents and recommend guard dispatches.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Security Mesh Encrypted</span>
          <span className="text-red-400 font-semibold">Priority Guard Dispatch Ready</span>
        </div>
      </div>

    </div>
  );
};

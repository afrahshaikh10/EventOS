import React, { useState } from 'react';
import { 
  Zap, 
  Play, 
  ArrowRight, 
  Users, 
  Cpu, 
  ShieldCheck, 
  Sparkles, 
  X, 
  Activity, 
  CheckCircle2,
  Globe
} from 'lucide-react';

interface Props {
  onGetStarted: () => void;
}

export const LandingHero: React.FC<Props> = ({ onGetStarted }) => {
  const [showDemoModal, setShowDemoModal] = useState<boolean>(false);

  return (
    <div className="w-full mb-8 border-b border-slate-800/80 pb-8">
      
      {/* Hero Content */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        
        {/* FIFA / Olympics Enterprise Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs font-semibold text-blue-400">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
          <span>THE AI OPERATING SYSTEM FOR MEGA EVENTS</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
          Enterprise Event Intelligence for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
            Mega Events & Stadiums
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          EventOS AI combines Generative AI, Predictive Analytics, and Operational Intelligence to help organizers manage large-scale events while providing every visitor with a personalized experience.
        </p>

        {/* Professional CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={onGetStarted}
            className="px-6 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold rounded-xl shadow-xl shadow-blue-500/25 flex items-center space-x-2 transition-all transform hover:scale-105"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowDemoModal(true)}
            className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold rounded-xl flex items-center space-x-2 transition-all"
          >
            <Play className="w-4 h-4 text-blue-400 fill-blue-400" />
            <span>Watch Live Demo</span>
          </button>
        </div>

      </div>

      {/* Enterprise Statistics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-8 pt-6 border-t border-slate-800/80">
        
        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
          <div className="text-xl md:text-2xl font-black text-white">80,000+</div>
          <div className="text-xs text-slate-400 font-medium mt-0.5">Visitors Supported</div>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
          <div className="text-xl md:text-2xl font-black text-blue-400">Real-Time</div>
          <div className="text-xs text-slate-400 font-medium mt-0.5">AI Decision Engine</div>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
          <div className="text-xl md:text-2xl font-black text-purple-400">6 Agents</div>
          <div className="text-xs text-slate-400 font-medium mt-0.5">Multi-Agent AI</div>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
          <div className="text-xl md:text-2xl font-black text-emerald-400">99.9%</div>
          <div className="text-xs text-slate-400 font-medium mt-0.5">Live Event Uptime</div>
        </div>

      </div>

      {/* Interactive Video Demo Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-3xl w-full glass-panel p-6 border border-slate-800 space-y-4 relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <h3 className="text-base font-bold text-white">EventOS AI Live Operations Preview</h3>
              </div>
              <button onClick={() => setShowDemoModal(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Live Video Screen */}
            <div className="relative w-full h-80 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col justify-between p-6">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  FIFA WORLD CUP FINAL - STADIUM FEED
                </span>
                <span>Camera #104 (Concourse Level 1)</span>
              </div>

              <div className="space-y-2 text-center">
                <div className="inline-flex p-4 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 animate-pulse">
                  <Activity className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">Multi-Agent AI Active</h4>
                <p className="text-xs text-slate-400">Monitoring 73,820 attendees across 32 turnstile gates & concession outlets.</p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-900">
                <span>AI Confidence: 99.4%</span>
                <span>Latency: 14ms (Edge AI Node)</span>
              </div>
            </div>

            <button
              onClick={() => { setShowDemoModal(false); onGetStarted(); }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2"
            >
              <span>Explore All 4 Role Dashboards</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

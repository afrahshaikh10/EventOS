import React, { useState, useEffect } from 'react';
import { UserSession } from '../types';
import { 
  Sparkles, 
  Compass, 
  Utensils, 
  AlertTriangle, 
  HeartHandshake, 
  Bot, 
  Ticket, 
  MapPin, 
  Clock, 
  Sun, 
  Bell, 
  CheckCircle2, 
  Calendar, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface Props {
  session: UserSession;
  onSelectModule: (mod: string) => void;
}

export const VisitorPersonalDashboard: React.FC<Props> = ({ session, onSelectModule }) => {
  // Live Countdown Timer simulation to kickoff (45 mins)
  const [timeLeft, setTimeLeft] = useState<{ mins: number; secs: number }>({ mins: 42, secs: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { mins: prev.mins - 1, secs: 59 };
        return { mins: 0, secs: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Personalized Welcome & Match Ticket Card */}
      <div className="glass-panel p-6 border-l-4 border-l-violet-500 bg-gradient-to-r from-violet-950/40 via-[#161922] to-[#161922] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-1.5">
            <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-violet-500/20 text-violet-300 rounded-full border border-violet-500/30">
              OFFICIAL ATTENDEE PASS
            </span>
            <span className="text-xs text-slate-400 font-medium">FIFA World Cup Final 2026</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Good Evening, {session.name.split(' ')[0]}! 👋
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
            Your personal AI journey planner is active. Follow your recommended timeline below for zero-queue entry.
          </p>
        </div>

        {/* Live Match Countdown & Seat Info Box */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="p-3 bg-[#0B0D12] rounded-xl border border-white/[0.08] text-center min-w-[130px]">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Kickoff Countdown</div>
            <div className="text-lg font-black text-violet-400 font-mono mt-0.5">
              00:{timeLeft.mins < 10 ? `0${timeLeft.mins}` : timeLeft.mins}:{timeLeft.secs < 10 ? `0${timeLeft.secs}` : timeLeft.secs}
            </div>
          </div>

          <div className="p-3 bg-[#0B0D12] rounded-xl border border-white/[0.08] text-center min-w-[130px]">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Assigned Gate</div>
            <div className="text-lg font-black text-emerald-400 mt-0.5">Gate B (West)</div>
          </div>

          <div className="p-3 bg-[#0B0D12] rounded-xl border border-white/[0.08] text-center min-w-[130px]">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Seat</div>
            <div className="text-lg font-black text-indigo-400 mt-0.5">Block 12 • Row F</div>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Cards */}
      <div>
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span>Quick Event Copilot Tools</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          
          <button
            onClick={() => onSelectModule('planner')}
            className="glass-panel p-4 text-left glass-panel-hover flex flex-col justify-between h-32 group border-white/[0.08]"
          >
            <Sparkles className="w-6 h-6 text-violet-400 group-hover:scale-110 transition-transform" />
            <div>
              <div className="font-bold text-xs text-white">AI Planner</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Custom Itinerary</div>
            </div>
          </button>

          <button
            onClick={() => onSelectModule('navigation')}
            className="glass-panel p-4 text-left glass-panel-hover flex flex-col justify-between h-32 group border-white/[0.08]"
          >
            <Compass className="w-6 h-6 text-indigo-400 group-hover:scale-110 transition-transform" />
            <div>
              <div className="font-bold text-xs text-white">Smart Map</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Walking Directions</div>
            </div>
          </button>

          <button
            onClick={() => onSelectModule('food-merch')}
            className="glass-panel p-4 text-left glass-panel-hover flex flex-col justify-between h-32 group border-white/[0.08]"
          >
            <Utensils className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
            <div>
              <div className="font-bold text-xs text-white">Food & Merch</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Dietary Stall Finder</div>
            </div>
          </button>

          <button
            onClick={() => onSelectModule('emergency')}
            className="glass-panel p-4 text-left glass-panel-hover flex flex-col justify-between h-32 group border-rose-500/20"
          >
            <AlertTriangle className="w-6 h-6 text-rose-400 group-hover:scale-110 transition-transform" />
            <div>
              <div className="font-bold text-xs text-white">Emergency AI</div>
              <div className="text-[10px] text-slate-400 mt-0.5">1-Touch Safe Assist</div>
            </div>
          </button>

          <button
            onClick={() => onSelectModule('accessibility')}
            className="glass-panel p-4 text-left glass-panel-hover flex flex-col justify-between h-32 group border-white/[0.08]"
          >
            <HeartHandshake className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
            <div>
              <div className="font-bold text-xs text-white">Accessibility</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Ramps & Elevators</div>
            </div>
          </button>

          <button
            onClick={() => onSelectModule('ai-chat')}
            className="glass-panel p-4 text-left glass-panel-hover flex flex-col justify-between h-32 group border-violet-500/40"
          >
            <Bot className="w-6 h-6 text-violet-400 group-hover:scale-110 transition-transform animate-pulse" />
            <div>
              <div className="font-bold text-xs text-white">AI Copilot</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Ask Anything</div>
            </div>
          </button>

        </div>
      </div>

      {/* Personalized Journey Timeline & Recommended Route */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Journey Timeline */}
        <div className="lg:col-span-7 glass-panel p-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4 text-violet-400" />
              Your Recommended Event Timeline
            </h3>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Optimal Schedule
            </span>
          </div>

          <div className="space-y-3">
            
            <div className="flex items-start space-x-3 p-3 bg-[#0B0D12] rounded-xl border border-white/[0.08]">
              <div className="p-2 bg-violet-500/20 text-violet-300 rounded-lg shrink-0 mt-0.5 font-mono text-xs font-bold">
                17:30
              </div>
              <div>
                <div className="text-xs font-bold text-white">Metro Station Arrival</div>
                <p className="text-xs text-slate-300 mt-0.5">Arrive at Metro Gate 2 to bypass main line congestion. Walk 2 mins to Gate B.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-[#0B0D12] rounded-xl border border-white/[0.08]">
              <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg shrink-0 mt-0.5 font-mono text-xs font-bold">
                17:40
              </div>
              <div>
                <div className="text-xs font-bold text-white">Gate B Turnstile Security Scan</div>
                <p className="text-xs text-slate-300 mt-0.5">Scan QR Ticket Pass at Lane 3 (3-minute wait time).</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-[#0B0D12] rounded-xl border border-white/[0.08]">
              <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg shrink-0 mt-0.5 font-mono text-xs font-bold">
                18:00
              </div>
              <div>
                <div className="text-xs font-bold text-white">Food Court Refreshments (Sec 104)</div>
                <p className="text-xs text-slate-300 mt-0.5">Enjoy Green Bowl Express or Burger stalls with low queue times (&lt;5 mins).</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-[#0B0D12] rounded-xl border border-white/[0.08]">
              <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-lg shrink-0 mt-0.5 font-mono text-xs font-bold">
                18:45
              </div>
              <div>
                <div className="text-xs font-bold text-white">Seating Access (Block 12)</div>
                <p className="text-xs text-slate-300 mt-0.5">Take Elevator 2 to Concourse Level 2 and take your seat before team entry.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Personalized Notifications & Weather Details */}
        <div className="lg:col-span-5 glass-panel p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Bell className="w-4 h-4 text-violet-400" />
                Live Personal Alerts
              </h3>
              <span className="text-xs text-violet-400 font-semibold">2 New Updates</span>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs">
                <div className="font-bold text-amber-400 mb-0.5">⚡ Queue Divert Alert</div>
                <div className="text-slate-300">Gate A bottleneck detected. Your assigned Gate B is currently moving 3x faster!</div>
              </div>

              <div className="p-3 bg-violet-500/10 border border-violet-500/20 rounded-xl text-xs">
                <div className="font-bold text-violet-300 mb-0.5">🥤 Free Hydration Reminder</div>
                <div className="text-slate-300">Free eco water refill station active right beside your seating Block 12.</div>
              </div>
            </div>

            {/* Weather & Comfort Panel */}
            <div className="mt-6 p-4 bg-[#0B0D12] rounded-xl border border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Sun className="w-6 h-6 text-amber-400" />
                <div>
                  <div className="text-sm font-bold text-white">24°C • Clear Sky</div>
                  <div className="text-[10px] text-slate-400">Wind: 12 km/h • Moderate Breeze</div>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                Ideal Conditions
              </span>
            </div>
          </div>

          <button
            onClick={() => onSelectModule('planner')}
            className="w-full mt-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-lg shadow-violet-600/20"
          >
            <span>Customize Personal Itinerary</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};

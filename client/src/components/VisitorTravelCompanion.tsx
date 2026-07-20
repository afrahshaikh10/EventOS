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
  ShieldCheck,
  ChevronRight,
  Flame,
  Zap,
  Navigation
} from 'lucide-react';

interface Props {
  session: UserSession;
  onSelectModule: (mod: string) => void;
}

export const VisitorTravelCompanion: React.FC<Props> = ({ session, onSelectModule }) => {
  // Live Countdown Timer to Kickoff
  const [timeLeft, setTimeLeft] = useState<{ mins: number; secs: number }>({ mins: 42, secs: 15 });
  const [activeMissionStep, setActiveMissionStep] = useState<number>(0);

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

  const missionSteps = [
    {
      id: 'planner',
      step: '01',
      title: 'Plan Arrival',
      subtitle: 'Metro Gate 2 Link @ 17:30',
      status: 'Current Step',
      desc: 'Bypass South Plaza main line congestion. Express transit shuttles operating every 3 minutes.',
      icon: Sparkles,
      color: 'from-violet-600 to-indigo-600'
    },
    {
      id: 'navigation',
      step: '02',
      title: 'Gate Security Entry',
      subtitle: 'Gate B West Turnstiles @ 17:40',
      status: 'Scheduled',
      desc: 'Scan QR ticket pass at Lane 3. Dedicated fast-track entry with under 3-minute wait time.',
      icon: Navigation,
      color: 'from-indigo-600 to-blue-600'
    },
    {
      id: 'food-merch',
      step: '03',
      title: 'Explore Food & Drinks',
      subtitle: 'Food Court West Sec 104 @ 18:00',
      status: 'Scheduled',
      desc: 'Green Bowl Express & Artisan Burgers outlets active with minimal queue times (<4 mins).',
      icon: Utensils,
      color: 'from-amber-600 to-orange-600'
    },
    {
      id: 'navigation',
      step: '04',
      title: 'Match Seating Access',
      subtitle: 'Block 12 • Row F @ 18:45',
      status: 'Scheduled',
      desc: 'Take Elevator 2 to Concourse Level 2 directly to your seat prior to team warmups.',
      icon: Ticket,
      color: 'from-emerald-600 to-teal-600'
    },
    {
      id: 'navigation',
      step: '05',
      title: 'Safe Departure Exit',
      subtitle: 'East Plaza Gate 7 @ Post-Match',
      status: 'Scheduled',
      desc: 'Stagger exit by 10 minutes to avoid Metro Station 1 bottleneck. Express buses depart from West Lot.',
      icon: ShieldCheck,
      color: 'from-purple-600 to-violet-600'
    }
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Immersive Travel Companion Hero Panel */}
      <div className="relative overflow-hidden glass-panel p-8 bg-gradient-to-br from-[#181B26] via-[#12151E] to-[#0B0D12] border border-white/[0.12] rounded-3xl shadow-2xl">
        
        {/* Background Ambient Lighting */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 text-[10px] font-extrabold uppercase bg-violet-500/20 text-violet-300 rounded-full border border-violet-500/30 tracking-wider">
                PERSONAL AI COMPANION ACTIVE
              </span>
              <span className="text-xs text-slate-400 font-mono">FIFA World Cup Final 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
              Welcome, {session.name.split(' ')[0]}! 👋
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              Your personalized journey mission is live. Follow your step-by-step route below for zero-queue entry, food recommendations, and seating navigation.
            </p>
          </div>

          {/* Live Hero Telemetry Widgets */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            
            <div className="p-4 bg-[#0B0D12]/90 rounded-2xl border border-white/[0.12] text-center min-w-[140px] shadow-xl">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Kickoff In</div>
              <div className="text-xl font-black text-violet-400 font-mono mt-1">
                00:{timeLeft.mins < 10 ? `0${timeLeft.mins}` : timeLeft.mins}:{timeLeft.secs < 10 ? `0${timeLeft.secs}` : timeLeft.secs}
              </div>
            </div>

            <div className="p-4 bg-[#0B0D12]/90 rounded-2xl border border-white/[0.12] text-center min-w-[140px] shadow-xl">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assigned Gate</div>
              <div className="text-xl font-black text-emerald-400 mt-1">Gate B West</div>
            </div>

            <div className="p-4 bg-[#0B0D12]/90 rounded-2xl border border-white/[0.12] text-center min-w-[140px] shadow-xl">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assigned Seat</div>
              <div className="text-xl font-black text-indigo-400 mt-1">Block 12 • F42</div>
            </div>

          </div>
        </div>

      </div>

      {/* TODAY'S MISSION JOURNEY STEPPER */}
      <div className="glass-panel p-6 sm:p-8 bg-[#12151E]/90 border border-white/[0.08] rounded-3xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
          <div>
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-violet-400" />
              Today's Event Mission Sequence
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Click any mission phase to launch specialized AI assistance.</p>
          </div>

          <span className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Optimal Route Active</span>
          </span>
        </div>

        {/* Stepper Timeline Bar */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {missionSteps.map((item, index) => {
            const Icon = item.icon;
            const isSelected = activeMissionStep === index;

            return (
              <button
                key={item.id + index}
                onClick={() => {
                  setActiveMissionStep(index);
                  onSelectModule(item.id);
                }}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-44 group ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#1E2330] to-[#161922] border-violet-500/50 shadow-xl shadow-violet-600/10 scale-[1.02]'
                    : 'bg-[#0B0D12]/70 border-white/[0.08] hover:bg-[#161922] hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
                      STEP {item.step}
                    </span>
                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-violet-400 transition-colors" />
                  </div>
                  
                  <div className="text-sm font-bold text-white group-hover:text-violet-300 transition-colors">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 font-mono">{item.subtitle}</div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[11px]">
                  <span className="text-slate-400 font-medium">Launch AI</span>
                  <ChevronRight className="w-4 h-4 text-violet-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Mission Details Card */}
        <div className="mt-6 p-5 bg-[#0B0D12] rounded-2xl border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-violet-400 font-bold">
              CURRENT PHASE: {missionSteps[activeMissionStep].title.toUpperCase()}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {missionSteps[activeMissionStep].desc}
            </p>
          </div>

          <button
            onClick={() => onSelectModule(missionSteps[activeMissionStep].id)}
            className="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shrink-0 shadow-lg shadow-violet-600/20"
          >
            <span>Open {missionSteps[activeMissionStep].title} Assistance</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* QUICK ASSISTANT SHORTCUT PANELS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-panel p-6 bg-[#12151E]/90 border border-white/[0.08] flex flex-col justify-between h-56">
          <div>
            <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center mb-3 border border-violet-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">AI Itinerary Planner</h3>
            <p className="text-xs text-slate-400 mt-1">Generate a custom schedule for your family, elderly parents, or group.</p>
          </div>

          <button
            onClick={() => onSelectModule('planner')}
            className="w-full py-2.5 bg-[#161922] hover:bg-[#1E2330] border border-white/[0.08] text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2"
          >
            <span>Build Smart Schedule</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="glass-panel p-6 bg-[#12151E]/90 border border-white/[0.08] flex flex-col justify-between h-56">
          <div>
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-3 border border-indigo-500/30">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Stadium 2D Map & Routes</h3>
            <p className="text-xs text-slate-400 mt-1">Find the fastest walking paths, elevators, accessible ramps, and restrooms.</p>
          </div>

          <button
            onClick={() => onSelectModule('navigation')}
            className="w-full py-2.5 bg-[#161922] hover:bg-[#1E2330] border border-white/[0.08] text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2"
          >
            <span>Explore Stadium Map</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="glass-panel p-6 bg-[#12151E]/90 border border-white/[0.08] flex flex-col justify-between h-56">
          <div>
            <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center mb-3 border border-amber-500/30">
              <Utensils className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Dietary Food & Merch</h3>
            <p className="text-xs text-slate-400 mt-1">Locate Halal, Vegan, or child-friendly concessions with low wait times.</p>
          </div>

          <button
            onClick={() => onSelectModule('food-merch')}
            className="w-full py-2.5 bg-[#161922] hover:bg-[#1E2330] border border-white/[0.08] text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2"
          >
            <span>Find Food Stalls</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};

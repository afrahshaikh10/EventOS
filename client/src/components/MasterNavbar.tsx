import React, { useState, useEffect } from 'react';
import { UserRole, UserSession } from '../types';
import { 
  Zap, 
  Users, 
  ShieldAlert, 
  Store, 
  UserCheck, 
  Sun, 
  Moon, 
  Radio, 
  Sparkles,
  LogOut,
  ShieldCheck,
  Ticket,
  Clock
} from 'lucide-react';

interface Props {
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  activeModule: string;
  setActiveModule: (mod: string) => void;
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
  session: UserSession | null;
  onLogout: () => void;
}

export const MasterNavbar: React.FC<Props> = ({
  activeRole,
  setActiveRole,
  activeModule,
  setActiveModule,
  theme,
  setTheme,
  session,
  onLogout,
}) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const update = () => {
      setTimeStr(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <header className="sticky top-0 z-50 glass-panel !rounded-none border-x-0 border-t-0 border-b border-slate-800/80 px-4 lg:px-8 py-3.5 mb-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Live Signal */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveModule('planner')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-black tracking-tight text-white flex items-center gap-1">
                Event<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">OS</span> AI
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                LIVE EVENT
              </span>
              {timeStr && (
                <span className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-slate-300 bg-[#161922] px-2.5 py-0.5 rounded-full border border-white/[0.08]">
                  <Clock className="w-3 h-3 text-violet-400" />
                  {timeStr}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 font-medium">Enterprise Event Intelligence Engine</p>
          </div>
        </div>

        {/* Authenticated Role Lock Badge */}
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs font-bold">
          {activeRole === 'visitor' && (
            <span className="flex items-center space-x-1.5 text-blue-400">
              <UserCheck className="w-4 h-4" />
              <span>Visitor Mode</span>
            </span>
          )}
          {activeRole === 'organizer' && (
            <span className="flex items-center space-x-1.5 text-purple-400">
              <Users className="w-4 h-4" />
              <span>Organizer Command</span>
            </span>
          )}
          {activeRole === 'security' && (
            <span className="flex items-center space-x-1.5 text-red-400">
              <ShieldAlert className="w-4 h-4" />
              <span>Security Force</span>
            </span>
          )}
          {activeRole === 'vendor' && (
            <span className="flex items-center space-x-1.5 text-amber-400">
              <Store className="w-4 h-4" />
              <span>Vendor Portal</span>
            </span>
          )}
        </div>

        {/* User Session Profile & Controls */}
        <div className="flex items-center space-x-3">
          {session && (
            <div className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-xl flex items-center space-x-2 text-xs">
              <div className="w-7 h-7 rounded-lg bg-blue-600/30 text-blue-400 font-extrabold flex items-center justify-center border border-blue-500/40">
                {session.name.charAt(0)}
              </div>
              <div className="hidden lg:block text-left">
                <div className="font-bold text-white leading-tight truncate max-w-[120px]">{session.name}</div>
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <span className="uppercase font-semibold text-blue-400">{session.role}</span>
                  <span>• {session.email}</span>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => setActiveModule('ai-chat')}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 text-blue-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 rounded-xl text-xs font-semibold transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>AI Copilot</span>
          </button>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded-xl transition-all"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
          </button>

          {session && (
            <button
              onClick={onLogout}
              className="p-2 bg-red-600/10 border border-red-500/30 text-red-400 hover:bg-red-600 hover:text-white rounded-xl transition-all"
              title="Switch Role / Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </header>
  );
};

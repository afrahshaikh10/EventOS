import React from 'react';
import { Sparkles } from 'lucide-react';

export interface CommandDockItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

interface Props {
  items: CommandDockItem[];
  activeModule: string;
  onSelectModule: (id: string) => void;
}

export const AppCommandDock: React.FC<Props> = ({ items, activeModule, onSelectModule }) => {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 max-w-full px-4">
      <div className="flex items-center space-x-1 p-2 bg-[#12151E]/90 backdrop-blur-2xl border border-white/[0.12] rounded-2xl shadow-2xl shadow-black/80">
        
        {/* Dock Brand Icon */}
        <div className="hidden sm:flex items-center px-3 py-1.5 border-r border-white/[0.08] text-violet-400 font-black text-xs gap-1.5">
          <Sparkles className="w-4 h-4 animate-pulse text-violet-400" />
          <span className="tracking-tight text-white font-mono text-[11px]">EventOS</span>
        </div>

        {/* Dock Command Buttons */}
        <div className="flex items-center space-x-1">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelectModule(item.id)}
                className={`relative group flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-700 text-white shadow-lg shadow-violet-600/30 scale-[1.05]'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.06] hover:scale-105'
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                <span className="hidden md:inline whitespace-nowrap">{item.label}</span>

                {/* Active Violet Indicator Dot */}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white animate-ping" />
                )}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};

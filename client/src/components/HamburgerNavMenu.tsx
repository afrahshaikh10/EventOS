import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Sparkles } from 'lucide-react';

interface TabItem {
  id: string;
  label: string;
  icon: React.ElementType;
  desc?: string;
}

interface Props {
  tabs: TabItem[];
  activeModule: string;
  onSelectModule: (id: string) => void;
}

export const HamburgerNavMenu: React.FC<Props> = ({ tabs, activeModule, onSelectModule }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeTab = tabs.find((t) => t.id === activeModule) || tabs[0];
  const ActiveIcon = activeTab.icon;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative mb-6 z-30" ref={menuRef}>
      
      {/* Main Hamburger Menu Trigger Button */}
      <div className="flex items-center justify-between p-2.5 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-3 px-3 py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-xl text-blue-400 font-extrabold text-xs transition-all w-full sm:w-auto justify-between sm:justify-start"
        >
          <div className="flex items-center space-x-2">
            <Menu className="w-4 h-4 text-blue-400" />
            <span className="text-white font-bold uppercase tracking-wider text-[11px]">Visitor Menu</span>
          </div>
          
          <div className="flex items-center space-x-2 pl-2 border-l border-blue-500/30">
            <ActiveIcon className="w-4 h-4 text-blue-400" />
            <span className="text-white font-bold">{activeTab.label}</span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </button>

        {/* Quick Horizontal Chips for Top 3 Shortcuts */}
        <div className="hidden md:flex items-center space-x-2">
          {tabs.slice(0, 4).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { onSelectModule(tab.id); setIsOpen(false); }}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanded Hamburger Dropdown Menu Drawer */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-slate-950/95 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2 text-xs font-extrabold text-slate-300 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Select Visitor Module</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeModule === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    onSelectModule(tab.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-start space-x-3 p-3 rounded-xl border text-left transition-all ${
                    isActive
                      ? 'bg-blue-600/20 border-blue-500/40 text-white shadow-lg shadow-blue-500/10'
                      : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isActive ? 'bg-blue-600 text-white' : 'bg-slate-800 text-blue-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">{tab.label}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {tab.id === 'visitor-dash' && 'Match countdown & seat pass'}
                      {tab.id === 'planner' && 'Generate custom itinerary'}
                      {tab.id === 'navigation' && 'Stadium 2D map & routes'}
                      {tab.id === 'ai-chat' && 'Contextual AI Assistant'}
                      {tab.id === 'food-merch' && 'Dietary food stalls & merch'}
                      {tab.id === 'accessibility' && 'Ramps & audio reader'}
                      {tab.id === 'emergency' && '1-Touch medical/fire dispatch'}
                      {tab.id === 'notifications' && 'Live event announcements'}
                      {tab.id === 'multilingual' && '8-Language translation & PDF'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};

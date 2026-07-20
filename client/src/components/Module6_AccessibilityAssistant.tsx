import React, { useState } from 'react';
import { HeartHandshake, Eye, Ear, ChevronRight, CheckCircle2, Volume2, Sparkles } from 'lucide-react';

export const Module6_AccessibilityAssistant: React.FC = () => {
  const [mode, setMode] = useState<'wheelchair' | 'elderly' | 'hearing' | 'vision'>('wheelchair');
  const [audioSpeechActive, setAudioSpeechActive] = useState<boolean>(false);

  const guideData = {
    wheelchair: {
      title: '♿ Wheelchair & Mobility Access Guide',
      entrance: 'Gate 3 (South West) - Zero-threshold wide ramp',
      elevators: 'Elevators 1 & 4 (Concourse Level 1 to VIP & Upper Block 12)',
      restrooms: 'Accessible Restroom Block B & C (Extra wide doors & grab bars)',
      seating: 'Section 104 & Section 112 Wheelchair Deck (Row A)',
      assistance: 'Accessibility Information Desk at South Entrance'
    },
    elderly: {
      title: '👵 Elderly Visitor Comfort & Ease Guide',
      entrance: 'Gate 1-B Fast Track Senior Lane',
      elevators: 'Escalator 2 & Concourse Level 1 Shuttle Carts',
      restrooms: 'Concourse 1 Family Restroom (Zero Wait Time)',
      seating: 'Shaded Mid-Tier Seating (Section 108, Row D)',
      assistance: 'Complimentary Golf Cart Transit from Metro Hub'
    },
    hearing: {
      title: '👂 Hearing Impairment Support',
      entrance: 'All Gates equipped with Visual LED Directive Screens',
      elevators: 'Interactive Touch Display Elevators',
      restrooms: 'Strobe Flash Emergency Alerts in all Restrooms',
      seating: 'Assistive Listening Loop Area (Section 102 & 103)',
      assistance: 'Sign Language Certified Support Staff at Desk 2'
    },
    vision: {
      title: '👁️ Vision Impairment & Tactile Guide',
      entrance: 'Gate 3 Tactile Ground Path & Audio Beacon Anchor',
      elevators: 'Braille & Voice Announcing Elevators',
      restrooms: 'High Contrast Tactile Signage Restroom West',
      seating: 'Dedicated Audio Descriptive Commentary Seats (Sec 101)',
      assistance: 'Sighted Guide Companions Available on Demand'
    }
  };

  const current = guideData[mode];

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      const text = `${current.title}. Best entrance: ${current.entrance}. Best elevator: ${current.elevators}. Best seating: ${current.seating}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      setAudioSpeechActive(true);
      utterance.onend = () => setAudioSpeechActive(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Mode Selectors */}
      <div className="lg:col-span-5 glass-panel p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI Accessibility Assistant</h2>
            <p className="text-xs text-slate-400">Custom tailored guidance for all accessibility needs</p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => setMode('wheelchair')}
            className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
              mode === 'wheelchair' ? 'bg-indigo-600/30 border-indigo-500 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className="text-xl">♿</span>
              <div>
                <div className="text-sm">Wheelchair & Scooter Mobility</div>
                <div className="text-[10px] text-slate-400">Ramps, wide doors, barrier-free routes</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMode('elderly')}
            className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
              mode === 'elderly' ? 'bg-indigo-600/30 border-indigo-500 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className="text-xl">👵</span>
              <div>
                <div className="text-sm">Elderly & Low-Stamina Visitors</div>
                <div className="text-[10px] text-slate-400">Minimal walking, golf cart shuttles, benches</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMode('hearing')}
            className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
              mode === 'hearing' ? 'bg-indigo-600/30 border-indigo-500 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Ear className="w-5 h-5 text-indigo-400" />
              <div>
                <div className="text-sm">Hearing Impairment & Loop Seats</div>
                <div className="text-[10px] text-slate-400">Visual LED alerts, sign language staff</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMode('vision')}
            className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
              mode === 'vision' ? 'bg-indigo-600/30 border-indigo-500 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Eye className="w-5 h-5 text-indigo-400" />
              <div>
                <div className="text-sm">Vision Impairment & Audio Assist</div>
                <div className="text-[10px] text-slate-400">Tactile paving, voice commentary, Braille</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Audio Speech Trigger */}
        <button
          onClick={handleSpeak}
          className={`w-full mt-6 py-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
            audioSpeechActive
              ? 'bg-emerald-600 text-white border-emerald-500 animate-pulse'
              : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>{audioSpeechActive ? 'Reading Guide Aloud...' : '🔊 Read Accessibility Guide Aloud'}</span>
        </button>

      </div>

      {/* AI Recommendations Panel */}
      <div className="lg:col-span-7 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-6">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              {current.title}
            </h3>
            <span className="px-2.5 py-1 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
              100% Barrier-Free
            </span>
          </div>

          <div className="space-y-4">
            
            <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">🚪 Optimal Entrance Gate</div>
              <div className="text-sm font-semibold text-white">{current.entrance}</div>
            </div>

            <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">🛗 Elevator & Concourse Transit</div>
              <div className="text-sm font-semibold text-white">{current.elevators}</div>
            </div>

            <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">🚻 Accessible Restroom Locations</div>
              <div className="text-sm font-semibold text-white">{current.restrooms}</div>
            </div>

            <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">🪑 Premium Accessible Seating Zone</div>
              <div className="text-sm font-semibold text-white">{current.seating}</div>
            </div>

            <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">ℹ️ On-site Assistance Hub</div>
              <div className="text-sm font-semibold text-white">{current.assistance}</div>
            </div>

          </div>
        </div>

        <div className="mt-6 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Supported by EventOS Inclusion AI</span>
          <span className="text-emerald-400 font-semibold">Priority Fast-Track Enabled</span>
        </div>
      </div>

    </div>
  );
};

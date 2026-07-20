import React, { useState } from 'react';
import { Cpu, TrendingUp, HelpCircle, ArrowRight, Zap, Users, Car, Utensils } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const Module10_PredictiveAnalytics: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<'crowd' | 'food' | 'parking' | 'exit'>('crowd');

  const predictiveData = {
    crowd: {
      title: '🔮 Crowd Congestion Forecast (T+2 Hours)',
      prediction: 'High Bottleneck Risk at Gate A at 18:30 (Peak 98% capacity)',
      why: 'Historical transit arrival matrices show 45% of metro commuters arrive between 18:15 and 18:45. Combined with turnstile processing rate (120 pass/min), queue overflow will build by +14 mins unless diverted.',
      chart: [
        { time: '17:00', density: 64 },
        { time: '17:30', density: 82 },
        { time: '18:00', density: 91 },
        { time: '18:30', density: 98 },
        { time: '19:00', density: 75 },
      ]
    },
    food: {
      title: '🍟 Food & Beverage Demand Spike',
      prediction: '+140% Beverage & Cold Item Sales Surge during Halftime (19:45)',
      why: 'Ambient stadium temperature is 24°C with high humidity. Stadium audience retention curves predict 82% of attendees will seek concessions within the 15-minute halftime window.',
      chart: [
        { time: '18:00', demand: 300 },
        { time: '19:00', demand: 450 },
        { time: '19:45', demand: 1850 },
        { time: '20:15', demand: 600 },
        { time: '21:00', demand: 250 },
      ]
    },
    parking: {
      title: '🚗 Parking Demand & Exit Flow',
      prediction: 'Lot A Reaches 100% Saturation by 18:10',
      why: 'Highway E4 traffic telemetry indicates 450 vehicles currently in transit toward North Parking Lot A. Lot B has 320 open bays and should be set as default GPS destination.',
      chart: [
        { time: '16:00', occupancy: 40 },
        { time: '17:00', occupancy: 75 },
        { time: '18:00', occupancy: 96 },
        { time: '19:00', occupancy: 99 },
      ]
    },
    exit: {
      title: '🚪 Post-Event Exit Bottleneck Forecast',
      prediction: 'Severe Metro Station Platform Bottleneck between 21:45 - 22:30',
      why: 'Simultaneous stadium evacuation of 73,000 visitors will exceed Metro station platform capacity (8,000/hr) by 3.2x unless staggered egress announcements are triggered.',
      chart: [
        { time: '21:00', flow: 1000 },
        { time: '21:30', flow: 8500 },
        { time: '22:00', flow: 14200 },
        { time: '22:30', flow: 6000 },
      ]
    }
  };

  const current = predictiveData[selectedTopic];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Category Selectors */}
      <div className="lg:col-span-4 glass-panel p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI Predictive Analytics</h2>
            <p className="text-xs text-slate-400">Machine learning forecasting & reason explanations</p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => setSelectedTopic('crowd')}
            className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
              selectedTopic === 'crowd' ? 'bg-purple-600/30 border-purple-500 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Users className="w-4 h-4 text-purple-400" />
              <span>Crowd Congestion Spikes</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setSelectedTopic('food')}
            className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
              selectedTopic === 'food' ? 'bg-purple-600/30 border-purple-500 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Utensils className="w-4 h-4 text-purple-400" />
              <span>Food & Beverage Demand</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setSelectedTopic('parking')}
            className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
              selectedTopic === 'parking' ? 'bg-purple-600/30 border-purple-500 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Car className="w-4 h-4 text-purple-400" />
              <span>Parking Lot Saturation</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setSelectedTopic('exit')}
            className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
              selectedTopic === 'exit' ? 'bg-purple-600/30 border-purple-500 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Zap className="w-4 h-4 text-purple-400" />
              <span>Post-Event Exit Egress</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Prediction Visualization & "WHY" Reason Card */}
      <div className="lg:col-span-8 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              {current.title}
            </h3>
            <span className="px-2.5 py-1 text-[10px] font-extrabold bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
              Confidence Score: 94.8%
            </span>
          </div>

          <div className="p-4 bg-purple-900/20 border border-purple-500/30 rounded-xl mb-6">
            <div className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-1">🎯 AI Key Prediction</div>
            <div className="text-sm font-extrabold text-white">{current.prediction}</div>
          </div>

          <div className="h-56 w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={current.chart}>
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Area type="monotone" dataKey={Object.keys(current.chart[0])[1]} stroke="#a855f7" strokeWidth={3} fill="#a855f7" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>WHY did AI make this prediction?</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{current.why}</p>
          </div>
        </div>

        <div className="mt-6 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Model: EventOS Temporal Neural Net v4.2</span>
          <span className="text-purple-400 font-semibold">Auto-Trigger Safeguards Enabled</span>
        </div>
      </div>

    </div>
  );
};

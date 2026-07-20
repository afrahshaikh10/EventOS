import React, { useState, useEffect } from 'react';
import { NotificationItem } from '../types';
import { Bell, AlertCircle, CheckCircle, Info, Sparkles, ShieldAlert, Send } from 'lucide-react';

export const Module7_SmartNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      title: '🚨 Leave Now Recommendation',
      message: 'Leave your seat by 21:40 to reach Metro Station before peak 45-minute congestion bottleneck.',
      type: 'warning',
      timestamp: 'Just now'
    },
    {
      id: '2',
      title: '🎟️ Gate Divert Notice',
      message: 'Gate A turnstiles are currently at 88% capacity. Redirecting visitors to Gate B for 2-min fast entry.',
      type: 'alert',
      timestamp: '2 mins ago'
    },
    {
      id: '3',
      title: '🥗 Food Court Queue Update',
      message: 'Food Court West (Section 104) has <4 min wait time. Plant-based wraps restocked.',
      type: 'info',
      timestamp: '5 mins ago'
    },
    {
      id: '4',
      title: '⚡ Express Parking Open',
      message: 'Parking Lot B express lane activated. Direct shuttle departures every 3 minutes.',
      type: 'success',
      timestamp: '12 mins ago'
    }
  ]);

  const [customMsg, setCustomMsg] = useState<string>('');

  const handleSimulateAlert = () => {
    if (!customMsg.trim()) return;
    const newItem: NotificationItem = {
      id: Date.now().toString(),
      title: '📢 Custom AI Broadcast Alert',
      message: customMsg,
      type: 'info',
      timestamp: 'Just now'
    };
    setNotifications([newItem, ...notifications]);
    setCustomMsg('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Simulation Trigger */}
      <div className="lg:col-span-4 glass-panel p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
            <Bell className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Smart Push Alerts</h2>
            <p className="text-xs text-slate-400">Contextual live notifications engine</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-medium text-slate-300">Simulate Custom Push Notification</label>
          <textarea
            rows={3}
            value={customMsg}
            onChange={(e) => setCustomMsg(e.target.value)}
            placeholder='e.g., "Food Court B queue is short", "Gate changed to West"'
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={handleSimulateAlert}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-lg shadow-blue-500/20"
          >
            <Send className="w-4 h-4" />
            <span>Broadcast Test Notification</span>
          </button>
        </div>

        <div className="mt-6 p-4 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-2">
          <div className="font-bold text-slate-200">How EventOS Smart Alerts Work:</div>
          <p>AI monitors visitor location + transit schedules to push hyper-relevant alerts to attendee phones automatically.</p>
        </div>
      </div>

      {/* Notification Stream Feed */}
      <div className="lg:col-span-8 glass-panel p-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            Active Real-Time Notification Stream ({notifications.length})
          </h3>
          <span className="px-2.5 py-1 text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            Push Service Online
          </span>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => {
            let badgeBg = 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            let icon = <Info className="w-5 h-5 text-blue-400 shrink-0" />;

            if (n.type === 'warning') {
              badgeBg = 'bg-amber-500/10 text-amber-400 border-amber-500/20';
              icon = <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />;
            } else if (n.type === 'alert') {
              badgeBg = 'bg-red-500/10 text-red-400 border-red-500/20';
              icon = <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />;
            } else if (n.type === 'success') {
              badgeBg = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
              icon = <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />;
            }

            return (
              <div key={n.id} className={`p-4 rounded-xl border transition-all flex items-start space-x-3.5 bg-slate-950/70 border-slate-800 hover:border-slate-700`}>
                {icon}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-white">{n.title}</h4>
                    <span className="text-[10px] text-slate-500">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{n.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

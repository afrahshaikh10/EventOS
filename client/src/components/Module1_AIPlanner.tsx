import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText, AgentBadge } from '../utils/formatText';
import { AgentOrchestrationVisualizer } from './AgentOrchestrationVisualizer';
import { Sparkles, Calendar, Clock, MapPin, Utensils, Shield, HeartHandshake, Loader2, ArrowRight } from 'lucide-react';

export const Module1_AIPlanner: React.FC = () => {
  const [groupSize, setGroupSize] = useState<number>(2);
  const [elderly, setElderly] = useState<boolean>(false);
  const [children, setChildren] = useState<boolean>(false);
  const [wheelchair, setWheelchair] = useState<boolean>(false);
  const [foodPref, setFoodPref] = useState<string>('Vegetarian');
  const [arrivalTime, setArrivalTime] = useState<string>('17:30');
  const [eventTime, setEventTime] = useState<string>('19:00');
  const [transport, setTransport] = useState<string>('Metro');

  const [streamingText, setStreamingText] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const handleGenerateItinerary = async (e: React.FormEvent) => {
    e.preventDefault();
    setStreamingText('');
    setIsGenerating(true);

    const payload = {
      groupSize,
      elderly,
      children,
      wheelchair,
      foodPref,
      arrivalTime,
      eventTime,
      transport
    };

    await streamAIResponse(
      '/api/plan-event',
      payload,
      (chunk) => {
        setStreamingText((prev) => prev + chunk);
      },
      () => setIsGenerating(false),
      (err) => {
        setStreamingText('### ❌ Connection Error\nUnable to stream response from EventOS AI backend.');
        setIsGenerating(false);
      }
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Form Input Section */}
      <div className="lg:col-span-5 glass-panel p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI Personal Event Planner</h2>
            <p className="text-xs text-slate-400">Tailors entry gates, break schedules & transit</p>
          </div>
        </div>

        <form onSubmit={handleGenerateItinerary} className="space-y-4">
          
          {/* Group Size & Transport */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Group Size</label>
              <input
                type="number"
                min={1}
                max={20}
                value={groupSize}
                onChange={(e) => setGroupSize(parseInt(e.target.value) || 1)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Transport</label>
              <select
                value={transport}
                onChange={(e) => setTransport(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="Metro">Metro Line</option>
                <option value="Parking Lot A">Car - Parking A</option>
                <option value="Rideshare">Rideshare / Taxi</option>
                <option value="Walking">Walking / Shuttle</option>
              </select>
            </div>
          </div>

          {/* Special Requirements Toggles */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">Special Requirements</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setElderly(!elderly)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all flex items-center justify-center gap-1 ${
                  elderly ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                👵 Elderly
              </button>
              <button
                type="button"
                onClick={() => setChildren(!children)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all flex items-center justify-center gap-1 ${
                  children ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                👶 Children
              </button>
              <button
                type="button"
                onClick={() => setWheelchair(!wheelchair)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all flex items-center justify-center gap-1 ${
                  wheelchair ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                ♿ Wheelchair
              </button>
            </div>
          </div>

          {/* Timings & Food */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Arrival Time</label>
              <input
                type="time"
                value={arrivalTime}
                onChange={(e) => setArrivalTime(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Event Start</label>
              <input
                type="time"
                value={eventTime}
                onChange={(e) => setEventTime(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Food Preference</label>
            <select
              value={foodPref}
              onChange={(e) => setFoodPref(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Halal">Halal Certified</option>
              <option value="Gluten-Free">Gluten-Free</option>
              <option value="All Foods">No Preference</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="w-full py-3.5 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-xl shadow-lg shadow-violet-600/25 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Synthesizing Live Itinerary...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Smart Itinerary</span>
              </>
            )}
          </button>

        </form>
      </div>

      {/* Real-time Streaming Output Section */}
      <div className="lg:col-span-7 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" />
              Live AI Itinerary Output
            </h3>
            {isGenerating && (
              <span className="text-xs text-blue-400 flex items-center gap-1.5 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                Streaming AI Reasoning...
              </span>
            )}
          </div>

          <div className="prose prose-invert prose-sm max-w-none min-h-[360px] bg-slate-950/60 rounded-xl p-5 border border-slate-800 font-sans leading-relaxed text-slate-200">
            {isGenerating && !streamingText ? (
              <AgentOrchestrationVisualizer isStreaming={!!streamingText} />
            ) : streamingText ? (
              <>
                <AgentBadge name="🧠 Visitor Agent" status="Personalized Itinerary Reasoning" />
                {renderFormattedText(streamingText)}
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-16">
                <Sparkles className="w-10 h-10 mb-3 text-slate-700 animate-bounce" />
                <p className="text-sm font-medium">Select your group preferences and click "Generate Smart Itinerary"</p>
                <p className="text-xs text-slate-600 mt-1">AI will stream custom entrance routes, break timing, & food spots.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <span>Powered by EventOS Visitor Agent</span>
          <span className="text-blue-400 font-semibold">Real-Time Telemetry Synced</span>
        </div>
      </div>

    </div>
  );
};

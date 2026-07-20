import React, { useState, useEffect } from 'react';
import { Loader2, CheckCircle2, Cpu, Sparkles } from 'lucide-react';

export interface OrchestrationStep {
  agent: string;
  label: string;
  icon: string;
}

const DEFAULT_STEPS: OrchestrationStep[] = [
  { agent: 'Visitor Intelligence Agent', label: 'Analyzing visitor preferences...', icon: '🧠' },
  { agent: 'Crowd Intelligence Agent', label: 'Checking live crowd & turnstile conditions...', icon: '🚦' },
  { agent: 'Navigation Agent', label: 'Calculating optimal walking route...', icon: '🗺️' },
  { agent: 'Weather Intelligence', label: 'Analyzing venue weather impact...', icon: '🌤️' },
  { agent: 'Experience Agent', label: 'Checking food stalls & facilities...', icon: '🍔' },
  { agent: 'EventOS AI Orchestrator', label: 'Combining multi-agent insights...', icon: '⚡' }
];

interface Props {
  customSteps?: OrchestrationStep[];
  isStreaming: boolean;
  onFinished?: () => void;
}

export const AgentOrchestrationVisualizer: React.FC<Props> = ({ customSteps, isStreaming, onFinished }) => {
  const steps = customSteps || DEFAULT_STEPS;
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  useEffect(() => {
    // Progress through steps every 500ms
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 450);

    return () => clearInterval(interval);
  }, [steps.length]);

  // If streaming text arrives, jump to final step
  useEffect(() => {
    if (isStreaming) {
      setCurrentStepIndex(steps.length - 1);
    }
  }, [isStreaming, steps.length]);

  const progressPercent = Math.round(((currentStepIndex + 1) / steps.length) * 100);

  return (
    <div className="p-6 bg-slate-950/90 border border-slate-800 rounded-2xl space-y-5 shadow-2xl relative overflow-hidden my-3">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Progress Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Cpu className="w-5 h-5 text-blue-400 animate-spin" />
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              EventOS Multi-Agent Intelligence Orchestration
            </h4>
          </div>
          <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            {progressPercent}% Complete
          </span>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Workflow Steps List */}
      <div className="space-y-2.5">
        {steps.map((step, idx) => {
          const isDone = idx < currentStepIndex || (idx === currentStepIndex && isStreaming);
          const isCurrent = idx === currentStepIndex && !isStreaming;
          const isPending = idx > currentStepIndex;

          return (
            <div
              key={idx}
              className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition-all duration-300 ${
                isDone
                  ? 'bg-slate-900/90 border-slate-800 text-slate-200'
                  : isCurrent
                  ? 'bg-blue-600/10 border-blue-500/40 text-white shadow-md shadow-blue-500/10 scale-[1.01]'
                  : 'bg-slate-950/40 border-slate-900 text-slate-600 opacity-60'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-sm">{step.icon}</span>
                <div>
                  <span className="font-bold text-white">{step.agent}</span>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">{step.label}</div>
                </div>
              </div>

              <div className="shrink-0 ml-3">
                {isDone && (
                  <span className="flex items-center space-x-1 text-emerald-400 font-semibold text-[11px] bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </span>
                )}
                {isCurrent && (
                  <span className="flex items-center space-x-1 text-blue-400 font-semibold text-[11px] bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20 animate-pulse">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Processing</span>
                  </span>
                )}
                {isPending && (
                  <span className="text-[11px] text-slate-600 font-mono">Queued</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-[11px] text-slate-500 font-mono flex items-center justify-between pt-1 border-t border-slate-900">
        <span>Multi-Agent SSE Stream Orchestrator</span>
        <span className="text-blue-400 flex items-center gap-1">
          <Sparkles className="w-3 h-3 animate-bounce" />
          Personalizing Answer...
        </span>
      </div>

    </div>
  );
};

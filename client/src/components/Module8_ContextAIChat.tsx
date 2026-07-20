import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText } from '../utils/formatText';
import { AgentOrchestrationVisualizer } from './AgentOrchestrationVisualizer';
import { Bot, User, Send, Sparkles, Mic, MicOff, RefreshCw, Layers } from 'lucide-react';

export const Module8_ContextAIChat: React.FC = () => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: `Hello! I am your **EventOS Context-Aware AI Copilot**.\n\nI am currently synced with real-time stadium telemetry (68,450 visitors), weather (24°C clear), gate queues, accessibility maps, and food stall wait times.\n\nHow can I help optimize your event experience today?`
    }
  ]);

  const [inputMsg, setInputMsg] = useState<string>('');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);

  const quickPrompts = [
    "I have two kids, one elderly parent, and only 45 minutes before kickoff.",
    "Which gate has zero queue right now?",
    "Where can I find halal food near Section 104?",
    "What is the best exit route after the match ends?"
  ];

  const handleSendMessage = async (customQuery?: string) => {
    const textToSend = customQuery || inputMsg;
    if (!textToSend.trim() || isStreaming) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user' as const, text: textToSend }];
    setMessages(newMessages);
    setInputMsg('');
    setIsStreaming(true);

    // Prepare placeholder AI message
    let accumulatedAI = '';
    setMessages((prev) => [...prev, { sender: 'ai', text: '' }]);

    await streamAIResponse(
      '/api/chat',
      { message: textToSend },
      (chunk) => {
        accumulatedAI += chunk;
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { sender: 'ai', text: accumulatedAI };
          return updated;
        });
      },
      () => setIsStreaming(false),
      () => setIsStreaming(false)
    );
  };

  const handleVoiceSim = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setInputMsg("I have two kids, one elderly parent, and only 45 minutes.");
        setIsListening(false);
      }, 1500);
    }
  };

  return (
    <div className="glass-panel p-6 max-w-5xl mx-auto flex flex-col h-[680px]">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              EventOS AI Multi-Context Reasoning Engine
              <span className="px-2 py-0.5 text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full font-semibold">
                FULL EVENT CONTEXT SYNCED
              </span>
            </h2>
            <p className="text-xs text-slate-400">Cross-references crowd, schedule, weather, food, & transit in real time</p>
          </div>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded-xl transition-all text-xs flex items-center gap-1.5"
          title="Reset Chat Memory"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Clear Memory</span>
        </button>
      </div>

      {/* Quick Prompts Chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        {quickPrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(p)}
            className="text-[11px] px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all text-left"
          >
            💡 "{p}"
          </button>
        ))}
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4 scrollbar-thin">
        {messages.map((m, index) => (
          <div key={index} className={`flex items-start space-x-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.sender === 'ai' && (
              <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-500/40 text-blue-400 flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`p-4 rounded-2xl max-w-2xl text-xs leading-relaxed font-sans ${
              m.sender === 'user'
                ? 'bg-blue-600 text-white rounded-tr-none shadow-md'
                : 'bg-slate-950/80 border border-slate-800 text-slate-200 rounded-tl-none'
            }`}>
              {m.text ? (m.sender === 'ai' ? renderFormattedText(m.text) : m.text) : (
                <AgentOrchestrationVisualizer isStreaming={!!m.text} />
              )}
            </div>

            {m.sender === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="flex items-center space-x-2 pt-3 border-t border-slate-800">
        <button
          type="button"
          onClick={handleVoiceSim}
          className={`p-3 rounded-xl border transition-all ${
            isListening
              ? 'bg-red-600 text-white border-red-500 animate-pulse'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
          }`}
          title="Voice Dictation"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          placeholder={isListening ? 'Listening to voice...' : 'Ask AI Copilot anything about crowd, food, gates, or schedule...'}
          className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          disabled={isStreaming || !inputMsg.trim()}
          className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 transition-all disabled:opacity-50 shadow-lg shadow-blue-500/20"
        >
          <Send className="w-4 h-4" />
          <span>Send</span>
        </button>
      </form>

    </div>
  );
};

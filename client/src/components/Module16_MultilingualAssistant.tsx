import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText } from '../utils/formatText';
import { Globe, Languages, Volume2, Printer, Sparkles, Navigation, Megaphone, FileText, Send } from 'lucide-react';

export const Module16_MultilingualAssistant: React.FC = () => {
  const [targetLanguage, setTargetLanguage] = useState<string>('Spanish');
  const [mode, setMode] = useState<'qa' | 'translate' | 'directions' | 'international'>('qa');
  const [userInput, setUserInput] = useState<string>('How do I reach Gate B from the Metro platform?');

  const [aiOutput, setAiOutput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  const languages = [
    { name: 'Spanish', flag: '🇪🇸', label: 'Español' },
    { name: 'French', flag: '🇫🇷', label: 'Français' },
    { name: 'German', flag: '🇩🇪', label: 'Deutsch' },
    { name: 'Hindi', flag: '🇮🇳', label: 'हिन्दी' },
    { name: 'Mandarin', flag: '🇨🇳', label: '中文' },
    { name: 'Japanese', flag: '🇯🇵', label: '日本語' },
    { name: 'Arabic', flag: '🇦🇪', label: 'العربية' },
    { name: 'Portuguese', flag: '🇧🇷', label: 'Português' },
  ];

  const handleProcessMultilingual = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setAiOutput('');

    await streamAIResponse(
      '/api/multilingual',
      { targetLanguage, mode, userInput },
      (chunk) => setAiOutput((prev) => prev + chunk),
      () => setLoading(false),
      () => setLoading(false)
    );
  };

  const handleTextToSpeech = () => {
    if ('speechSynthesis' in window && aiOutput) {
      const clean = aiOutput.replace(/[#*`_]/g, '');
      const utterance = new SpeechSynthesisUtterance(clean);
      setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Controls Banner (Hidden in Print Mode) */}
      <div className="glass-panel p-6 border-l-4 border-l-sky-500 no-print flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center">
            <Globe className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Multilingual AI Assistant & International Visitor Concierge
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-full">
                8 LANGUAGES ONLINE
              </span>
            </h2>
            <p className="text-xs text-slate-400">Instant translations, multilingual route explainer & downloadable guide</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {aiOutput && (
            <>
              <button
                onClick={handleTextToSpeech}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 border transition-all ${
                  isPlayingAudio ? 'bg-emerald-600 text-white border-emerald-500 animate-pulse' : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                <span>{isPlayingAudio ? 'Speaking...' : 'Listen Audio'}</span>
              </button>

              <button
                onClick={handleExportPDF}
                className="px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 transition-all shadow-lg shadow-sky-500/20"
              >
                <Printer className="w-4 h-4" />
                <span>Export Guide to PDF</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Language & Feature Mode Selector */}
        <div className="lg:col-span-5 glass-panel p-6 no-print space-y-6">
          
          {/* Target Language Grid */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Select Target Visitor Language</label>
            <div className="grid grid-cols-2 gap-2">
              {languages.map((l) => (
                <button
                  key={l.name}
                  onClick={() => setTargetLanguage(l.name)}
                  className={`p-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between ${
                    targetLanguage === l.name
                      ? 'bg-sky-600/30 border-sky-500 text-white font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{l.flag}</span>
                    <span>{l.name}</span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-normal">{l.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mode Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Multilingual Task Mode</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setMode('qa'); setUserInput('Where can I find vegetarian food and lost & found?'); }}
                className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                  mode === 'qa' ? 'bg-sky-600/30 border-sky-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <Languages className="w-4 h-4" />
                <span>Multilingual Q&A</span>
              </button>

              <button
                onClick={() => { setMode('translate'); setUserInput('Gate A turnstiles temporarily closed. Please divert to Gate B.'); }}
                className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                  mode === 'translate' ? 'bg-sky-600/30 border-sky-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <Megaphone className="w-4 h-4" />
                <span>Translate Notice</span>
              </button>

              <button
                onClick={() => { setMode('directions'); setUserInput('How do I walk from Gate B to Section 104 with an elevator?'); }}
                className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                  mode === 'directions' ? 'bg-sky-600/30 border-sky-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <Navigation className="w-4 h-4" />
                <span>Explain Route</span>
              </button>

              <button
                onClick={() => { setMode('international'); setUserInput('What currency is accepted and what are the emergency phrases?'); }}
                className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                  mode === 'international' ? 'bg-sky-600/30 border-sky-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>Visitor Concierge</span>
              </button>
            </div>
          </div>

          {/* User Query Input */}
          <form onSubmit={handleProcessMultilingual} className="space-y-3 pt-2">
            <label className="block text-xs font-medium text-slate-300">Input Text or Query</label>
            <textarea
              rows={3}
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-sky-500"
              placeholder="Ask a question or input announcement text to translate..."
            />

            <button
              type="submit"
              disabled={loading || !userInput.trim()}
              className="w-full py-3 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl shadow-lg shadow-sky-500/20 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5" />
              <span>Ask AI in {targetLanguage}</span>
            </button>
          </form>

        </div>

        {/* Output Panel (Printable) */}
        <div className="lg:col-span-7 glass-panel p-6 bg-slate-950/90 border border-slate-800 text-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Multilingual AI Output ({targetLanguage})
              </h3>
              {loading && (
                <span className="text-xs text-sky-400 flex items-center gap-1.5 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
                  AI Translating...
                </span>
              )}
            </div>

            <div className="prose prose-invert prose-sm min-h-[380px] p-5 bg-slate-900/60 rounded-xl border border-slate-800 leading-relaxed text-slate-200">
              {aiOutput ? renderFormattedText(aiOutput) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-24">
                  <Languages className="w-12 h-12 mb-3 text-slate-700 animate-bounce" />
                  <p className="text-sm font-medium">Select your language and task, then click "Ask AI in {targetLanguage}"</p>
                  <p className="text-xs text-slate-600 mt-1">AI will translate announcements, explain walking directions, & generate printable guides.</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>Supported Languages: 8 Universal Languages</span>
            <span className="text-sky-400 font-semibold">PDF Export Enabled</span>
          </div>
        </div>

      </div>

    </div>
  );
};

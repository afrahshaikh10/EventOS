import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText } from '../utils/formatText';
import { Megaphone, Volume2, Globe, Sparkles, Copy, Check, Radio } from 'lucide-react';

export const Module11_AnnouncementGen: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('Gate A overcrowded due to high metro arrival.');
  const [streamingText, setStreamingText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStreamingText('');

    await streamAIResponse(
      '/api/announcement',
      { prompt },
      (chunk) => setStreamingText((prev) => prev + chunk),
      () => setLoading(false),
      () => setLoading(false)
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(streamingText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTextToSpeech = () => {
    if ('speechSynthesis' in window && streamingText) {
      // Clean markdown tags for audio reading
      const cleanText = streamingText.replace(/[#*`_]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Input Section */}
      <div className="lg:col-span-5 glass-panel p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
            <Megaphone className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI Announcement Generator</h2>
            <p className="text-xs text-slate-400">Multi-tone broadcast & multilingual synthesis</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Enter Core Operational Scenario</label>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
              placeholder="e.g., Gate A overcrowded, Concourse B concession open, Staggered exit starting..."
            />
          </div>

          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            <Sparkles className="w-5 h-5" />
            <span>Generate Multi-Tone Announcements</span>
          </button>
        </form>

        <div className="mt-6 p-4 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-2">
          <div className="font-bold text-slate-200 flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-blue-400" />
            <span>Multilingual Engine Active</span>
          </div>
          <p>Generates Formal, Friendly, Urgent, Mobile Push, and Translations (Spanish, French, German, Hindi).</p>
        </div>
      </div>

      {/* Output Stream */}
      <div className="lg:col-span-7 glass-panel p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Radio className="w-4 h-4 text-blue-400" />
              Live Announcement Broadcast Matrix
            </h3>

            <div className="flex items-center space-x-2">
              {streamingText && (
                <>
                  <button
                    onClick={handleTextToSpeech}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1 border transition-all ${
                      isPlayingAudio ? 'bg-emerald-600 text-white border-emerald-500 animate-pulse' : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{isPlayingAudio ? 'Speaking...' : 'Listen Audio'}</span>
                  </button>

                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-semibold flex items-center space-x-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="prose prose-invert prose-sm min-h-[380px] bg-slate-950/80 p-5 rounded-xl border border-slate-800 text-slate-200 leading-relaxed">
            {streamingText ? renderFormattedText(streamingText) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-24">
                <Megaphone className="w-10 h-10 mb-3 text-slate-700 animate-bounce" />
                <p className="text-sm font-medium">Enter an operational scenario and click "Generate Multi-Tone Announcements"</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>PA System & Mobile Push API Synced</span>
          <span className="text-blue-400 font-semibold">1-Click Stadium PA Trigger</span>
        </div>
      </div>

    </div>
  );
};

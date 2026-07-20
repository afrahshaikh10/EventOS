import React, { useState } from 'react';
import { streamAIResponse } from '../utils/api';
import { renderFormattedText } from '../utils/formatText';
import { FileText, Printer, Download, Sparkles, Globe, Award, CheckCircle } from 'lucide-react';

export const Module15_PostEventReport: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');
  const [reportText, setReportText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    setReportText('');

    await streamAIResponse(
      '/api/report',
      { language: selectedLanguage },
      (chunk) => setReportText((prev) => prev + chunk),
      () => setLoading(false),
      () => setLoading(false)
    );
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Controls Header (Hidden in Print Mode) */}
      <div className="glass-panel p-6 border-l-4 border-l-blue-600 no-print flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">AI Post-Event Executive Report Generator</h2>
              <p className="text-xs text-slate-400">Synthesizes attendance, operations, eco metrics & future lessons</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-xl">
            <Globe className="w-4 h-4 text-blue-400" />
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-transparent text-xs text-white focus:outline-none font-semibold"
            >
              <option value="English" className="bg-slate-900">English</option>
              <option value="Spanish" className="bg-slate-900">Español</option>
              <option value="French" className="bg-slate-900">Français</option>
              <option value="German" className="bg-slate-900">Deutsch</option>
            </select>
          </div>

          <button
            onClick={handleGenerateReport}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center space-x-2 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Executive Report</span>
          </button>

          {reportText && (
            <button
              onClick={handlePrintPDF}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold rounded-xl text-xs flex items-center space-x-2 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Export to PDF / Print</span>
            </button>
          )}
        </div>
      </div>

      {/* Report Markdown Container */}
      <div className="glass-panel p-8 bg-slate-950/90 border border-slate-800 min-h-[600px] text-slate-100">
        {reportText ? (
          <div className="prose prose-invert max-w-none font-sans leading-relaxed text-sm">
            {renderFormattedText(reportText)}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-32 no-print">
            <FileText className="w-14 h-14 mb-4 text-slate-700 animate-pulse" />
            <h3 className="text-base font-bold text-slate-300">No Executive Report Generated Yet</h3>
            <p className="text-xs text-slate-500 max-w-md mt-1">
              Click "Generate Executive Report" above. EventOS AI will aggregate telemetry data, crowd bottlenecks, vendor revenues, and sustainability metrics into a formal printable document.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

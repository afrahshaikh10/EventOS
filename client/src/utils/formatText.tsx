import React from 'react';

/**
 * Formats raw AI text output into clean, natural HTML elements.
 * Removes ugly raw markdown symbols like '###', '####', '---', and handles '**bold**'.
 */
export function renderFormattedText(text: string): React.ReactNode {
  if (!text) return null;

  const lines = text.split('\n');

  return lines.map((line, lineIndex) => {
    let trimmed = line.trim();

    // 1. Remove horizontal rule lines '---'
    if (trimmed === '---' || trimmed === '***') {
      return <div key={lineIndex} className="my-3 border-b border-slate-800/60" />;
    }

    // 2. Format Headings ('###', '####', '##', '#')
    if (trimmed.startsWith('#')) {
      const cleanHeader = trimmed.replace(/^#+\s*/, '');
      return (
        <h4 key={lineIndex} className="text-sm font-extrabold text-blue-400 mt-3 mb-1 tracking-wide uppercase flex items-center gap-1.5">
          {cleanHeader}
        </h4>
      );
    }

    // 3. Format Bullet Points ('-', '*', '1.', '2.')
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ') || /^\d+\.\s/.test(trimmed)) {
      const cleanBullet = trimmed.replace(/^[-*]\s*/, '').replace(/^\d+\.\s*/, '');
      return (
        <div key={lineIndex} className="flex items-start space-x-2 my-1 text-xs text-slate-200 leading-relaxed pl-2">
          <span className="text-blue-400 font-bold shrink-0 mt-0.5">•</span>
          <div>{parseBoldText(cleanBullet)}</div>
        </div>
      );
    }

    // 4. Format Callouts / Blockquotes ('>')
    if (trimmed.startsWith('>')) {
      const cleanQuote = trimmed.replace(/^>\s*/, '');
      return (
        <div key={lineIndex} className="p-3 my-2 bg-blue-500/10 border-l-4 border-l-blue-500 rounded-r-xl text-xs text-blue-200 font-medium">
          {parseBoldText(cleanQuote)}
        </div>
      );
    }

    // Empty lines
    if (!trimmed) {
      return <div key={lineIndex} className="h-2" />;
    }

    // Normal Paragraph
    return (
      <p key={lineIndex} className="text-xs text-slate-200 leading-relaxed my-1">
        {parseBoldText(trimmed)}
      </p>
    );
  });
}

/**
 * Enterprise Agent Indicator Badge
 */
export const AgentBadge: React.FC<{ name: string; status?: string }> = ({ name, status = 'Active & Reasoning...' }) => {
  return (
    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-xs font-bold mb-3 shadow-md">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
      <span className="text-slate-200">{name}</span>
      <span className="text-slate-500 font-normal">|</span>
      <span className="text-blue-400 text-[11px] font-mono">{status}</span>
    </div>
  );
};

/**
 * Parses '**bold**' markdown tags into <strong> elements
 */
function parseBoldText(str: string): React.ReactNode {
  const parts = str.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const boldText = part.slice(2, -2);
      return <strong key={i} className="font-bold text-white">{boldText}</strong>;
    }
    return part;
  });
}

import React, { useState } from 'react';
import { X, Copy, Check, BookOpen, Share2 } from 'lucide-react';

export default function TopicModal({ topic, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!topic) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${topic.title}\n\n${topic.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Simple markdown renderer for headers, bold, lists, and code blocks
  const renderContent = (content) => {
    const lines = content.trim().split('\n');
    const elements = [];
    let inCodeBlock = false;
    let codeBuffer = [];

    lines.forEach((line, index) => {
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          elements.push(
            <pre key={`code-${index}`} className="p-3 bg-slate-950 border border-slate-800 rounded-xl font-mono text-xs text-emerald-400 overflow-x-auto my-3">
              {codeBuffer.join('\n')}
            </pre>
          );
          codeBuffer = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBuffer.push(line);
        return;
      }

      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={index} className="text-base font-bold text-white mt-4 mb-2 flex items-center gap-2 border-b border-slate-800 pb-1.5">
            <span className="w-1.5 h-4 bg-indigo-500 rounded-full inline-block"></span>
            {line.replace('### ', '')}
          </h3>
        );
      } else if (line.startsWith('#### ')) {
        elements.push(
          <h4 key={index} className="text-sm font-semibold text-indigo-300 mt-3 mb-1.5">
            {line.replace('#### ', '')}
          </h4>
        );
      } else if (line.startsWith('- ') || line.startsWith('  - ')) {
        const isSub = line.startsWith('  - ');
        const text = line.replace(/^\s*-\s*/, '');
        elements.push(
          <li key={index} className={`text-xs text-slate-300 leading-relaxed my-1 list-disc ${isSub ? 'ml-6 text-slate-400' : 'ml-4'}`}>
            <span dangerouslySetInnerHTML={{ __html: formatInline(text) }} />
          </li>
        );
      } else if (line.match(/^\d+\.\s/)) {
        const text = line.replace(/^\d+\.\s*/, '');
        elements.push(
          <li key={index} className="text-xs text-slate-300 leading-relaxed my-1.5 ml-4 list-decimal">
            <span dangerouslySetInnerHTML={{ __html: formatInline(text) }} />
          </li>
        );
      } else if (line.trim() === '---') {
        elements.push(<hr key={index} className="border-slate-800 my-4" />);
      } else if (line.trim()) {
        elements.push(
          <p key={index} className="text-xs text-slate-300 leading-relaxed my-2">
            <span dangerouslySetInnerHTML={{ __html: formatInline(line) }} />
          </p>
        );
      }
    });

    return elements;
  };

  const formatInline = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="text-slate-200 italic">$1</em>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 bg-slate-800 text-emerald-300 rounded font-mono text-[11px]">$1</code>');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90 sticky top-0 z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${topic.badgeColor}`}>
                {topic.badge}
              </span>
              <span className="text-xs text-slate-400 font-medium">{topic.hindiTitle}</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {topic.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
              title="Copy Notes"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-2">
          {renderContent(topic.content)}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950/50 flex items-center justify-between text-xs text-slate-500">
          <span>Source: Colon Classification (6th Edition) S. R. Ranganathan</span>
          <button
            onClick={onClose}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

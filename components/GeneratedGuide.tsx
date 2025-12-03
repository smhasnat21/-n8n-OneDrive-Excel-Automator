import React, { useEffect, useState } from 'react';
import { WorkflowConfig } from '../types';
import { generateGuide } from '../services/geminiService';
import { BookOpen, RefreshCw } from 'lucide-react';

interface GeneratedGuideProps {
  config: WorkflowConfig;
}

const GeneratedGuide: React.FC<GeneratedGuideProps> = ({ config }) => {
  const [guide, setGuide] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchGuide = async () => {
    setLoading(true);
    const text = await generateGuide(config);
    setGuide(text);
    setLoading(false);
  };

  useEffect(() => {
    fetchGuide();
  }, []); // Initial load

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg border border-slate-700 h-full flex flex-col">
      <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-green-400" />
          Deployment Guide
        </h2>
        <button 
          onClick={fetchGuide} 
          disabled={loading}
          className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Regenerate
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-8 bg-slate-900/50">
        {loading ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
                <div className="w-12 h-12 border-4 border-slate-600 border-t-blue-500 rounded-full animate-spin"></div>
                <p>Generating custom documentation for your configuration...</p>
            </div>
        ) : (
            <div className="prose prose-invert max-w-none prose-headings:text-slate-200 prose-p:text-slate-400 prose-strong:text-white prose-code:text-orange-300 prose-code:bg-slate-800 prose-code:px-1 prose-code:rounded">
                {guide.split('\n').map((line, i) => {
                    // Very simple markdown rendering for safety/speed without heavy libs
                    if (line.startsWith('###')) return <h3 key={i} className="text-lg font-bold mt-4 mb-2">{line.replace('###', '')}</h3>;
                    if (line.startsWith('##')) return <h2 key={i} className="text-xl font-bold mt-6 mb-3 border-b border-slate-700 pb-2">{line.replace('##', '')}</h2>;
                    if (line.startsWith('#')) return <h1 key={i} className="text-2xl font-bold mb-4">{line.replace('#', '')}</h1>;
                    if (line.startsWith('-')) return <li key={i} className="ml-4 list-disc">{line.replace('-', '')}</li>;
                    if (line.startsWith('1.')) return <li key={i} className="ml-4 list-decimal">{line.replace(/^\d+\./, '')}</li>;
                    return <p key={i} className="mb-2 leading-relaxed">{line}</p>;
                })}
            </div>
        )}
      </div>
    </div>
  );
};

export default GeneratedGuide;
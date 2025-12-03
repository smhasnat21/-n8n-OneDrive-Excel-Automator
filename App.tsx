import React, { useState } from 'react';
import { WorkflowConfig, ViewMode } from './types';
import ConfigForm from './components/ConfigForm';
import WorkflowPreview from './components/WorkflowPreview';
import GeneratedGuide from './components/GeneratedGuide';
import ChatInterface from './components/ChatInterface';
import { LayoutTemplate, MessageSquare, PlayCircle, Book } from 'lucide-react';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.PREVIEW);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [config, setConfig] = useState<WorkflowConfig>({
    mainFolderName: '/Shared/Reports',
    sheetName: 'Data Refresh',
    appendData: true,
    errorNotificationEmail: '',
    retryAttempts: 3,
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
      {/* Header */}
      <header className="h-16 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-md flex items-center justify-center text-white font-bold shadow-lg">
                n8n
            </div>
            <h1 className="text-lg font-bold text-white tracking-wide">OneDrive Excel Automator</h1>
        </div>
        
        <div className="flex items-center gap-4">
            <button 
                onClick={() => setIsChatOpen(!isChatOpen)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${isChatOpen ? 'bg-blue-600 border-blue-500 text-white' : 'border-slate-600 hover:bg-slate-700 text-slate-300'}`}
            >
                <MessageSquare className="w-4 h-4" />
                <span className="text-sm font-medium">AI Assistant</span>
            </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Config */}
        <div className="w-1/3 min-w-[350px] p-6 bg-slate-900 border-r border-slate-800">
            <ConfigForm config={config} setConfig={setConfig} />
        </div>

        {/* Right Content: Preview/Guide */}
        <div className="flex-1 flex flex-col p-6 bg-slate-950 relative">
            {/* Tabs */}
            <div className="flex gap-4 mb-6">
                <button 
                    onClick={() => setViewMode(ViewMode.PREVIEW)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === ViewMode.PREVIEW ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'}`}
                >
                    <LayoutTemplate className="w-4 h-4" /> Workflow Visualizer
                </button>
                <button 
                    onClick={() => setViewMode(ViewMode.GUIDE)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === ViewMode.GUIDE ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'}`}
                >
                    <Book className="w-4 h-4" /> Deployment Guide
                </button>
            </div>

            <div className="flex-1 overflow-hidden">
                {viewMode === ViewMode.PREVIEW ? (
                    <WorkflowPreview config={config} />
                ) : (
                    <GeneratedGuide config={config} />
                )}
            </div>
        </div>
      </main>

      {/* Floating Chat */}
      <ChatInterface config={config} isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};

export default App;
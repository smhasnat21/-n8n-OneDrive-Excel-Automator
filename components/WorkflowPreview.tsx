import React from 'react';
import { WorkflowConfig } from '../types';
import { Download, Share2, Copy, FileJson } from 'lucide-react';

interface WorkflowPreviewProps {
  config: WorkflowConfig;
}

const WorkflowPreview: React.FC<WorkflowPreviewProps> = ({ config }) => {
  
  // Mock generation of n8n JSON based on config
  const generateN8nJson = () => {
    return JSON.stringify({
      "name": `OneDrive Excel Automator - ${config.mainFolderName}`,
      "nodes": [
        {
          "parameters": { "rule": { "interval": [ { "field": "hours" } ] } },
          "name": "Schedule Trigger",
          "type": "n8n-nodes-base.scheduleTrigger",
          "typeVersion": 1,
          "position": [ 100, 300 ]
        },
        {
          "parameters": {
            "resource": "folder",
            "operation": "list",
            "folder": config.mainFolderName,
            "options": { "paginate": true }
          },
          "name": "List Office Folders",
          "type": "n8n-nodes-base.microsoftOneDrive",
          "typeVersion": 1,
          "position": [ 300, 300 ],
          "credentials": { "microsoftOneDriveOAuth2Api": { "id": "CREDENTIAL_ID", "name": "OneDrive Account" } }
        },
        {
          "parameters": {},
          "name": "Loop Offices",
          "type": "n8n-nodes-base.splitInBatches",
          "typeVersion": 1,
          "position": [ 500, 300 ]
        },
        {
          "parameters": {
            "resource": "file",
            "operation": "list",
            "folder": "={{ $json.id }}", // Dynamic ID from previous node
            "options": { "query": "name eq '*.xlsx'" }
          },
          "name": "Find Excel Files",
          "type": "n8n-nodes-base.microsoftOneDrive",
          "typeVersion": 1,
          "position": [ 700, 300 ]
        },
        {
          "parameters": {
            "operation": config.appendData ? "append" : "write",
            "fileId": "={{ $json.id }}",
            "sheetName": config.sheetName,
            "data": "={{ $node['Get New Data'].json }}"
          },
          "name": "Update Excel",
          "type": "n8n-nodes-base.microsoftExcel",
          "typeVersion": 1,
          "position": [ 900, 300 ],
          "retryOnFail": true,
          "maxTries": config.retryAttempts
        },
        {
            "parameters": {
                "toEmail": config.errorNotificationEmail,
                "subject": "Workflow Failed",
                "text": "The OneDrive automation failed for one or more files."
            },
            "name": "Error Email",
            "type": "n8n-nodes-base.emailSend",
            "position": [ 900, 500 ]
        }
      ],
      "connections": {
        "Schedule Trigger": { "main": [ [ { "node": "List Office Folders", "type": "main", "index": 0 } ] ] },
        "List Office Folders": { "main": [ [ { "node": "Loop Offices", "type": "main", "index": 0 } ] ] },
        "Loop Offices": { "main": [ [ { "node": "Find Excel Files", "type": "main", "index": 0 } ] ] },
        "Find Excel Files": { "main": [ [ { "node": "Update Excel", "type": "main", "index": 0 } ] ] }
      }
    }, null, 2);
  };

  const downloadJson = () => {
    const json = generateN8nJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `n8n-onedrive-workflow.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateN8nJson());
    alert("JSON copied to clipboard!");
  };

  return (
    <div className="flex flex-col h-full bg-slate-800 rounded-lg shadow-lg border border-slate-700">
      <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Share2 className="w-5 h-5 text-purple-400" />
          Workflow Visualizer
        </h2>
        <div className="flex gap-2">
          <button onClick={copyToClipboard} className="flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-md text-sm transition-colors">
            <Copy className="w-4 h-4" /> Copy JSON
          </button>
          <button onClick={downloadJson} className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-sm transition-colors font-medium">
            <Download className="w-4 h-4" /> Download .json
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-hidden flex flex-col relative">
        {/* Simple Node Visualization */}
        <div className="flex-1 flex items-center justify-center overflow-auto mb-6 bg-slate-900/50 rounded-lg border border-slate-700/50 p-8">
            <div className="flex items-center gap-4">
                <NodeCard label="Start" color="bg-emerald-500" icon="⏱️" />
                <Arrow />
                <NodeCard label="List Offices" sub={config.mainFolderName} color="bg-blue-500" icon="📂" />
                <Arrow />
                <NodeCard label="Loop Offices" color="bg-orange-500" icon="🔁" />
                <Arrow />
                <NodeCard label="Find Excel" sub="*.xlsx" color="bg-green-600" icon="📄" />
                <Arrow />
                <NodeCard label="Update Sheet" sub={config.sheetName} color="bg-green-700" icon="📝" />
            </div>
            {/* Error Branch Visualization */}
            <div className="absolute bottom-10 right-10 flex items-center gap-2 opacity-50">
                <div className="w-2 h-8 border-l-2 border-dashed border-red-500"></div>
                <span className="text-red-400 text-xs">On Error &rarr; Email {config.errorNotificationEmail}</span>
            </div>
        </div>

        {/* JSON Preview Snippet */}
        <div className="h-48 bg-slate-950 rounded-lg border border-slate-800 p-4 font-mono text-xs overflow-auto text-slate-400">
            <div className="flex items-center gap-2 mb-2 text-slate-500">
                <FileJson className="w-3 h-3" />
                <span>Generated JSON Preview</span>
            </div>
            <pre>{generateN8nJson()}</pre>
        </div>
      </div>
    </div>
  );
};

const NodeCard = ({ label, sub, color, icon }: { label: string, sub?: string, color: string, icon: string }) => (
    <div className={`relative w-32 h-24 rounded-lg shadow-lg flex flex-col items-center justify-center p-2 z-10 ${color} bg-opacity-90 border border-white/10 hover:scale-105 transition-transform cursor-default`}>
        <div className="text-2xl mb-1">{icon}</div>
        <div className="text-white font-bold text-xs text-center">{label}</div>
        {sub && <div className="text-white/80 text-[10px] truncate max-w-full mt-1 px-1 bg-black/20 rounded">{sub}</div>}
    </div>
);

const Arrow = () => (
    <div className="w-8 h-0.5 bg-slate-600 flex-shrink-0"></div>
);

export default WorkflowPreview;
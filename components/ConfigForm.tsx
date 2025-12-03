import React from 'react';
import { WorkflowConfig } from '../types';
import { Settings, Folder, FileSpreadsheet, Mail, AlertTriangle } from 'lucide-react';

interface ConfigFormProps {
  config: WorkflowConfig;
  setConfig: React.Dispatch<React.SetStateAction<WorkflowConfig>>;
}

const ConfigForm: React.FC<ConfigFormProps> = ({ config, setConfig }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700 h-full overflow-y-auto">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
        <Settings className="w-5 h-5 text-blue-400" />
        Workflow Configuration
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
            <Folder className="w-4 h-4" /> Main OneDrive Folder
          </label>
          <input
            type="text"
            name="mainFolderName"
            value={config.mainFolderName}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-600 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="e.g., /Corporate/Sales_Reports"
          />
          <p className="text-xs text-slate-500 mt-1">The root directory containing Office subfolders.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4" /> Target Sheet Name
          </label>
          <input
            type="text"
            name="sheetName"
            value={config.sheetName}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-600 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
            placeholder="e.g., Data Refresh"
          />
          <p className="text-xs text-slate-500 mt-1">The exact tab name to update in each Excel file.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
            <Mail className="w-4 h-4" /> Error Notification Email
          </label>
          <input
            type="email"
            name="errorNotificationEmail"
            value={config.errorNotificationEmail}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-600 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
            placeholder="admin@company.com"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div>
            <label className="block text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Retry Attempts
            </label>
            <input
              type="number"
              name="retryAttempts"
              value={config.retryAttempts}
              onChange={handleChange}
              min={0}
              max={5}
              className="w-full bg-slate-900 border border-slate-600 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-slate-700">
          <input
            type="checkbox"
            name="appendData"
            id="appendData"
            checked={config.appendData}
            onChange={handleChange}
            className="w-5 h-5 rounded border-slate-600 bg-slate-900 text-blue-500 focus:ring-blue-500"
          />
          <label htmlFor="appendData" className="text-sm font-medium text-white select-none">
            Append Data Mode
            <span className="block text-xs text-slate-500 font-normal">If unchecked, data will be overwritten.</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ConfigForm;
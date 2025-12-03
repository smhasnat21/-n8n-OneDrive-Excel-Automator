export interface WorkflowConfig {
  mainFolderName: string;
  sheetName: string;
  appendData: boolean;
  errorNotificationEmail: string;
  retryAttempts: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ViewMode {
  CONFIG = 'CONFIG',
  PREVIEW = 'PREVIEW',
  GUIDE = 'GUIDE',
}

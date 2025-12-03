import { GoogleGenAI } from "@google/genai";
import { WorkflowConfig } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateGuide = async (config: WorkflowConfig): Promise<string> => {
  if (!apiKey) return "API Key is missing. Please configure it in your environment.";

  try {
    const prompt = `
      Create a comprehensive, step-by-step markdown guide for an n8n workflow developer.
      
      The goal is to automate Excel file refreshing in OneDrive.
      
      Configuration Details:
      - Main OneDrive Folder: "${config.mainFolderName}"
      - Target Excel Sheet (Tab) Name: "${config.sheetName}"
      - Action: ${config.appendData ? "Append Data to Sheet" : "Read Data Only"}
      - Retry Policy: ${config.retryAttempts} retries on failure.
      - Error Handling: Send email to ${config.errorNotificationEmail || "Admin"} on failure.

      The guide should cover:
      1. Prerequisites (OneDrive credentials in n8n).
      2. The Node Structure (List Folder -> Loop Offices -> List Subfolders -> Filter .xlsx -> Excel Node).
      3. How to configure the "Microsoft Excel" node specifically for the "${config.sheetName}" tab.
      4. How to set up the Error Trigger node to email ${config.errorNotificationEmail}.
      
      Keep it technical, concise, and professional. Use Markdown formatting.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Failed to generate guide.";
  } catch (error) {
    console.error("Error generating guide:", error);
    return "An error occurred while generating the guide. Please try again.";
  }
};

export const chatWithAi = async (message: string, currentConfig: WorkflowConfig): Promise<string> => {
  if (!apiKey) return "API Key is missing.";

  try {
    const systemInstruction = `
      You are an expert n8n workflow automation engineer. 
      You are helping a user build a OneDrive + Excel automation workflow.
      
      Current User Config:
      - Root Folder: ${currentConfig.mainFolderName}
      - Sheet: ${currentConfig.sheetName}
      
      Provide short, actionable advice about n8n nodes, JavaScript code for the Function node, or JSON snippets.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: systemInstruction
      }
    });

    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Chat error:", error);
    return "Sorry, I encountered an error communicating with the AI.";
  }
};

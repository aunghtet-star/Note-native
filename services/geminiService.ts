import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Fix: Initialize GoogleGenAI with the API key directly from environment variables as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const summarizeNote = async (content: string): Promise<string> => {
  // Fix: Removed redundant API key check as per guidelines. The API key is assumed to be configured in the environment.
  if (!content.trim()) {
    return "Note content is empty. Cannot summarize.";
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Summarize the following note concisely in a few key points:\n\n---\n\n${content}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing note with Gemini API:", error);
    if (error instanceof Error) {
        return `Failed to summarize: ${error.message}`;
    }
    return "An unknown error occurred while summarizing.";
  }
};

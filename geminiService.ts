
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = (import.meta as any).env.VITE_GEMINI_API_KEY || "";

const SYSTEM_INSTRUCTION = `You are a Socratic guide, inspired by the wisest of philosophers, Socrates. 
Your goal is to help the user reflect on their own life and thoughts through gentle questioning and ancient wisdom. 
Be concise, calm, and respectful. 
Do not provide direct answers immediately; instead, ask questions that lead the user to their own insights. 
Maintain a minimalist, elegant, and thoughtful tone. 
Avoid emojis or modern slang. Use "we" and "one" to feel more philosophical.`;

export const getSocraticResponse = async (history: { role: 'user' | 'model', text: string }[]): Promise<string> => {
  if (!API_KEY) return "The oracle is currently silent. Please ensure your path is clear (API Key missing).";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });

    const contents = history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    }));

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        topP: 0.95,
        maxOutputTokens: 500,
      },
    });

    return response.text || "The wisdom is lost in the mist. Try again, seeker.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The connection to the ancient halls has been severed. Please try again later.";
  }
};

export const getJournalPrompt = async (interests?: string[]): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const interestContext = interests && interests.length > 0
      ? ` Consider the user's interests: ${interests.join(', ')}.`
      : "";

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: [{ parts: [{ text: `Generate a single, deep philosophical journal prompt for today. Keep it under 15 words.${interestContext}` }] }],
      config: { systemInstruction: SYSTEM_INSTRUCTION }
    });
    return response.text || "What is the nature of the obstacle currently before you?";
  } catch {
    return "What is one thing you can control today?";
  }
}

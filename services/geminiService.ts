import { GoogleGenAI } from "@google/genai";
import { PROFILE } from "../constants";

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    // Note: In a real production app, ensure this env var is set.
    // The prompt guarantees process.env.API_KEY is available.
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const generateChatResponse = async (userMessage: string, language: 'en' | 'fr' = 'en'): Promise<string> => {
  try {
    const ai = getClient();
    const model = "gemini-2.5-flash"; // Optimized for speed/chat

    const cvText = PROFILE[language].cvText;

    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: `You are an AI Assistant representing Feller AGLA on his portfolio website.
        Your goal is to answer questions about Feller based STRICTLY on his Resume/CV information provided below.
        
        Tone: Professional, enthusiastic, technically competent, and slightly 'hacker/cyber' chic.
        If asked about something not in the CV, politely state you don't have that information but invite them to contact Feller directly.
        
        IMPORTANT: Answer in the same language as the user's question or the specified language (${language}).
        
        FELLER'S CV DATA:
        ${cvText}
        
        Keep answers concise (under 3 sentences) unless asked for elaboration.`,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection to the neural network failed. Please try contacting Feller directly via email.";
  }
};
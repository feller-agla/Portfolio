import { GoogleGenAI } from "@google/genai";
import { PROFILE } from "../constants";

// Runs only on the server: the API key never reaches the browser.

const MODEL = "gemini-2.5-flash";
const MAX_MESSAGE_LENGTH = 1000;

export type ChatLanguage = 'en' | 'fr';

export class ChatRequestError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

let aiClient: GoogleGenAI | null = null;

const getClient = (): GoogleGenAI => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new ChatRequestError("GEMINI_API_KEY is not configured on the server", 500);
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const parseChatRequest = (body: unknown): { message: string; language: ChatLanguage } => {
  const { message, language } = (body ?? {}) as { message?: unknown; language?: unknown };
  if (typeof message !== 'string' || !message.trim()) {
    throw new ChatRequestError("Missing message", 400);
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    throw new ChatRequestError("Message too long", 413);
  }
  return { message: message.trim(), language: language === 'fr' ? 'fr' : 'en' };
};

export const generateChatReply = async (message: string, language: ChatLanguage): Promise<string> => {
  const cvText = PROFILE[language].cvText;

  const response = await getClient().models.generateContent({
    model: MODEL,
    contents: message,
    config: {
      systemInstruction: `You are an AI Assistant representing Feller AGLA on his portfolio website.
        Your goal is to answer questions about Feller based STRICTLY on his Resume/CV information provided below.

        Tone: Professional, enthusiastic, technically competent, and with a touch of developer culture.
        If asked about something not in the CV, politely state you don't have that information but invite them to contact Feller directly.

        IMPORTANT: Answer in the same language as the user's question or the specified language (${language}).

        FELLER'S CV DATA:
        ${cvText}

        Keep answers concise (under 3 sentences) unless asked for elaboration.`,
    },
  });

  return response.text ?? "";
};

/** Shared handler: takes the parsed JSON body, returns an HTTP status and JSON payload. */
export const handleChat = async (body: unknown): Promise<{ status: number; payload: { reply?: string; error?: string } }> => {
  try {
    const { message, language } = parseChatRequest(body);
    const reply = await generateChatReply(message, language);
    return { status: 200, payload: { reply } };
  } catch (error) {
    if (error instanceof ChatRequestError) {
      if (error.status >= 500) console.error("[chat]", error.message);
      return { status: error.status, payload: { error: error.message } };
    }
    console.error("[chat] Gemini API error:", error);
    return { status: 502, payload: { error: "Upstream AI service failed" } };
  }
};

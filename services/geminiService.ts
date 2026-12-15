// Client side: talks to our own /api/chat endpoint, never to Gemini directly,
// so the API key stays on the server (see server/chat.ts).

export const generateChatResponse = async (
  userMessage: string,
  language: 'en' | 'fr' = 'en',
): Promise<string | null> => {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage, language }),
    });
    if (!res.ok) return null;
    const data: { reply?: string } = await res.json();
    return data.reply?.trim() || null;
  } catch {
    return null;
  }
};

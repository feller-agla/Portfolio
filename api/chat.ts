import { handleChat } from "../server/chat";

// Vercel serverless function: POST /api/chat  { message, language } -> { reply }
// Set GEMINI_API_KEY in the Vercel project's environment variables.

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const { status, payload } = await handleChat(body);
  return Response.json(payload, { status });
}

import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleChat } from './server/chat';

// Serves POST /api/chat during `npm run dev`, mirroring the Vercel function in api/chat.ts.
// The Gemini key stays in this Node process and is never bundled into the client.
const devChatApi = (): Plugin => ({
  name: 'dev-chat-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end();
        return;
      }
      let raw = '';
      for await (const chunk of req) raw += chunk;
      let body: unknown;
      try {
        body = JSON.parse(raw);
      } catch {
        body = null;
      }
      const { status, payload } = body === null
        ? { status: 400, payload: { error: 'Invalid JSON' } }
        : await handleChat(body);
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(payload));
    });
  },
});

export default defineConfig(({ mode }) => {
  // Load .env.local for the dev server process only (not exposed to the client).
  const env = loadEnv(mode, '.', '');
  if (env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;

  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), tailwindcss(), devChatApi()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});

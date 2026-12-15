# Feller AGLA — Portfolio

Bilingual (FR/EN) cybersecurity-themed portfolio built with React 19, TypeScript, Vite and Tailwind CSS v4, with an AI assistant powered by Google Gemini.

## Run locally

**Prerequisites:** Node.js 20+

1. Install dependencies: `npm install`
2. Create a `.env.local` file at the project root containing your Gemini key:
   ```
   GEMINI_API_KEY=your-key-here
   ```
3. Start the dev server: `npm run dev` (http://localhost:3000)

The site works without a key; only the AI chat will answer with an error message.

## How the AI chat works

The browser never sees the Gemini key. The chat widget calls `POST /api/chat`:

- in development, a small Vite middleware (`vite.config.ts`) answers it;
- in production, the serverless function `api/chat.ts` answers it.

Both use the same logic in `server/chat.ts`.

## Deploy (Vercel)

1. Import the repository in Vercel (framework preset: Vite).
2. Add the environment variable `GEMINI_API_KEY` in the project settings.
3. Deploy. `api/chat.ts` is picked up automatically as a serverless function.

On a static-only host (GitHub Pages, etc.) the site works but the AI chat needs a backend.

## Editing content

- Profile, skills, projects, experience, socials: `constants.ts`
- Interface texts (FR/EN): `translations.ts`
- Projects accept optional `imageUrl` (put images in `public/`), `repoUrl` and `demoUrl`; buttons only show when a link is set.

# Sabai AI

Sabai AI is a mobile-first Khmer + English assistant built with Next.js App Router + Tailwind, using Ollama for local/private AI inference.

## Stack

- Next.js (App Router)
- Tailwind CSS
- TypeScript
- Ollama (`/api/chat` -> local or remote Ollama server)

## Core Features

- Chat UI (desktop + mobile with sidebar drawer)
- User message right / assistant message left
- Quick action prompts (money, food, transport, daily life)
- Khmer + English-friendly system behavior
- Branded loading state and message bubbles

## App Flow (How It Works)

1. User sends message from `Composer`.
2. `ChatScreen` appends user message locally and sets loading state.
3. Frontend calls `POST /api/chat`.
4. API route (`app/api/chat/route.ts`) builds prompt + history and calls Ollama via `lib/ollama.ts`.
5. Ollama response returns to frontend as `{ reply }`.
6. `ChatScreen` appends assistant message and clears loading.

## State Management

Local component state in `ChatScreen`:

- `messages`: conversation list rendered in `MessageBubble`
- `loading`: response in-flight state
- `historyPayload`: compact message history sent to API

No external state library is required for MVP.

## Tools / Commands

```bash
# Install
npm install

# Run app
npm run dev

# Lint
npm run lint

# Production build
npm run build
```

## Ollama Setup

1. Install Ollama: [https://ollama.com/download](https://ollama.com/download)
2. Start Ollama server:

```bash
ollama serve
```

3. Pull model:

```bash
ollama pull tinyllama
# or
ollama pull llama3.2:3b
```

4. Configure environment:

```bash
cp .env.example .env
```

Example `.env`:

```bash
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=tinyllama
```

## API Contract

### `POST /api/chat`

Request:

```json
{
  "message": "string",
  "history": [{ "role": "user|assistant|system", "content": "string" }]
}
```

Response:

```json
{
  "reply": "string"
}
```

## Project Structure

```text
app/
  api/chat/route.ts
  components/chat/
    ChatScreen.tsx
    Composer.tsx
    MessageBubble.tsx
  globals.css
  layout.tsx
  page.tsx
lib/
  ollama.ts
  quick-actions.ts
types/
  chat.ts
.env.example
```

## GitHub + Vercel Deployment Flow

### 1) Push to GitHub

```bash
git add .
git commit -m "Prepare Sabai AI MVP for deployment"
git push -u origin main
```

### 2) Import project in Vercel

1. Open [https://vercel.com/new](https://vercel.com/new)
2. Import your GitHu\

"b repository
3. Set framework to Next.js (auto-detected)
4. Add env vars in Vercel project settings:
   - `OLLAMA_BASE_URL`
   - `OLLAMA_MODEL`
5. Deploy

### Important for Ollama on Vercel

Vercel serverless functions cannot run local Ollama directly (`127.0.0.1`).

For production, set `OLLAMA_BASE_URL` to a reachable Ollama endpoint, for example:

- A VPS where Ollama is running
- A private server/tunnel endpoint

Local development can keep:

```bash
OLLAMA_BASE_URL=http://127.0.0.1:11434
```

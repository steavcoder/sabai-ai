import { NextResponse } from "next/server";
import { chatWithOllama } from "@/lib/ollama";
import type { ChatRequest, ChatResponse } from "@/types/chat";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are Sabai AI, a practical assistant for Cambodia.
Always be concise and helpful.
Respond in a Khmer + English friendly way:
- Use short Khmer lines first, then English translation.
- Include practical local context (prices in USD, Phnom Penh context when relevant).
- Use clear bullet points when giving tips.`;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ChatRequest;
    const message = body.message?.trim();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const history = (body.history ?? []).slice(-10).map((item) => ({
      role: item.role,
      content: item.content,
    }));

    const reply = await chatWithOllama([
      { role: "system", content: SYSTEM_PROMPT },
      ...history,
      { role: "user", content: message },
    ]);

    const data: ChatResponse = { reply };
    return NextResponse.json(data);
  } catch (error) {
    console.error("Chat route error:", error);

    const message = error instanceof Error ? error.message : "";
    const modelName = process.env.OLLAMA_MODEL ?? "llama3.2:3b";

    if (message.includes("ECONNREFUSED")) {
      return NextResponse.json(
        {
          reply:
            "Ollama server is not running. Start it with: `ollama serve`",
        } satisfies ChatResponse,
        { status: 500 }
      );
    }

    if (message.includes("not found")) {
      return NextResponse.json(
        {
          reply: `Model not found. Run: \`ollama pull ${modelName}\``,
        } satisfies ChatResponse,
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        reply:
          "សូមអភ័យទោស! ខ្ញុំភ្ជាប់ទៅ Ollama មិនបាន។ Please check that Ollama is running locally.",
      } satisfies ChatResponse,
      { status: 500 }
    );
  }
}
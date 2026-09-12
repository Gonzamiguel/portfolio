import { answerFromKnowledge, recruiterSystemPrompt } from "@/lib/chat-knowledge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequest {
  messages?: ChatMessage[];
}

const MAX_MESSAGE_CHARS = 1200;
const MAX_HISTORY = 10;

export async function POST(request: Request) {
  let body: ChatRequest;

  try {
    body = (await request.json()) as ChatRequest;
  } catch {
    return Response.json({ error: "Pedido inválido." }, { status: 400 });
  }

  const incoming = Array.isArray(body.messages) ? body.messages : [];
  const history = incoming
    .filter(
      (message) =>
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string",
    )
    .slice(-MAX_HISTORY)
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, MAX_MESSAGE_CHARS),
    }));

  const lastUser = [...history].reverse().find((message) => message.role === "user");
  if (!lastUser?.content) {
    return Response.json({ error: "Falta la pregunta." }, { status: 400 });
  }

  // Hoy responde con la base del portfolio. Gemini se enchufa después
  // (GEMINI_API_KEY) sin cambiar el contrato { messages } → { reply }.
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json({ reply: answerFromKnowledge(lastUser.content) });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.3,
        max_tokens: 350,
        messages: [
          { role: "system", content: recruiterSystemPrompt },
          ...history,
        ],
      }),
    });

    if (!response.ok) {
      return Response.json({ reply: answerFromKnowledge(lastUser.content) });
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = data.choices?.[0]?.message?.content?.trim();
    return Response.json({
      reply: reply || answerFromKnowledge(lastUser.content),
    });
  } catch {
    return Response.json({ reply: answerFromKnowledge(lastUser.content) });
  }
}

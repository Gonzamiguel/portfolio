"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const starters = [
  "¿Está disponible?",
  "¿Hay un proyecto end-to-end?",
  "¿Qué stack usa en data?",
  "¿Cómo lo contacto?",
];

export function RecruiterChat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hola. Puedo briefearte sobre Gonzalo: perfil híbrido, disponibilidad, stack y las cinco piezas del portfolio. ¿Qué necesitás evaluar?",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  async function send(content: string) {
    const trimmed = content.trim();
    if (!trimmed || pending) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setPending(true);
    const startedAt = Date.now();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };
      await waitForHumanPace(startedAt);
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            data.reply ??
            data.error ??
            "No pude responder ahora. Escribí a gonzalomiguel.dev@gmail.com.",
        },
      ]);
    } catch {
      await waitForHumanPace(startedAt);
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: "Hubo un problema de red. Probá de nuevo o usá el email del footer.",
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  if (pathname?.startsWith("/negocios")) return null;

  return (
    <div className="no-print">
      {open ? (
        <section
          className="fixed right-4 bottom-20 z-40 flex h-[min(32rem,calc(100svh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm sm:bottom-24"
          aria-label="Chat para recruiters"
        >
          <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
            <div>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-zinc-950">
                <Sparkles className="size-3.5 text-sky-700" aria-hidden />
                Preguntar por Gonzalo
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                Brief para recruiters
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-8 items-center justify-center rounded-lg text-zinc-500 transition-colors duration-200 hover:bg-zinc-50 hover:text-zinc-950"
              aria-label="Cerrar chat"
            >
              <X className="size-4" />
            </button>
          </header>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-3"
          >
            {messages.map((message, index) => (
              <p
                key={`${message.role}-${index}`}
                className={`max-w-[90%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                  message.role === "assistant"
                    ? "bg-zinc-50 text-zinc-700"
                    : "ml-auto bg-zinc-900 text-white"
                }`}
              >
                {message.content}
              </p>
            ))}
            {pending ? <TypingIndicator /> : null}
          </div>

          {messages.length < 3 ? (
            <div className="flex flex-wrap gap-1.5 border-t border-zinc-200 px-3 py-2">
              {starters.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => void send(starter)}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 transition-all duration-200 hover:border-zinc-300 hover:text-zinc-950"
                >
                  {starter}
                </button>
              ))}
            </div>
          ) : null}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-zinc-200 p-3"
          >
            <label className="sr-only" htmlFor="recruiter-chat-input">
              Pregunta sobre Gonzalo
            </label>
            <input
              id="recruiter-chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ej: ¿cuál es el caso end-to-end?"
              className="h-10 flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 outline-none transition-all duration-200 placeholder:text-zinc-400 focus:border-zinc-300 focus:bg-white"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              className="inline-flex size-10 items-center justify-center rounded-xl bg-zinc-900 text-white transition-all duration-200 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Enviar"
            >
              <Send className="size-4" />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-zinc-800"
        aria-expanded={open}
      >
        <MessageCircle className="size-4" aria-hidden />
        <span className="hidden sm:inline">Preguntar</span>
        <span className="sm:hidden">IA</span>
      </button>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div
      className="flex max-w-[90%] items-center gap-2 rounded-xl bg-zinc-50 px-3 py-2"
      aria-live="polite"
      aria-label="Escribiendo"
    >
      <span className="text-sm text-zinc-500">Escribiendo</span>
      <span className="flex items-center gap-1" aria-hidden>
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </span>
    </div>
  );
}

async function waitForHumanPace(startedAt: number) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const target = 1800 + Math.random() * 700;
  const remaining = target - (Date.now() - startedAt);
  if (remaining <= 0) return;
  await new Promise((resolve) => window.setTimeout(resolve, remaining));
}

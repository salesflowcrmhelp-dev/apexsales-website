import { useCallback, useEffect, useRef, useState } from "react";
import { lazy, Suspense } from "react";
const ReactMarkdown = lazy(() => import("react-markdown").catch(() => ({
  default: ({ children }: { children?: string }) => <span>{children}</span>,
})));

const logoMark = "/favicon.svg?v=hub-blue1";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS: { emoji: string; text: string }[] = [
  { emoji: "👋", text: "What is SalesFlow Hub?" },
  { emoji: "💰", text: "How much does it cost?" },
  { emoji: "📊", text: "How is it better than Excel?" },
  { emoji: "🗓️", text: "How do I book a demo?" },
];

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    supportsDisplayTransition = false;
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [opened, setOpened] = useState(false);
  const [calloutDismissed, setCalloutDismissed] = useState(false);
  const [animRunId, setAnimRunId] = useState(0);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to the newest message while the chat is open.
  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const closePanel = useCallback(() => {
    if (!open && !closing) return;
    setOpen(false);
    if (canTransitionDisplay()) {
      setClosing(false);
      return;
    }
    setClosing(true);
  }, [open, closing]);

  // Complete fallback exit transition for browsers without discrete display transitions.
  useEffect(() => {
    if (!closing) return;
    let cancelled = false;
    const el = panelRef.current;

    const finish = async () => {
      if (!el || typeof el.getAnimations !== "function") {
        if (!cancelled) setClosing(false);
        return;
      }
      await new Promise((r) => requestAnimationFrame(() => r(undefined)));
      const animations = el.getAnimations();
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 320)),
        ]);
      }
      if (!cancelled) setClosing(false);
    };

    void finish();
    return () => {
      cancelled = true;
    };
  }, [closing]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closePanel]);

  function openPanel() {
    setClosing(false);
    setOpened(true);
    setOpen(true);
    setAnimRunId((n) => n + 1);
  }

  function toggle() {
    if (open) {
      closePanel();
    } else {
      openPanel();
    }
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    setError("");
    setInput("");
    const history: Msg[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setLoading(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const j = await res.json().catch(() => ({}));
        throw new Error(
          res.status === 429
            ? "Too many requests — please wait a moment and try again."
            : res.status === 402
              ? "AI is temporarily unavailable. Please try again later."
              : j.error || "Something went wrong. Please try again.",
        );
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: acc }]);
      }
      if (!acc.trim()) {
        setMessages([
          ...history,
          { role: "assistant", content: "Sorry, I couldn't answer that right now. Please try again." },
        ]);
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        setError((e as Error).message);
        setMessages(history);
      }
    } finally {
      setLoading(false);
    }
  }

  const last = messages[messages.length - 1];
  const closingAttr = closing ? { "data-closing": "" } : {};

  return (
    <>
      {/* Panel */}
      {opened && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="SalesFlow Hub assistant chat"
          hidden={!open && !closing}
          {...closingAttr}
          className="chat-panel fixed right-4 bottom-[5.75rem] z-50 h-[32rem] max-h-[calc(100dvh-7rem)] w-[min(92vw,23rem)] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10"
        >
          {/* Header */}
          <div className="relative flex items-center gap-3 overflow-hidden bg-gradient-to-br from-forest via-forest to-moss px-4 py-3.5">
            <div
              key={`sheen-${animRunId}`}
              aria-hidden
              className="chat-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-6 -top-8 size-24 rounded-full bg-vivid/25 blur-2xl"
            />
            <div
              key={`avatar-${animRunId}`}
              className="chat-avatar-in relative rounded-xl bg-white p-1 ring-1 ring-white/25"
            >
              <img src={logoMark} alt="" width={28} height={28} className="size-7 rounded-lg" />
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-forest bg-vivid" />
            </div>
            <div className="relative flex-1">
              <p className="font-display text-sm font-bold tracking-tight text-paper">Flow</p>
              <p className="flex items-center gap-1.5 text-[11px] text-paper/70">
                {loading ? (
                  "typing…"
                ) : (
                  <>
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-vivid opacity-75" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-vivid" />
                    </span>
                    Online · replies instantly
                  </>
                )}
              </p>
            </div>
            <button
              onClick={closePanel}
              aria-label="Close chat"
              className="rounded-full p-1.5 text-paper/80 transition-colors hover:bg-white/10 hover:text-paper"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="chat-scroll flex-1 space-y-3 overflow-y-auto bg-paper/60 px-4 py-4"
          >
            {/* Greeting card */}
            <div
              key={`greeting-${animRunId}`}
              className="chat-msg-bot mr-6 rounded-2xl rounded-tl-md bg-white p-3.5 text-sm leading-relaxed text-forest ring-1 ring-black/5"
            >
              <p className="whitespace-pre-wrap">
                Hey!{" "}
                <span aria-hidden className="chat-wave inline-block">
                  👋
                </span>{" "}
                I'm Flow — the SalesFlow Hub assistant. Ask me anything about the product, plans, or setup. How can I
                help?
              </p>
            </div>
            {messages.map((m, i) =>
              m.role === "user" ? (
                <div
                  key={i}
                  className="chat-msg-user ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-vivid px-3.5 py-2.5 text-sm font-medium leading-relaxed text-forest shadow-sm"
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
              ) : (
                m.content && (
                  <div key={i} className="chat-msg-bot flex items-end gap-2">
                    <img
                      src={logoMark}
                      alt=""
                      width={22}
                      height={22}
                      className="mb-0.5 size-[22px] shrink-0 rounded-md bg-white p-0.5 ring-1 ring-vivid/15"
                    />
                    <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-sm leading-relaxed text-forest ring-1 ring-black/5">
                      <div className="space-y-2 [&_ol]:list-decimal [&_ol]:pl-4 [&_p]:leading-relaxed [&_p+&>strong]:text-forest [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-4">
                        <Suspense fallback={<span>{m.content}</span>}><ReactMarkdown>{m.content}</ReactMarkdown></Suspense>
                      </div>
                    </div>
                  </div>
                )
              ),
            )}
            {loading && (!last || !last.content) && (
              <div className="chat-msg-bot flex items-end gap-2">
                <img
                  src={logoMark}
                  alt=""
                  width={22}
                  height={22}
                  className="mb-0.5 size-[22px] shrink-0 rounded-md bg-white p-0.5 ring-1 ring-vivid/15"
                />
                <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-md bg-white px-3.5 py-3 ring-1 ring-black/5">
                  <span className="chat-dot size-1.5 rounded-full bg-moss" />
                  <span className="chat-dot size-1.5 rounded-full bg-moss" />
                  <span className="chat-dot size-1.5 rounded-full bg-moss" />
                </div>
              </div>
            )}
            {messages.length === 0 && (
              <div key={`suggestions-${animRunId}`} className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s.text}
                    onClick={() => send(s.text)}
                    className="chat-stagger-item group flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-forest ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:ring-2 hover:ring-vivid hover:shadow-sm"
                  >
                    <span
                      aria-hidden
                      className="inline-block transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-125"
                    >
                      {s.emoji}
                    </span>
                    {s.text}
                  </button>
                ))}
              </div>
            )}
            {error && (
              <p className="chat-in rounded-lg bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive">
                {error}
              </p>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 border-t border-black/5 bg-white p-3"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Message Flow…"
              className="max-h-24 flex-1 resize-none rounded-full bg-paper/80 px-4 py-2.5 text-sm text-forest ring-1 ring-black/5 outline-none transition-shadow placeholder:text-forest/40 focus:bg-white focus:ring-2 focus:ring-vivid"
            />
            {loading ? (
              <button
                type="button"
                onClick={() => abortRef.current?.abort()}
                className="rounded-full bg-mist px-3.5 py-2.5 text-xs font-semibold text-forest ring-1 ring-black/5 transition-colors hover:bg-mist/70"
              >
                Stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="group grid size-10 shrink-0 place-items-center rounded-full bg-vivid text-forest shadow-sm ring-1 ring-forest/15 transition-all hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-disabled:translate-x-0"
                >
                  <path d="m5 12 14 0M12 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </form>
        </div>
      )}

      {/* Robot prompt callout ("Hey, I'm here!") */}
      {!open && !opened && !calloutDismissed && (
        <div
          role="region"
          aria-label="Assistant greeting"
          className="chat-callout fixed right-[5.25rem] bottom-6 z-50 flex items-center gap-1 rounded-2xl rounded-br-sm bg-white py-1.5 pr-1.5 pl-3 shadow-lg ring-1 ring-forest/15"
        >
          <button
            type="button"
            onClick={openPanel}
            className="flex items-center gap-1.5 rounded-xl px-1 py-1 text-left text-xs font-semibold whitespace-nowrap text-forest transition-colors hover:text-moss focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            <span className="size-2 shrink-0 rounded-full bg-vivid" aria-hidden />
            <span>Hey, I'm here!</span>
            <span aria-hidden className="chat-wave inline-block">
              👋
            </span>
          </button>
          <button
            type="button"
            onClick={() => setCalloutDismissed(true)}
            aria-label="Dismiss assistant greeting"
            className="grid size-6 shrink-0 place-items-center rounded-full text-forest/50 transition-colors hover:bg-mist hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-forest"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="size-3">
              <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
            </svg>
          </button>
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 rounded-[1px] border-t border-r border-forest/15 bg-white"
          />
        </div>
      )}

      {/* Toggle button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Close chat" : "Chat with SalesFlow Hub assistant"}
        className="chat-launcher fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-vivid text-forest shadow-xl ring-1 ring-forest/20 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-forest"
      >
        {!open && !opened && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-vivid/40 [animation-duration:2.5s]"
          />
        )}
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="size-6">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 64 64" fill="none" aria-hidden className="chat-bot-peek size-12 -translate-y-[3px] overflow-visible">
            {/* Antenna */}
            <line x1="32" y1="9" x2="32" y2="17" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="32" cy="7" r="4" fill="#ffffff" stroke="currentColor" strokeWidth="2.5" />
            {/* Waving robot arm */}
            <g className="chat-bot-arm">
              <path
                d="M16 41 C10 38, 7 32, 8 25"
                stroke="currentColor"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <circle cx="8" cy="23" r="3.4" fill="#ffffff" stroke="currentColor" strokeWidth="2.2" />
            </g>
            {/* Right arm */}
            <path d="M48 41 C52 43, 54 47, 52 51" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" />
            {/* Robot torso emerging from button */}
            <rect x="20" y="42" width="24" height="14" rx="7" fill="currentColor" />
            {/* Robot head & dark visor */}
            <rect x="15" y="16" width="34" height="26" rx="10" fill="currentColor" />
            <rect x="19" y="20" width="26" height="16" rx="6" fill="#061424" />
            {/* Glowing eyes & smile */}
            <rect x="24" y="25" width="4.5" height="6" rx="2.2" fill="#32baff" className="chat-bot-eye" />
            <rect x="35.5" y="25" width="4.5" height="6" rx="2.2" fill="#32baff" className="chat-bot-eye" />
            <path
              d="M27.5 33.5 Q32 36.2 36.5 33.5"
              stroke="#32baff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </>
  );
}

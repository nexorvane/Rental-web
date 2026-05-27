import { useState } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "ai"; text: string };

const suggestions = [
  "Find a camera under $50/day",
  "Show me bikes near Brooklyn",
  "Help me list a new item",
];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hi — I'm your RentalHub assistant. What are you looking for today?" },
  ]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text: "Got it. Based on your request, I found a few matches nearby. Want me to filter by price or availability?",
        },
      ]);
    }, 600);
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "fixed bottom-5 right-5 z-50 h-12 w-12 rounded-full bg-foreground text-background",
          "flex items-center justify-center hover:bg-foreground/90 transition-colors",
        )}
        aria-label="Open assistant"
      >
        {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </button>

      {open && (
        <div
          className={cn(
            "fixed bottom-20 right-5 z-50 w-[360px] max-w-[calc(100vw-2.5rem)]",
            "bg-background border border-border rounded-xl overflow-hidden",
            "animate-in fade-in slide-in-from-bottom-4 duration-200",
          )}
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div className="px-4 py-3 border-b border-border flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <div className="text-sm font-medium">RentalHub Assistant</div>
          </div>

          <div className="h-80 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] text-sm",
                  m.role === "user"
                    ? "ml-auto bg-foreground text-background rounded-lg px-3 py-2"
                    : "text-foreground",
                )}
              >
                {m.text}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-xs px-2.5 py-1.5 rounded-md border border-border hover:bg-muted"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-border p-2.5 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              className="flex-1 text-sm bg-transparent px-2.5 py-2 outline-none"
            />
            <button
              type="submit"
              className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

import { useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

interface Msg { from: "bot" | "user"; text: string }

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Hi! I'm Pawly 🐾 Need help finding your perfect pet?" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { from: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { from: "bot", text: "Great! Based on your vibe, I'd recommend checking out Mochi the Corgi or Cookie the Poodle. Want more matches? ✨" },
      ]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="absolute bottom-20 right-0 w-[340px] max-w-[calc(100vw-3rem)] bg-card rounded-3xl shadow-soft border border-border/50 overflow-hidden animate-fade-in-up">
          <div className="bg-gradient-primary p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-card flex items-center justify-center text-2xl">
              🐶
            </div>
            <div className="flex-1">
              <div className="font-display font-bold text-primary-foreground">Pawly</div>
              <div className="text-xs text-primary-foreground/80 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-mint animate-pulse-soft" />
                AI Pet Matcher
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-primary-foreground/80 hover:text-primary-foreground p-1" aria-label="Close chat">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 h-72 overflow-y-auto space-y-3 bg-gradient-soft">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.from === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-card text-foreground rounded-bl-md shadow-card border border-border/40"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-border/50 flex gap-2 bg-card">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Tell me what you're looking for..."
              className="flex-1 px-4 py-2.5 rounded-full bg-muted text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button
              onClick={send}
              className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground hover:shadow-glow transition-smooth"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {!open && showHint && (
        <div className="absolute bottom-20 right-0 bg-card rounded-2xl shadow-card border border-border/50 p-3 pr-8 mb-2 animate-fade-in-up max-w-[260px]">
          <button onClick={() => setShowHint(false)} className="absolute top-1.5 right-1.5 text-muted-foreground hover:text-foreground" aria-label="Dismiss">
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground">Need help finding your perfect pet?</p>
          </div>
        </div>
      )}

      <button
        onClick={() => { setOpen(!open); setShowHint(false); }}
        className="w-16 h-16 rounded-full bg-gradient-primary shadow-soft hover:shadow-glow flex items-center justify-center text-3xl hover:scale-110 transition-bounce relative animate-float-slow"
        aria-label="Open AI chat"
      >
        {open ? <X className="w-6 h-6 text-primary-foreground" /> : <span>🐶</span>}
        {!open && <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-blush border-2 border-background animate-pulse-soft" />}
      </button>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { MessageSquarePlus, Send, Trash2, Loader2, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { chatService } from "@/services/chatService";
import { GREETINGS, SAMPLE_QUESTIONS } from "@/data/demoFixtures";
import { formatTime } from "@/lib/format";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { cn } from "@/lib/utils";

export default function ChatPanel({ category }) {
  const { t, language, userId, activeProfileId, version, bump } = useApp();
  const [tick, setTick] = useState(0);
  const [activeId, setActiveId] = useState(null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const creating = useRef(false);
  const scrollRef = useRef(null);

  const threads = useMemo(
    () => chatService.threads(userId, { profileId: activeProfileId, categoryId: category.id }),
    [userId, activeProfileId, category.id, version, tick]
  );

  useEffect(() => {
    if (threads.length && !threads.some((thread) => thread.id === activeId)) setActiveId(threads[0].id);
  }, [threads, activeId]);

  useEffect(() => {
    if (!activeProfileId || threads.length > 0 || creating.current) return;
    creating.current = true;
    const thread = chatService.createThread(userId, {
      profileId: activeProfileId,
      categoryId: category.id,
      greeting: GREETINGS[category.id],
    });
    setActiveId(thread.id);
    setTick((v) => v + 1);
    setTimeout(() => {
      creating.current = false;
    }, 300);
  }, [threads.length, activeProfileId, userId, category.id]);

  const thread = threads.find((item) => item.id === activeId) || threads[0] || null;

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [thread?.messages.length, sending]);

  const newChat = () => {
    const created = chatService.createThread(userId, {
      profileId: activeProfileId,
      categoryId: category.id,
      greeting: GREETINGS[category.id],
    });
    setActiveId(created.id);
    setTick((v) => v + 1);
  };

  const send = (text) => {
    const message = (text ?? input).trim();
    if (!message || !thread || sending) return;
    if (message.length > 500) return;
    setInput("");
    setSending(true);
    chatService.append(userId, thread.id, {
      id: `msg_${Date.now()}`,
      role: "user",
      text: message,
      at: new Date().toISOString(),
    });
    setTick((v) => v + 1);
    setTimeout(() => {
      chatService.append(userId, thread.id, {
        id: `msg_${Date.now() + 1}`,
        role: "assistant",
        text: chatService.reply(category.id, message, language),
        at: new Date().toISOString(),
      });
      setSending(false);
      setTick((v) => v + 1);
    }, 700);
  };

  const removeThread = () => {
    if (pendingDelete) {
      chatService.remove(userId, pendingDelete.id);
      setActiveId(null);
      setTick((v) => v + 1);
    }
    setPendingDelete(null);
  };

  const suggestions = category.suggestions;

  return (
    <div className="grid min-w-0 gap-3 lg:grid-cols-[260px_1fr]">
      <aside className="min-w-0 rounded-2xl border border-border bg-card p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="font-heading text-[12.5px] font-semibold">
            {category.name} {t("aiAssistant")}
          </p>
          <button
            type="button"
            onClick={newChat}
            className="inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-[10.5px] font-medium hover:bg-muted"
          >
            <MessageSquarePlus className="h-3 w-3" /> {t("newChat")}
          </button>
        </div>
        <ul className="max-h-[260px] space-y-1 overflow-y-auto lg:max-h-[420px]">
          {threads.map((item) => (
            <li key={item.id} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "min-w-0 flex-1 rounded-lg px-2 py-1.5 text-start text-[11.5px]",
                  item.id === thread?.id ? "bg-accent font-medium text-accent-foreground" : "hover:bg-muted"
                )}
              >
                <span className="block truncate">{item.title}</span>
                <span className="block text-[10px] text-muted-foreground">
                  {item.messages.length} {t("messages")}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPendingDelete(item)}
                aria-label={t("deleteChat")}
                className="grid h-6 w-6 shrink-0 place-items-center rounded text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-lg bg-muted/60 px-2 py-1.5 text-[10px] leading-relaxed text-muted-foreground">
          Demo replies only — no model or retrieval service is running.
        </p>
      </aside>

      <section className="flex min-h-[460px] min-w-0 flex-col rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-heading text-[12.5px] font-semibold">{t("aiAssistant")}</p>
            <p className="text-[10px] text-muted-foreground">{t("assistantIntro")}</p>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
          {thread?.messages.map((message) => (
            <div key={message.id} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3 py-2 text-[12px] leading-relaxed",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-background/70 text-foreground"
                )}
              >
                <p className={cn(message.role === "assistant" && /[\u0600-\u06FF]/.test(message.text) && "urdu-prose")}>
                  {message.text}
                </p>
                <p
                  className={cn(
                    "mt-1 font-mono text-[9.5px]",
                    message.role === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}
                >
                  {formatTime(message.at)}
                </p>
              </div>
            </div>
          ))}
          {sending && (
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Thinking (demo)…
            </div>
          )}
        </div>

        <div className="border-t border-border px-4 py-3">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion.en}
                type="button"
                onClick={() => send(language === "ur" ? suggestion.ur : suggestion.en)}
                className="rounded-full border border-border px-2.5 py-1 text-[10.5px] text-muted-foreground hover:border-primary/40 hover:text-foreground"
              >
                {language === "ur" ? suggestion.ur : suggestion.en}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-end gap-2"
          >
            <div className="min-w-0 flex-1">
              <label htmlFor="chat-input" className="sr-only">
                {t("askQuestion")}
              </label>
              <textarea
                id="chat-input"
                rows={2}
                maxLength={500}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder={t("askQuestion")}
                className="w-full resize-none rounded-xl border border-border bg-background px-3 py-2 text-[12px] outline-none focus:border-primary"
              />
              <p className="mt-1 text-end text-[9.5px] text-muted-foreground">{input.length}/500</p>
            </div>
            <button
              type="submit"
              disabled={!input.trim() || sending}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground disabled:opacity-50"
              aria-label={t("send")}
            >
              <Send className="h-4 w-4 rtl:rotate-180" />
            </button>
          </form>
        </div>
      </section>

      <ConfirmDialog
        open={!!pendingDelete}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title={t("deleteChat")}
        description={t("deleteConfirm")}
        confirmLabel={t("delete")}
        onConfirm={removeThread}
        destructive
      />
    </div>
  );
}
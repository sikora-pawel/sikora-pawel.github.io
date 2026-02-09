"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Send, Trash2, AlertCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ChatMessage } from "@/components/ui/ChatMessage";
import { Button } from "@/components/ui/Button";
import { useChat } from "@/hooks/useChat";

export function ChatBot() {
  const t = useTranslations("chat");
  const [input, setInput] = useState("");
  const { messages, isLoading, error, sendMessage, clearChat } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      sendMessage(input);
      setInput("");
    }
  };

  const handleSuggestion = (question: string) => {
    sendMessage(question);
    inputRef.current?.focus();
  };

  const suggestedQuestions = [
    t("q1"),
    t("q2"),
    t("q3"),
    t("q4"),
  ];

  return (
    <section id="chat" className="py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{t("heading")}</SectionHeading>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-muted leading-relaxed mb-6 text-center">
            {t("description")}
          </p>

          <div className="rounded-xl border border-border bg-surface overflow-hidden">
            {/* Messages area */}
            <div className="h-96 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <p className="text-sm text-muted mb-4">
                    {t("suggestedQuestions")}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center max-w-md">
                    {suggestedQuestions.map((q, i) => (
                      <button
                        key={i}
                        onClick={() => handleSuggestion(q)}
                        className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-muted hover:text-foreground hover:border-accent/50 transition-colors text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <ChatMessage key={i} role={msg.role} content={msg.content} />
              ))}

              {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center border border-border">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce [animation-delay:0ms]" />
                      <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce [animation-delay:150ms]" />
                      <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
                  <AlertCircle size={16} />
                  {error === "rate_limited" ? t("rateLimited") : t("errorMessage")}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <div className="border-t border-border p-3">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t("placeholder")}
                  disabled={isLoading}
                  className="flex-1 rounded-lg bg-background border border-border px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent disabled:opacity-50"
                />
                {messages.length > 0 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={clearChat}
                    title="Clear chat"
                  >
                    <Trash2 size={16} />
                  </Button>
                )}
                <Button type="submit" disabled={isLoading || !input.trim()}>
                  <Send size={16} />
                  <span className="ml-2 hidden sm:inline">{t("send")}</span>
                </Button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

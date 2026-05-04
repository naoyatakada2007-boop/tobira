"use client";

import { useState } from "react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

type Message = {
  role: "interviewer" | "candidate";
  content: string;
};

const STARTER_QUESTIONS = [
  "自己紹介をお願いします。",
  "なぜ日本で働きたいと思いましたか？",
  "学生時代に最も力を入れたことは何ですか？(ガクチカ)",
  "弊社を志望した理由を教えてください。",
];

export default function InterviewPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "interviewer",
      content:
        "안녕하세요. 일본 IT 기업 신규 채용 면접 시뮬레이션을 시작하겠습니다.\n\n面接を始めます。よろしくお願いします。\n\n自己紹介をお願いします。",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "candidate", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error("API call failed");

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "interviewer", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "interviewer",
          content:
            "죄송합니다. 일시적인 오류가 발생했습니다. ANTHROPIC_API_KEY가 설정되었는지 확인해 주세요.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Nav />
      <main>
        <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-2)]">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 py-12">
            <p className="text-xs tracking-widest uppercase text-[var(--color-warm)] mb-3">
              AI 모의면접 — 무료 체험
            </p>
            <h1 className="font-display text-4xl lg:text-5xl tracking-tight mb-4">
              일본 기업 면접을<br />
              <span className="italic">AI와 시뮬레이션.</span>
            </h1>
            <p className="text-[var(--color-ink-2)] leading-relaxed max-w-2xl">
              일본어로 답해도 좋고, 한국어로 답해도 좋습니다. AI가 답변을 분석하고
              문법·경어·일본 기업 문화에 맞는 피드백을 드립니다.
            </p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-6 lg:px-10 py-12">
          <div className="border border-[var(--color-line)] bg-[var(--color-paper)] mb-6">
            <div className="border-b border-[var(--color-line)] px-6 py-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[var(--color-warm)] animate-pulse" />
              <span className="text-sm font-medium">面接シミュレーション</span>
              <span className="ml-auto text-xs text-[var(--color-ink-3)] font-mono">
                IT 業界 · 新卒採用
              </span>
            </div>

            <div className="p-6 space-y-6 max-h-[600px] overflow-y-auto">
              {messages.map((msg, i) => (
                <MessageBubble key={i} message={msg} />
              ))}
              {loading && (
                <div className="text-sm text-[var(--color-ink-3)] italic flex items-center gap-2">
                  <span className="inline-flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-ink-3)] animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--color-ink-3)] animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--color-ink-3)] animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </span>
                  面接官が考えています...
                </div>
              )}
            </div>

            <div className="border-t border-[var(--color-line)] p-4">
              <div className="flex gap-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                      e.preventDefault();
                      handleSubmit();
                    }
                  }}
                  placeholder="日本語または한국어で答えてください... (Cmd+Enter で送信)"
                  rows={3}
                  className="flex-1 border border-[var(--color-line)] p-3 text-sm resize-none focus:outline-none focus:border-[var(--color-ink)] bg-[var(--color-paper)]"
                />
                <button
                  onClick={handleSubmit}
                  disabled={loading || !input.trim()}
                  className="bg-[var(--color-ink)] text-[var(--color-paper)] px-6 self-end py-3 text-sm font-medium hover:bg-[var(--color-accent)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  답변 보내기
                </button>
              </div>
            </div>
          </div>

          <div className="border border-[var(--color-line)] p-6 bg-[var(--color-paper-2)]">
            <p className="text-xs uppercase tracking-wider text-[var(--color-ink-3)] mb-3">
              질문 예시
            </p>
            <div className="flex flex-wrap gap-2">
              {STARTER_QUESTIONS.map((q) => (
                <span key={q} className="text-sm px-3 py-1.5 bg-[var(--color-paper)] border border-[var(--color-line)]">
                  {q}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function MessageBubble({ message }: { message: Message }) {
  if (message.role === "interviewer") {
    return (
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded-full bg-[var(--color-ink)] text-[var(--color-paper)] flex items-center justify-center text-xs font-display shrink-0">
          AI
        </div>
        <div className="flex-1">
          <p className="text-xs text-[var(--color-ink-3)] mb-1.5">面接官</p>
          <div className="text-[var(--color-ink-2)] leading-relaxed whitespace-pre-wrap">
            {message.content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 flex-row-reverse">
      <div className="w-8 h-8 rounded-full bg-[var(--color-warm-soft)] text-[var(--color-warm)] flex items-center justify-center text-xs font-medium shrink-0">
        나
      </div>
      <div className="flex-1 max-w-[80%]">
        <p className="text-xs text-[var(--color-ink-3)] mb-1.5 text-right">志願者</p>
        <div className="bg-[var(--color-paper-2)] p-4 text-[var(--color-ink-2)] leading-relaxed whitespace-pre-wrap">
          {message.content}
        </div>
      </div>
    </div>
  );
}

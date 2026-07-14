"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "ai";
  content: string;
}

const HOT_QUESTIONS = [
  "如何准备校招面试？",
  "考研应该从什么时候开始准备？",
  "创业需要具备什么能力？",
  "简历上的项目经历怎么写？",
  "大三暑假应该实习还是备考？",
];

export default function QAPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return;

    const userMsg: Message = { role: "user", content: content.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/v1/qa/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: content.trim() }),
      });
      const data = await res.json();
      const aiMsg: Message = { role: "ai", content: data.answer };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const errMsg: Message = { role: "ai", content: "抱歉，网络连接失败，请检查后端是否启动。" };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col p-8 max-w-4xl mx-auto">
      {/* 头部 */}
      <div className="mb-4 shrink-0">
        <h1 className="text-2xl font-bold" style={{ color: "#1a1a1a" }}>智能问答</h1>
        <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>
          向我提问，获取学习、就业、考研、创业等方面的专业建议
        </p>
      </div>

      {/* 快捷问题 */}
      {messages.length === 0 && (
        <div className="mb-4 flex flex-wrap gap-2 shrink-0">
          {HOT_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              className="rounded-full px-4 py-2 text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "#ffffff", border: "1px solid #e8e6e1", color: "#6b6760" }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* 聊天区 */}
      <div
        className="flex-1 overflow-y-auto rounded-2xl p-6 space-y-4"
        style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center">
            <span className="text-5xl" style={{ color: "#d4d0c8" }}>◇</span>
            <p className="mt-4 text-base font-medium" style={{ color: "#1a1a1a" }}>开始对话</p>
            <p className="mt-1 text-sm" style={{ color: "#a8a39a" }}>选择一个快捷问题或在下方输入框提问</p>
          </div>
        ) : (
          messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "text-white"
                    : ""
                }`}
                style={{
                  background: msg.role === "user" ? "#1a1a1a" : "#f5f4f0",
                  color: msg.role === "user" ? "#ffffff" : "#4a4742",
                }}
              >
                {msg.content}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-5 py-3" style={{ background: "#f5f4f0" }}>
              <div className="flex gap-1.5">
                <div className="h-2 w-2 animate-bounce rounded-full" style={{ background: "#d4d0c8", animationDelay: "0ms" }} />
                <div className="h-2 w-2 animate-bounce rounded-full" style={{ background: "#d4d0c8", animationDelay: "150ms" }} />
                <div className="h-2 w-2 animate-bounce rounded-full" style={{ background: "#d4d0c8", animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* 输入框 */}
      <div className="mt-4 flex gap-3 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="输入你的问题... (Enter 发送)"
          className="flex-1 rounded-xl px-5 py-3 text-sm outline-none transition-all"
          style={{ border: "1px solid #e8e6e1", background: "#ffffff", color: "#1a1a1a" }}
          disabled={loading}
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={loading || !input.trim()}
          className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-30"
          style={{ background: "#ff6a00" }}
        >
          发送
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { FiMessageSquare, FiX, FiSend } from "react-icons/fi";
import styles from "./ChatWidget.module.css";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const onSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input, id: Date.now().toString() };
    const newMessages = [...messages, userMessage];

    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "API returned an error");
      }

      const data = await res.json();
      setMessages((prev) => [...prev, {
        role: "assistant",
        content: data.text,
        id: "bot-" + Date.now()
      }]);

    } catch (err) {
      console.error("Chat Error:", err);
      setMessages((prev) => [...prev, {
        role: "assistant",
        content: "Sorry, something went wrong. Please try again!",
        id: "error-" + Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend(e);
    }
  };

  if (!mounted) return null;

  return (
    <>
      <button
        className={`${styles.fab} ${isOpen ? styles.hidden : ""}`}
        onClick={() => setIsOpen(true)}
        aria-label="Open Chat"
      >
        <FiMessageSquare size={22} />
      </button>

      <div className={`${styles.chatWindow} ${isOpen ? styles.open : ""}`}>
        <div className={styles.header}>
          <div className={styles.headerInfo}>
            <h3>AI Assistant ✦</h3>
            <span className={styles.status}>Online</span>
          </div>
          <button className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Close Chat">
            <FiX size={18} />
          </button>
        </div>

        <div className={styles.messagesContainer}>
          {messages.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={styles.emptyIcon}>👋</span>
              <p>Hi! I&apos;m your AI assistant.<br />Ask me anything!</p>
              <p className={styles.emptyHint}>Powered by Gemini 2.5 Flash</p>
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`${styles.messageWrapper} ${m.role === "user" ? styles.user : styles.bot}`}
              >
                <div className={styles.bubble}>{m.content}</div>
              </div>
            ))
          )}
          {isLoading && (
            <div className={`${styles.messageWrapper} ${styles.bot}`}>
              <div className={`${styles.bubble} ${styles.typingBubble}`}>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={onSend} className={styles.inputArea}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask me anything..."
            className={styles.input}
            disabled={isLoading}
            autoComplete="off"
          />
          <button
            type="submit"
            className={styles.sendBtn}
            disabled={isLoading || !input.trim()}
            aria-label="Send"
          >
            <FiSend size={16} />
          </button>
        </form>
      </div>
    </>
  );
}

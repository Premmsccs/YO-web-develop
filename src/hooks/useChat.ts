import { useState, useRef, useEffect, useCallback } from "react";
import { type Message } from "../types";
import { API_URL } from "../constants";

type ChatMode = "data" | "general";

function loadMessages(key: string): Message[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    return (JSON.parse(raw) as Message[]).filter((m) => m.role !== "typing");
  } catch {
    return [];
  }
}

function createSessionId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

function getOrCreateSession(storageKey: string, prefix: string): string {
  const existing = localStorage.getItem(storageKey);
  if (existing) return existing;
  const newId = createSessionId(prefix);
  localStorage.setItem(storageKey, newId);
  return newId;
}

export function useChat() {
  const [mode, setMode] = useState<ChatMode>("data");
  const [dataMessages, setDataMessages] = useState<Message[]>(() => loadMessages("va_messages_data"));
  const [generalMessages, setGeneralMessages] = useState<Message[]>(() => loadMessages("va_messages_general"));
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Stable session IDs — persisted in localStorage so they survive page refreshes
  const dataSessionId = useRef(getOrCreateSession("va_session_data", "data"));
  const generalSessionId = useRef(getOrCreateSession("va_session_general", "general"));

  const messages = mode === "data" ? dataMessages : generalMessages;
  const setMessages = mode === "data" ? setDataMessages : setGeneralMessages;
  const storageKey = mode === "data" ? "va_messages_data" : "va_messages_general";
  const sessionId = mode === "data" ? dataSessionId : generalSessionId;

  // On mount / mode-change: check if backend history exists for this session.
  // If not (e.g. server restarted) the backend will reload from disk automatically
  // when the next message is sent — no action needed here.
  useEffect(() => {
    const sid = sessionId.current;
    fetch(`${API_URL}/chat/history?sessionId=${encodeURIComponent(sid)}`)
      .then((r) => r.json())
      .then((data) => {
        if (typeof data.count === "number") {
          console.info(`[chat] Backend session "${sid}" has ${data.count} history turns.`);
        }
      })
      .catch(() => {/* silent — server may not be running yet */});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  // Persist messages to localStorage whenever they change
  useEffect(() => {
    try {
      const toSave = messages.filter((m) => m.role !== "typing");
      localStorage.setItem(storageKey, JSON.stringify(toSave));
    } catch { }
  }, [messages, storageKey]);

  // Reset input on mode change
  useEffect(() => { setInput(""); }, [mode]);

  const addMsg = useCallback((msg: Omit<Message, "id">) => {
    setMessages((prev) => [...prev, { id: Date.now() + Math.random(), ...msg } as Message]);
  }, [setMessages]);

  const doSend = useCallback(async (text?: string) => {
    const message = (text || input).trim();
    if (!message || loading) return;
    setInput("");
    setLoading(true);

    addMsg({ role: "user", text: message });
    addMsg({ role: "typing", text: "" });

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          sessionId: sessionId.current,
          mode,
        }),
      });
      const d = await res.json();
      setMessages((prev) => prev.filter((m) => m.role !== "typing"));

      if (d.error) {
        addMsg({
          role: "bot",
          text: d.response || d.error || "Something went wrong. Please try again.",
          data: [],
          rowCount: 0,
          intent: "CHAT",
          chart: null,
          exchangeRates: null,
        });
      } else {
        addMsg({
          role: "bot",
          text: d.response || d.insight || "No response received.",
          data: d.data || [],
          rowCount: d.rowCount ?? 0,
          intent: d.intent || null,
          chart: d.chart || null,
          exchangeRates: d.exchangeRates || null,
        });
      }
    } catch {
      setMessages((prev) => prev.filter((m) => m.role !== "typing"));
      const port = API_URL.split(":").pop() || "8000";
      addMsg({ role: "error", text: `Unable to connect. Make sure your server is running on port ${port}.` });
    } finally {
      setLoading(false);
    }
  }, [input, loading, mode, addMsg, sessionId, setMessages]);

  const doClear = useCallback(async () => {
    try {
      await fetch(`${API_URL}/chat/clear`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: sessionId.current }),
      });
    } catch { }
    setMessages([]);
    localStorage.removeItem(storageKey);
    // Create a fresh session ID so the next conversation starts clean
    const newId = createSessionId(mode);
    const key = mode === "data" ? "va_session_data" : "va_session_general";
    localStorage.setItem(key, newId);
    sessionId.current = newId;
  }, [mode, sessionId, setMessages, storageKey]);

  const doEditSubmit = useCallback((id: number, newText: string) => {
    setMessages((prev) => {
      const idx = prev.findIndex((m) => m.id === id);
      if (idx === -1) return prev;
      return prev.slice(0, idx);
    });
    setTimeout(() => doSend(newText), 10);
  }, [doSend, setMessages]);

  const hasMessages = messages.filter((m) => m.role !== "typing").length > 0;

  return {
    mode, setMode,
    messages, input, setInput, loading,
    doSend, doClear, doEditSubmit,
    hasMessages,
  };
}

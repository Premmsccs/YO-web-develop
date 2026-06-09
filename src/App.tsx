import { useRef, useEffect } from "react";
import { useChat } from "./hooks/useChat";
import { useTheme } from "./hooks/useTheme";
import { useState } from "react";
import { WheelRobotIcon, SendIcon, ExpandIcon, SunIcon, MoonIcon, CloseIcon } from "./components/Icons";
import { MessageComponent } from "./components/MessageComponent";
import "./App.css";

const DATA_QUICK_PROMPTS = [
  "prompt1", "prompt2", "prompt3", "prompt4", "prompt5",
];

const GENERAL_QUICK_PROMPTS = [
  "genPrompt1", "genPrompt2", "genPrompt3", "genPrompt4",
];

const ENGLISH_PROMPTS: Record<string, string> = {
  prompt1: "Top 10 customers by revenue",
  prompt2: "Revenue by country this year",
  prompt3: "Profit by transport mode",
  prompt4: "Monthly revenue trend",
  prompt5: "Unprofitable customers",
  genPrompt1: "Show today's currency exchange rates",
  genPrompt2: "What is the latest world news?",
  genPrompt3: "Translate 'Hello, how are you?' to Spanish",
  genPrompt4: "Draft a quick professional email",
};

export default function VirtualAI() {
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const { dark, toggleDark } = useTheme();
  const {
    mode, setMode,
    messages, input, setInput, loading,
    doSend, doClear, doEditSubmit,
    hasMessages,
  } = useChat();

  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  // Focus input on mode change
  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 80);
  }, [mode]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); doSend(); }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    if (taRef.current) {
      taRef.current.style.height = "auto";
      taRef.current.style.height = Math.min(taRef.current.scrollHeight, 120) + "px";
    }
  };

  const quickPrompts = mode === "data" ? DATA_QUICK_PROMPTS : GENERAL_QUICK_PROMPTS;

  return (
    <div id="wa-root" className={dark ? "dark" : "light"} dir="ltr">
      {open && <div id="ov" onClick={() => setOpen(false)} />}

      {!open && (
        <button id="fab" title="Open Virtual Intelligence" onClick={() => setOpen(true)}>
          <div className="fab-ring" /><div className="fab-ring fab-ring2" />
          <div className="fab-inner"><WheelRobotIcon size={34} spin /></div>
          <div className="fab-tooltip">
            <div className="fab-tt-name">Virtual Intelligence</div>
          </div>
        </button>
      )}

      {open && (
        <div id="ct" className={fullscreen ? "fs" : ""}>
          <div className="grid-deco" aria-hidden="true">
            {[16.6, 33.3, 50, 66.6, 83.3].map((p, i) => <div key={i} className="gl-v" style={{ left: `${p}%` }} />)}
            {[22, 44, 66, 88].map((p, i) => <div key={i} className="gl-h" style={{ top: `${p}%` }} />)}
          </div>

          {/* ── Header ── */}
          <div id="hdr">
            <div className="hl">
              <div className="hlogo"><WheelRobotIcon size={24} spin /></div>
              <div>
                <div className="htitle">Virtual Intelligence</div>
              </div>
            </div>

            {/* ── Mode Toggle (center) ── */}
            <div id="mode-toggle">
              <button
                id="toggle-data"
                className={`mode-toggle-btn ${mode === "data" ? "mode-toggle-active-data" : ""}`}
                onClick={() => setMode("data")}
              >
                <span className="mtb-icon">📊</span>
                <span className="mtb-label">Data Mode</span>
              </button>
              <button
                id="toggle-general"
                className={`mode-toggle-btn ${mode === "general" ? "mode-toggle-active-general" : ""}`}
                onClick={() => setMode("general")}
              >
                <span className="mtb-icon">💬</span>
                <span className="mtb-label">General Mode</span>
              </button>
            </div>

            <div className="hr">
              <button className="icon-btn" onClick={toggleDark}>{dark ? <SunIcon /> : <MoonIcon />}</button>
              <button className="icon-btn" onClick={() => setFullscreen((f) => !f)}><ExpandIcon /></button>
              <button className="text-btn" onClick={doClear}>Clear</button>
              <button className="icon-btn close-btn" onClick={() => setOpen(false)}><CloseIcon /></button>
            </div>
          </div>

          {/* ── Messages ── */}
          <div id="box" ref={boxRef}>
            {!hasMessages && (
              <div id="empty">
                <div className="e-logo">
                  {mode === "data"
                    ? <WheelRobotIcon size={36} spin />
                    : <span style={{ fontSize: 36 }}>💬</span>
                  }
                </div>
                <p className="etit">
                  {mode === "data" ? "Data Intelligence" : "General Assistant"}
                </p>
                <p className="esub">
                  {mode === "data"
                    ? "Ask about revenue, products, suppliers, routes, and more from your supply chain database."
                    : "Ask me anything — coding, writing, math, general knowledge, ideas, or casual conversation."}
                </p>
                <div className="chips">
                  {quickPrompts.map((key) => (
                    <button key={key} className="chip" onClick={() => doSend(ENGLISH_PROMPTS[key] || key)}>{ENGLISH_PROMPTS[key] || key}</button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((msg) => {
              if (msg.role === "rateLimit") return null;
              return <MessageComponent key={msg.id} msg={msg} dark={dark} onEditSubmit={doEditSubmit} />;
            })}
          </div>

          {/* ── Input Area ── */}
          <div id="ia">
            <div className="ir">
              <textarea
                id="msg"
                ref={(r) => { inputRef.current = r; taRef.current = r; }}
                rows={1}
                placeholder={
                  mode === "data"
                    ? "Ask about revenue, products, shipments, suppliers..."
                    : "Ask me anything — coding, writing, ideas, general questions..."
                }
                value={input}
                onChange={handleInput}
                onKeyDown={handleKey}
                autoComplete="off"
              />
              <button id="send" disabled={!input.trim() || loading} onClick={() => doSend()}><SendIcon /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

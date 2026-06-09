import { useState, memo, type FC } from "react";
import { type Message } from "../types";
import { WheelRobotIcon, CopyIcon, EditIcon } from "./Icons";
import { ChartWidget } from "./ChartWidget";
import { DataTable } from "./DataTable";
import { CurrencyCard } from "./CurrencyCard";
import { hlLine } from "../utils/highlighter";

interface MessageProps {
  msg: Message;
  dark: boolean;
  onEditSubmit?: (id: number, text: string) => void;
}

const renderFormattedText = (text: string, intent: string | null) => {
  const isGeneralChat = !intent || intent === "CHAT" || intent === "CLARIFY";
  if (!isGeneralChat) {
    const lines = text.split("\n").map((l) => l.trim()).filter((l) => l.length > 0);
    return lines.map((line, i) => (
      <span key={i} className="ib" dangerouslySetInnerHTML={{ __html: hlLine(line) }} />
    ));
  }

  const parts = text.split("```");
  return parts.map((part, index) => {
    const isCode = index % 2 === 1;
    if (isCode) {
      const lines = part.split("\n");
      let lang = "";
      let codeLines = lines;
      if (lines.length > 0 && /^[a-zA-Z0-9+#-]+$/.test(lines[0].trim())) {
        lang = lines[0].trim();
        codeLines = lines.slice(1);
      }
      const codeText = codeLines.join("\n").trim();
      return (
        <pre key={index} className="msg-code-block">
          {lang && <div className="code-lang">{lang}</div>}
          <code>{codeText}</code>
        </pre>
      );
    } else {
      const lines = part.split("\n");
      return lines.map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: "6px" }} />;
        const bulletMatch = line.match(/^(\s*[-*+]|\s*\d+\.)\s+(.*)/);
        if (bulletMatch) {
          const listContent = bulletMatch[2];
          return (
            <div key={i} className="msg-list-item">
              <span className="msg-list-bullet">•</span>
              <span dangerouslySetInnerHTML={{ __html: hlLine(listContent) }} />
            </div>
          );
        }
        return (
          <p key={i} className="msg-para" dangerouslySetInnerHTML={{ __html: hlLine(line) }} />
        );
      });
    }
  });
};

const MessageComponentInner: FC<MessageProps> = ({ msg, dark, onEditSubmit }) => {
  const [showTable, setShowTable] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editVal, setEditVal] = useState(msg.text);
  const hasData = (msg.data?.length ?? 0) > 0;
  const hasChart = !!(msg.chart?.type && msg.chart.type !== "none" && hasData);
  const showIntent = !!(msg.intent && msg.intent !== "CHAT" && msg.intent !== "CLARIFY");

  const handleCopy = () => {
    navigator.clipboard.writeText(msg.text).catch(() => {});
  };

  if (msg.role === "user") {
    if (isEditing) {
      return (
        <div className="mrow usr">
          <div className="mc" style={{ width: '100%', maxWidth: '600px' }}>
            <div className="buser" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <textarea 
                className="edit-ta"
                value={editVal} 
                onChange={e => setEditVal(e.target.value)}
                autoFocus
              />
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button className="tbtn" onClick={() => { setIsEditing(false); setEditVal(msg.text); }}>Cancel</button>
                <button className="tbtn" style={{ background: 'var(--gold-bg-subtle)', color: 'var(--gold)', borderColor: 'var(--gold)' }} onClick={() => { setIsEditing(false); onEditSubmit?.(msg.id, editVal); }}>Save & Submit</button>
              </div>
            </div>
          </div>
          <div className="av-wrap">
            <div className="yav">U</div>
          </div>
        </div>
      );
    }

    return (
      <div className="mrow usr">
        <div className="mc">
          <div className="buser">
            {msg.text}
            <div className="msg-actions">
              {onEditSubmit && (
                <button className="act-btn" onClick={() => setIsEditing(true)} title="Edit">
                  <EditIcon size={14} />
                </button>
              )}
              <button className="act-btn" onClick={handleCopy} title="Copy">
                <CopyIcon size={14} />
              </button>
            </div>
          </div>
        </div>
        <div className="av-wrap">
          <div className="yav">U</div>
        </div>
      </div>
    );
  }

  if (msg.role === "typing") {
    return (
      <div className="mrow bot-row">
        <div className="av-wrap">
          <div className="av">
            <WheelRobotIcon size={20} spin />
          </div>
        </div>
        <div className="typing-bub">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
        </div>
      </div>
    );
  }

  return (
    <div className="mrow bot-row">
      <div className="av-wrap">
        <div className="av">
          <WheelRobotIcon size={20} spin />
        </div>
      </div>
      <div className="mc">
        <div className={msg.role === "error" ? "berr" : "bbot"}>
          {renderFormattedText(msg.text, msg.intent)}
          <div className="msg-actions">
            <button className="act-btn" onClick={handleCopy} title="Copy">
              <CopyIcon size={14} />
            </button>
          </div>
        </div>
        {msg.exchangeRates && <CurrencyCard data={msg.exchangeRates} />}
        {hasChart && <ChartWidget chart={msg.chart} data={msg.data} dark={dark} />}
        {hasData && (
          <>
            <div className="meta">
              {(msg.rowCount ?? 0) > 0 && <span className="mpill">{(msg.rowCount ?? 0).toLocaleString()} rows</span>}
              {showIntent && <span className="ipill">{msg.intent}</span>}
              <button className="tbtn" onClick={() => setShowTable((v) => !v)}>
                {showTable ? "Hide table" : "View table"}
              </button>
            </div>
            {showTable && <DataTable data={msg.data} rowCount={msg.rowCount ?? 0} />}
          </>
        )}
      </div>
    </div>
  );
};

/**
 * Memo-wrapped so language/dark-mode/callback changes in App don't
 * unnecessarily re-render every message and its chart children.
 */
export const MessageComponent = memo(MessageComponentInner);

import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Code,
  BookOpen,
  Lightbulb,
  Copy,
  Check,
  MessageSquare,
  Trash2,
} from "lucide-react";
import API from "../../../src/api";
import "./dsabot.css";

function DsaBot({ code }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // ✅ FIX: safe default value
  const parseMessage = (text = "") => {
    const parts = [];
    let lastIndex = 0;
    const regex = /```(\w+)?\n?([\s\S]*?)```/g;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: "text",
          content: text.slice(lastIndex, match.index),
        });
      }
      parts.push({
        type: "code",
        language: match[1] || "plaintext",
        content: match[2].trim(),
      });
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      parts.push({ type: "text", content: text.slice(lastIndex) });
    }

    return parts;
  };

  const formatText = (text) =>
    text.split("\n").map((line, i) => {
      if (/^\*\*.*\*\*$/.test(line)) {
        return <h3 key={i}>{line.replace(/\*\*/g, "")}</h3>;
      }
      if (/^[0-9]+\./.test(line)) {
        return <li key={i}>{line.replace(/^[0-9]+\.\s*/, "")}</li>;
      }
      if (line.startsWith("- ")) {
        return <li key={i}>{line.slice(2)}</li>;
      }
      if (!line.trim()) return <br key={i} />;
      return <p key={i}>{line}</p>;
    });

  const copyToClipboard = (code, key) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(key);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const sendMessage = async () => {
  if (!input.trim() || loading) return;

  // Detect if user wants code analysis
  const wantsCodeReview = /(fix|debug|analyze|review|optimize|improve|my code|check code|resolve)/i.test(input);

  // Attach code ONLY if needed
  const finalMessage = wantsCodeReview && code?.trim()
    ? `${input}\n\nHere is my code:\n\`\`\`\n${code}\n\`\`\``
    : input;

  const userMsg = {
    sender: "user",
    text: finalMessage,
    timestamp: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  setMessages((prev) => [...prev, userMsg]);
  setInput("");
  setLoading(true);

  try {
    const { data } = await API.post("/api/chat", {
      message: finalMessage,
      conversationHistory: messages.map((m) => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: m.text,
      })),
    });

    setMessages((prev) => [
      ...prev,
      {
        sender: "agent",
        text: data?.reply || "No response received.",
        queryType: data?.queryType,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  } catch {
    setMessages((prev) => [
      ...prev,
      {
        sender: "agent",
        text: "Something went wrong. Please try again.",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  } finally {
    setLoading(false);
    inputRef.current?.focus();
  }
};


  const clearChat = () => setMessages([]);

  const getQueryIcon = (type) => {
    switch (type) {
      case "code_request":
        return <Code size={16} />;
      case "concept_definition":
        return <BookOpen size={16} />;
      case "problem_solving":
        return <Lightbulb size={16} />;
      default:
        return <MessageSquare size={16} />;
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        {messages.length > 0 && (
          <button onClick={clearChat}> Clear Chat</button>
        )}
        <h3 className="bot-logo">ALGO-bot</h3>
      </div>

      <div className="messages-area">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.sender}`}>
            {msg.sender === "agent" && msg.queryType && (
              <div className="query-type">
                {getQueryIcon(msg.queryType)}
                {msg.queryType}
              </div>
            )}

            {parseMessage(msg.text).map((part, idx) =>
              part.type === "code" ? (
                <pre key={idx}>
                  <button
                    onClick={() => copyToClipboard(part.content, `${i}-${idx}`)}
                  >
                    {copiedIndex === `${i}-${idx}` ? "Copied" : "Copy"}
                  </button>
                  <code>{part.content}</code>
                </pre>
              ) : (
                <div key={idx}>{formatText(part.content)}</div>
              ),
            )}
          </div>
        ))}

        {loading && <div className="message agent">Thinking...</div>}
        <div ref={messagesEndRef} />
      </div>

      <textarea
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
        placeholder="Ask about DSA, algorithms, or code…"
        disabled={loading}
      />

      <button onClick={sendMessage} disabled={loading}>
        <Send size={16} />
      </button>
    </div>
  );
}

export default DsaBot;

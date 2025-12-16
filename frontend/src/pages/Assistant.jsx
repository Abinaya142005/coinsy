import { useState } from "react";
import MainLayout from "../layout/MainLayout";

export default function Assistant() {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    alert("AI Assistant will process this message");
    setMessage("");
  };

  return (
    <MainLayout>
      <div style={{ maxWidth: "800px" }}>
        <div className="glass">
          <h2>AI Assistant</h2>

          <p style={{ color: "#cbd5e1", marginBottom: "16px" }}>
            Ask questions about savings, investments, or expense optimization.
            Responses are personalized based on your role and spending patterns.
          </p>

          {/* Chat Area */}
          <div
            style={{
              minHeight: "220px",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "12px",
              padding: "14px",
              marginBottom: "12px",
              color: "#94a3b8",
            }}
          >
            AI responses will appear here.
          </div>

          {/* Input */}
          <input
            className="input"
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button className="btn" onClick={handleSend}>
            Send
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

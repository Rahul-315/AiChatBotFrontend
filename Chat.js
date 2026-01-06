import React, { useState } from "react";
import api from "../api/axiosConfig";

const Chat = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    setChat((prev) => [...prev, { sender: "You", text: message }]);
    setLoading(true);

    try {
      const res = await api.post("/api/chat", { message });
      setChat((prev) => [...prev, { sender: "AI", text: res.data.aiReply }]);
    } catch {
      setChat((prev) => [...prev, { sender: "AI", text: "Error connecting AI server" }]);
    } finally {
      setLoading(false);
      setMessage("");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2>🤖 AI Chat</h2>
        <button style={styles.logout} onClick={logout}>Logout</button>
      </header>

      <div style={styles.chatBox}>
        {chat.map((msg, i) => (
          <div key={i} style={{ ...styles.message, alignSelf: msg.sender === "You" ? "flex-end" : "flex-start", background: msg.sender === "You" ? "#DCF8C6" : "#F1F0F0" }}>
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
        {loading && <div style={styles.loading}>AI is typing...</div>}
      </div>

      <div style={styles.inputBox}>
        <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message..." style={styles.input} onKeyDown={(e) => e.key === "Enter" && sendMessage()} />
        <button onClick={sendMessage} style={styles.button}>Send</button>
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: "600px", margin: "40px auto", display: "flex", flexDirection: "column", fontFamily: "Arial" },
  header: { display: "flex", justifyContent: "space-between", marginBottom: "10px" },
  logout: { padding: "5px 10px", borderRadius: "4px", border: "none", background: "#f87171", color: "white", cursor: "pointer" },
  chatBox: { height: "400px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px", border: "1px solid #ccc", padding: "10px", borderRadius: "8px", marginBottom: "10px" },
  message: { padding: "10px", borderRadius: "8px", maxWidth: "80%" },
  loading: { fontStyle: "italic", color: "gray" },
  inputBox: { display: "flex", gap: "10px" },
  input: { flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #ccc" },
  button: { padding: "10px 15px", borderRadius: "6px", border: "none", backgroundColor: "#4CAF50", color: "white", cursor: "pointer" }
};

export default Chat;

import React, { useState } from "react";

const ChatBot = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! I’m your Bank Assistant. Ask me about loans or deposits." },
  ]);
  const [input, setInput] = useState("");

  const responses = {
    "hii":" Hello! How can I assist you with your banking needs today?",
    "hello":" Hello! How can I assist you with your banking needs today?",
    "personal loan": "A personal loan is an unsecured loan you can use for various personal expenses, usually with fixed monthly payments.",
    "home loan": "A home loan helps you purchase or construct a house. Interest rates are generally lower than personal loans.",
    "apply for a loan": "You can apply for a loan online through our website or visit the nearest branch with your KYC documents.",
    "loan interest rate": "Interest rates depend on the loan type and your credit profile. For personal loans, rates start from 10.5% p.a.",
    "deposit": "A deposit is money you place into your bank account to earn interest over time.",
    "fixed deposit": "A fixed deposit (FD) allows you to deposit money for a fixed period at a higher interest rate than savings accounts.",
    "recurring deposit": "A recurring deposit (RD) lets you save a fixed amount every month for a chosen tenure and earn interest.",
    "deposit interest rate": "Current FD rates range from 6.5% to 7.5% p.a., depending on tenure and amount.",
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const lowerInput = input.toLowerCase();
    let botResponse = "Sorry, I’m not sure about that. Please ask about loans or deposits.";

    for (const key in responses) {
      if (lowerInput.includes(key)) {
        botResponse = responses[key];
        break;
      }
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);
    }, 500);

    setInput("");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>🏦 Bank ChatBot</h2>
      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.sender === "user" ? "#d1f7c4" : "#f0f0f0",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div style={styles.inputArea}>
        <input
          type="text"
          value={input}
          placeholder="Ask me about loans or deposits..."
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend} style={styles.button}>Send</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: "400px",
    margin: "30px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  header: { textAlign: "center", color: "#0077b6" },
  chatBox: {
    height: "350px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "10px",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "5px",
  },
  message: {
    padding: "8px 12px",
    borderRadius: "15px",
    maxWidth: "75%",
  },
  inputArea: { display: "flex", gap: "10px" },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 15px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#0077b6",
    color: "#fff",
    cursor: "pointer",
  },
};

export default ChatBot;

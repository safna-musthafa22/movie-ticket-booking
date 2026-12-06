import React, { useState, useRef, useEffect } from "react";


export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! 👋 Ask me anything about movies, shows, bookings." }
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      setMessages(prev => [...prev, { sender: "bot", text: getBotReply(input) }]);
    }, 500);

    setInput("");
  };

  const getBotReply = (msg) => {
    msg = msg.toLowerCase();
    if (msg.includes("movie")) return "🎬 Top movies: Inception, Interstellar, Avatar, The Matrix.";
    if (msg.includes("ticket")) return "🎟️ Ticket price is ₹200 per seat.";
    if (msg.includes("book")) return "📝 You can book seats from the Movies section.";
    if (msg.includes("refund")) return "💵 Refunds available only before show start time.";
    if (msg.includes("hi") || msg.includes("hello")) return "Hello! 😊 How can I help you today?";
    if (msg.includes("seat")) return "🪑 Seat selection allows choosing multiple seats with timing.";
    return "🤖 Sorry, I didn’t understand. Can you ask differently?";
  };

  return (
    <div className="chatbot-card">
      <div className="chatbot-header">
        <span>Movie Assistant</span>
      </div>

      <div className="chatbot-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-msg ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      <div className="chatbot-input">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./ChatBot.css";
import { FaRobot } from "react-icons/fa";

const QUICK_ACTIONS = [
  { id: "book", label: "Book Session" },
  { id: "offers", label: "View Offers" },
  { id: "food", label: "Food Menu" },
  { id: "tournaments", label: "Tournaments" },
  { id: "contact", label: "Contact Admin" },
];

function timestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: "Hi Gamer 👋 Welcome to Gaming Lounge! How can I help you today?", time: timestamp() }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const addMessage = (m) => setMessages(prev => [...prev, { ...m, id: Date.now(), time: timestamp() }]);

 const sendUserMessage = async (text) => {

  if (!text) return;

  addMessage({
    from: "user",
    text
  });

  setInput("");
  setIsTyping(true);

  try {

    const response = await axios.post(
      "http://localhost:8080/chatbot/message",
      {
        message: text
      }
    );
setIsTyping(false);
    addMessage({
      from: "bot",
      text: response.data.reply
    });

  } catch (error) {

    console.error(error);
setIsTyping(false);
    addMessage({
      from: "bot",
      text: "Unable to connect to Gaming Lounge Assistant."
    });
  }
};

const handleQuick = (id) => {

  const action =
    QUICK_ACTIONS.find(
      a => a.id === id
    );

  if (action) {
    sendUserMessage(action.label);
  }
};
  const handleSubmit = (e) => {
    e && e.preventDefault();
    sendUserMessage(input.trim());
  };

  return (
    <div className={`gl-chatbot ${open ? 'open' : ''}`}>
    <div
  className="gl-chatbot-fab"
  onClick={() => setOpen(o => !o)}
>
  <FaRobot />
</div>
      <div className="gl-chatbot-window" role="dialog" aria-hidden={!open}>
        <div className="gl-chatbot-header">
          <div>
            <div className="gl-chatbot-title">Gaming Lounge Assistant 🤖</div>
            <div className="gl-chatbot-sub">Ask me anything about the lounge</div>
          </div>
          <button className="gl-close" onClick={() => setOpen(false)}>×</button>
        </div>
        <div className="gl-chatbot-body" ref={listRef}>
          {messages.map(m => (
            <div key={m.id} className={`gl-msg ${m.from === 'user' ? 'user' : 'bot'}`}>
              <div className="gl-msg-bubble">{m.text}</div>
              <div className="gl-msg-time">{m.time}</div>
            </div>
          ))}
          {isTyping && (
  <div className="gl-msg bot">
    <div className="gl-typing">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
)}
        </div>
        <div className="gl-chatbot-quick">
          {QUICK_ACTIONS.map(a => (
            <button key={a.id} onClick={() => handleQuick(a.id)} className="gl-quick-btn">{a.label}</button>
          ))}
        </div>
        <form className="gl-chatbot-input" onSubmit={handleSubmit}>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaUserCircle } from "react-icons/fa";
import { FiSend } from "react-icons/fi";

const Bot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/bot/v1/message", { text: input });
      if (res.status === 200) {
        setMessages([
          ...messages,
          { text: input, sender: "user" },
          { text: res.data.botMessage, sender: "bot" },
        ]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }

    setInput("");
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">

      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full bg-black border-b border-blue-600 z-10 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-blue-500">EduGuide</h1>
          <FaUserCircle size={32} className="cursor-pointer text-blue-300 hover:text-blue-500 transition-colors" />
        </div>
      </header>

      {/* CHAT AREA */}
<main className="flex-1 pt-24 pb-28 px-4 overflow-y-auto">
  <div className="max-w-4xl mx-auto flex flex-col space-y-4">

    {messages.length === 0 ? (
      <div className="text-center mt-32 text-blue-300 text-xl animate-fade-in">
        Hi, I’m <span className="text-blue-500 font-semibold">EduGuide</span> 👋
        <br />
        Your Personal Education Loan Assistant
      </div>
    ) : (
      messages.map((msg, idx) => (
        <div
          key={idx}
          className={`max-w-[70%] px-4 py-3 rounded-2xl break-words shadow-md transition-all
            ${msg.sender === "user"
              ? "bg-gray-800 self-end text-white hover:bg-gray-700"
              : "bg-blue-600 self-start text-white hover:bg-blue-500"}
          `}
        >
          {msg.text}
        </div>
      ))
    )}

    {/* ← PASTE TYPING INDICATOR HERE */}
    {loading && (
      <div className="max-w-[70%] px-4 py-3 rounded-2xl bg-blue-400/30 self-start text-white animate-pulse">
        EduGuide is typing...
      </div>
    )}

    <div ref={messagesEndRef} />
  </div>
</main>


      {/* FOOTER / INPUT */}
      <footer className="fixed bottom-0 left-0 w-full bg-black border-t border-blue-600 shadow-inner">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <input
            type="text"
            placeholder="Ask anything about education loans..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-gray-900 text-white px-5 py-3 rounded-full outline-none border border-blue-500 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-all"
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-500 hover:bg-blue-600 p-3 rounded-full transition-colors shadow-lg"
          >
            <FiSend size={20} />
          </button>
        </div>
      </footer>

    </div>
  );
};

export default Bot;

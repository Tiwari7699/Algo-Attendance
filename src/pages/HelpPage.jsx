import React, { useState } from "react";
import { Send, Bot, User } from "lucide-react";

export default function HelpPage() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello 👋, I’m your Algo Assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [
      ...messages,
      { sender: "user", text: input },
      { sender: "bot", text: "Thanks for your query! Our support team will assist you shortly." },
    ];
    setMessages(newMessages);
    setInput("");
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* HEADER */}
      <div className="bg-green-600 text-white px-6 py-3 shadow-md flex items-center space-x-3">
        <Bot className="w-6 h-6" />
        <h2 className="text-lg font-semibold">Algo Assistant</h2>
      </div>

      {/* CHAT BODY */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`flex items-start space-x-2 max-w-[70%] ${
                msg.sender === "user" ? "flex-row-reverse space-x-reverse" : ""
              }`}
            >
              {msg.sender === "bot" ? (
                <Bot className="w-6 h-6 text-green-600 mt-1" />
              ) : (
                <User className="w-6 h-6 text-gray-500 mt-1" />
              )}
              <div
                className={`px-4 py-2 rounded-2xl text-sm ${
                  msg.sender === "user"
                    ? "bg-green-100 text-gray-800"
                    : "bg-white border border-gray-200 text-gray-700"
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* INPUT BAR */}
      <div className="border-t border-gray-300 bg-white px-4 py-3 flex items-center space-x-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
        />
        <button
          onClick={handleSend}
          className="bg-green-600 hover:bg-green-700 text-white rounded-full p-2 transition"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

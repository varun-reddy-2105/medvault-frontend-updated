// src/pages/patient/chat/Chat.jsx
import React, { useEffect, useState, useRef } from "react";
import DashboardLayout from "../../../components/ui/DashboardLayout";
import api from "../../../api/axios";
import { useParams } from "react-router-dom";
import { Send } from "lucide-react";

export default function Chat() {
  const { doctorId } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const chatEndRef = useRef(null);

  const loadDoctor = async () => {
    try {
      const res = await api.get("/api/patient/doctors");
      const found = res.data.find((d) => d.id.toString() === doctorId);
      setDoctor(found);
    } catch (err) {
      console.error("Load Doctor Error:", err);
    }
  };

  const loadMessages = () => {
    const chats = JSON.parse(localStorage.getItem("mv_chats") || "{}");
    setChat(chats[doctorId] || []);
  };

  const saveMessage = (msg) => {
    const chats = JSON.parse(localStorage.getItem("mv_chats") || "{}");

    if (!chats[doctorId]) chats[doctorId] = [];
    chats[doctorId].push(msg);

    localStorage.setItem("mv_chats", JSON.stringify(chats));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const msg = {
      sender: "patient",
      message,
      timestamp: new Date().toISOString(),
    };

    saveMessage(msg);
    setChat((prev) => [...prev, msg]);
    setMessage("");
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    loadDoctor();
    loadMessages();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  if (!doctor) return null;

  return (
    <DashboardLayout
      title={`Chat with ${doctor.fullName}`}
      subtitle="Discuss your medical concerns securely"
    >
      {/* CHAT AREA */}
      <div className="mt-6 bg-white rounded-xl shadow border flex flex-col h-[75vh]">

        {/* Messages */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === "patient" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-xl max-w-xs text-sm ${
                  msg.sender === "patient"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.message}
              </div>
            </div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        {/* Input */}
        <form
          onSubmit={sendMessage}
          className="p-4 border-t flex gap-3 items-center"
        >
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 border rounded-xl px-4 py-2 outline-none"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            type="submit"
            className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}

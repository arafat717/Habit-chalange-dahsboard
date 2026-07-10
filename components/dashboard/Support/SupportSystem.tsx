"use client";
import React, { useState } from "react";
import { Search, Send, Paperclip } from "lucide-react";

interface ChatUser {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  isActive?: boolean;
}

interface Message {
  id: number;
  text: string;
  time: string;
  isMe: boolean;
}

export default function SupportSystem() {
  // Mock Conversations List Data matching the design pattern
  const [users, setUsers] = useState<ChatUser[]>([
    {
      id: 1,
      name: "Dustin",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60",
      lastMessage: "I will face some problem",
      time: "07:59 pm",
      isActive: true,
    },
    {
      id: 2,
      name: "Jerome Bell",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60",
      lastMessage: "One user Cheated with me plea..",
      time: "9:31 am",
    },
    {
      id: 3,
      name: "Robert Fox",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60",
      lastMessage: "One user Cheated with me plea..",
      time: "9:31 am",
    },
    {
      id: 4,
      name: "Marvin McKinney",
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=60",
      lastMessage: "One user Cheated with me plea..",
      time: "9:31 am",
    },
    {
      id: 5,
      name: "Cody Fisher",
      avatar:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=60",
      lastMessage: "One user Cheated with me plea..",
      time: "9:31 am",
    },
    {
      id: 6,
      name: "Bessie Cooper",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60",
      lastMessage: "One user Cheated with me plea..",
      time: "9:31 am",
    },
    {
      id: 7,
      name: "Eleanor Pena",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=60",
      lastMessage: "One user Cheated with me plea..",
      time: "9:31 am",
    },
    {
      id: 8,
      name: "Wade Warren",
      avatar:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=60",
      lastMessage: "One user Cheated with me plea..",
      time: "9:31 am",
    },
    {
      id: 9,
      name: "Devon Lane",
      avatar:
        "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=100&auto=format&fit=crop&q=60",
      lastMessage: "One user Cheated with me plea..",
      time: "9:31 am",
    },
  ]);

  const [activeUser, setActiveUser] = useState<ChatUser>(users[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [typedMessage, setTypedMessage] = useState("");

  // Active Thread Message Feed History
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "I will face some problem", time: "07:59 pm", isMe: false },
    {
      id: 2,
      text: "Let me some time . I will take action",
      time: "05:51 am",
      isMe: true,
    },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    const newMsg: Message = {
      id: Date.now(),
      text: typedMessage,
      time: "Just Now",
      isMe: true,
    };

    setMessages([...messages, newMsg]);

    // Update last message in sidebar listing
    setUsers(
      users.map((u) =>
        u.id === activeUser.id
          ? { ...u, lastMessage: typedMessage, time: "Just Now" }
          : u,
      ),
    );
    setTypedMessage("");
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#0d0f12] text-[#f3f4f6] p-4 md:p-8 font-sans w-full block">
      <div className="w-full  mx-auto block">
        {/* Module Main Header Label */}
        <div className="mb-6 block w-full">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-white font-mono uppercase block">
            Support System
          </h1>
          <p className="text-sm text-gray-500 mt-1 block">
            Send real-time support to your mobile user base
          </p>
        </div>

        {/* Master Flex Workspace Panel Splitter */}
        <div className="flex flex-col md:flex-row gap-5 w-full h-[calc(100vh-180px)] min-h-[600px] items-stretch justify-start">
          {/* LEFT COLUMN: Sidebar Navigation Thread Stream */}
          <div className="bg-[#11141a] border border-gray-900/60 rounded-xl flex flex-col w-full md:w-[350px] shrink-0 overflow-hidden">
            {/* Search Box Input Wrapper */}
            <div className="p-4 border-b border-gray-900/60 w-full">
              <div className="relative w-full">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600 pointer-events-none">
                  <Search size={14} />
                </span>
                <input
                  type="text"
                  placeholder="Search message"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-[#161920] border border-gray-800 rounded-lg text-xs text-gray-300 placeholder-gray-600 focus:outline-none focus:border-amber-500/40 transition"
                />
              </div>
            </div>

            {/* Scrollable Conversation Stream Feed */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-900/30 pr-0.5">
              {filteredUsers.map((user) => {
                const isSelected = user.id === activeUser.id;
                return (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => {
                      setActiveUser(user);
                      // In real app, load respective thread history here
                    }}
                    className={`w-full flex items-start gap-3 p-4 text-left transition-colors relative outline-none ${
                      isSelected
                        ? "bg-[#1a1d26] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-amber-500"
                        : "hover:bg-[#14171f]"
                    }`}
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0 border border-gray-800"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline gap-2 mb-0.5">
                        <h3
                          className={`text-xs font-bold truncate ${isSelected ? "text-white" : "text-gray-300"}`}
                        >
                          {user.name}
                        </h3>
                        <span className="text-[10px] font-mono text-gray-600 shrink-0">
                          ✔ {user.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 truncate leading-normal">
                        {user.lastMessage}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Chat Console Workspace Frame */}
          <div className="bg-[#11141a] border border-gray-900/60 rounded-xl flex flex-col flex-1 overflow-hidden relative">
            {/* Header Identity Box banner */}
            <div className="px-6 py-4 border-b border-gray-900/60 flex items-center gap-3 bg-[#13161d] shrink-0">
              <div className="relative shrink-0">
                <img
                  src={activeUser.avatar}
                  alt={activeUser.name}
                  className="w-10 h-10 rounded-full object-cover border border-gray-800"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#13161d]" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white tracking-wide">
                  {activeUser.name}
                </h2>
                <span className="text-[10px] text-emerald-400 font-medium block">
                  Active now
                </span>
              </div>
            </div>

            {/* Rendered Interactive Chat Messages Thread Scroll */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#11141a]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-3 w-full max-w-xl ${msg.isMe ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                >
                  {/* Participant Avatar Icon */}
                  <img
                    src={
                      msg.isMe
                        ? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60"
                        : activeUser.avatar
                    }
                    alt="avatar"
                    className="w-8 h-8 rounded-full object-cover border border-gray-800 shrink-0"
                  />

                  {/* Bubble Container Block Layout */}
                  <div
                    className={`space-y-1 block ${msg.isMe ? "text-right" : "text-left"}`}
                  >
                    <div
                      className={`px-4 py-2.5 rounded-xl text-xs leading-relaxed inline-block max-w-full text-left ${
                        msg.isMe
                          ? "bg-[#2a2e3d] text-gray-200 rounded-br-none"
                          : "bg-[#1c202b] text-gray-300 rounded-bl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="block text-[9px] text-gray-600 font-mono tracking-normal">
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Box Action Form input Control Bar footer area */}
            <form
              onSubmit={handleSendMessage}
              className="p-4 border-t border-gray-900/60 bg-[#13161d] shrink-0 w-full"
            >
              <div className="relative flex items-center bg-[#161920] border border-gray-800 rounded-lg w-full px-4 py-2">
                {/* Accessory Attachment Paperclip Action Button Trigger */}
                <button
                  type="button"
                  className="text-gray-500 hover:text-gray-300 p-1.5 transition shrink-0"
                >
                  <Paperclip size={14} />
                </button>

                {/* Main Message Text Input Box */}
                <input
                  type="text"
                  placeholder="Type Messages"
                  value={typedMessage}
                  onChange={(e) => setTypedMessage(e.target.value)}
                  className="flex-1 min-w-0 bg-transparent text-xs text-gray-300 placeholder-gray-600 px-3 focus:outline-none py-1.5"
                />

                {/* Absolute Send Button Wrapper */}
                <button
                  type="submit"
                  disabled={!typedMessage.trim()}
                  className="inline-flex items-center justify-center p-2 bg-[#b88e2f] hover:bg-[#a47e26] disabled:bg-gray-800 disabled:text-gray-600 rounded-lg text-[#0d0f12] transition shrink-0 ml-2"
                >
                  <Send size={13} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

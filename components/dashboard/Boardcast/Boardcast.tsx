"use client";
import React, { useState } from "react";
import { Send, RotateCw, ChevronDown } from "lucide-react";

interface Broadcast {
  id: number;
  title: string;
  body: string;
  target: string;
  date: string;
}

export default function BroadcastStudio() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [target, setTarget] = useState("All User");
  const [isSending, setIsSending] = useState(false);

  // Mock data for recent broadcasts matching the image content
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>([
    {
      id: 1,
      title: "New Competition Season Starts!",
      body: "Join our Summer Fitness Challenge now.",
      target: "All Users",
      date: "Jun 14, 09:00",
    },
    {
      id: 2,
      title: "Welcome to Level 4 achievers",
      body: "Congratulations to everyone who hit Elite status!",
      target: "Level 4 Only",
      date: "Jun 14, 08:30",
    },
    {
      id: 3,
      title: "New Competition Season Starts!",
      body: "Join our Summer Fitness Challenge now.",
      target: "All Users",
      date: "Jun 14, 04:00",
    },
  ]);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;

    setIsSending(true);

    // Simulate sending delay
    setTimeout(() => {
      const newBroadcast: Broadcast = {
        id: Date.now(),
        title,
        body,
        target: target === "All User" ? "All Users" : target,
        date: "Just Now",
      };

      setBroadcasts([newBroadcast, ...broadcasts]);
      setTitle("");
      setBody("");
      setIsSending(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0d0f12] text-[#f3f4f6] p-6 md:p-10 font-sans">
      <div className="w-full mx-auto">
        {/* Top Header Section */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-white font-mono uppercase">
            Broadcast Studio
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Send real-time push notifications to your mobile user base
          </p>
        </div>

        {/* Responsive Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form (Point Rewards) */}
          <div className="lg:col-span-6 bg-[#11141a] border border-gray-900/60 rounded-xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              {/* Spinning decorative icon preserved per design specification */}
              <RotateCw
                size={18}
                className="text-amber-500/80 animate-spin [animation-duration:6s]"
              />
              <h2 className="text-lg font-bold tracking-wide text-white font-mono uppercase">
                Point Rewards
              </h2>
            </div>

            <form onSubmit={handleSendBroadcast} className="space-y-5">
              {/* Notification Title Input */}
              <div>
                <label className="block text-xs font-bold font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Notification Title
                </label>
                <input
                  type="text"
                  placeholder="Write here..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-[#161920] border border-gray-800 rounded-lg text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-amber-500/40 focus:ring-1 focus:ring-amber-500/40 transition"
                  required
                />
              </div>

              {/* Notification Body Textarea */}
              <div>
                <label className="block text-xs font-bold font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Notification Body
                </label>
                <textarea
                  rows={4}
                  placeholder="Write here..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full px-4 py-3 bg-[#161920] border border-gray-800 rounded-lg text-sm text-gray-300 placeholder-gray-600 resize-none focus:outline-none focus:border-amber-500/40 focus:ring-1 focus:ring-amber-500/40 transition"
                  required
                />
              </div>

              {/* Target Audience Dropdown */}
              <div>
                <label className="block text-xs font-bold font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Target Audience
                </label>
                <div className="relative">
                  <select
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full appearance-none px-4 py-3 bg-[#161920] border border-gray-800 rounded-lg text-sm text-gray-400 cursor-pointer focus:outline-none focus:border-amber-500/40"
                  >
                    <option value="All User">All User</option>
                    <option value="Level 4 Only">Level 4 Only</option>
                    <option value="Level 9 Only">Level 9 Only</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                  />
                </div>
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#b88e2f] hover:bg-[#a47e26] disabled:bg-amber-800/40 disabled:text-gray-500 rounded-full text-sm font-bold text-[#0d0f12] uppercase tracking-wider transition-colors duration-200 active:scale-[0.99]"
              >
                <Send
                  size={15}
                  className={`${isSending ? "animate-ping" : ""}`}
                />
                {isSending ? "Sending..." : "Send Broadcast Now"}
              </button>
            </form>
          </div>

          {/* Right Column: Recent Activity Feed */}
          <div className="lg:col-span-6 bg-[#11141a] border border-gray-900/60 rounded-xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <RotateCw
                size={18}
                className="text-amber-500/80 animate-spin [animation-duration:12s]"
              />
              <h2 className="text-lg font-bold tracking-wide text-white font-mono uppercase">
                Recent Broadcasts
              </h2>
            </div>

            {/* List Containers */}
            <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-800">
              {broadcasts.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-[#14181f]/70 border border-gray-900/40 rounded-lg space-y-2 hover:border-gray-800/80 transition"
                >
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-sm font-bold text-gray-200 tracking-wide">
                      {item.title}
                    </h3>
                    <span className="text-2xs text-gray-600 whitespace-nowrap font-mono mt-0.5">
                      {item.date}
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed">
                    {item.body}
                  </p>

                  <div className="pt-1">
                    <span className="inline-block px-2 py-0.5 bg-amber-950/30 border border-amber-900/40 rounded text-[10px] font-bold font-mono tracking-wide text-amber-500/90">
                      {item.target}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

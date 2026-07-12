import React, { useState, useRef, useEffect } from "react";
import { UserProfile, ChatMessage } from "../types";
import { Send, RefreshCw, Compass, HeartPulse, BrainCircuit, Sparkles, AlertCircle } from "lucide-react";

interface AICoachProps {
  profile: UserProfile;
  chatHistory: ChatMessage[];
  onSendMessage: (msg: string) => Promise<void>;
  onClearHistory: () => void;
  loading: boolean;
}

export default function AICoach({
  profile,
  chatHistory,
  onSendMessage,
  onClearHistory,
  loading,
}: AICoachProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fastQueries = [
    "Give me a 5-minute mobility flow",
    "How can I hit my protein goal today?",
    "Workout tweaks for recovery",
    "Suggest a sleep wind-down routine",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSendMessage(input.trim());
    setInput("");
  };

  const handleQueryClick = (query: string) => {
    if (loading) return;
    onSendMessage(query);
  };

  return (
    <div className="glass-card h-[540px] flex flex-col justify-between relative overflow-hidden">
      
      {/* Header Panel */}
      <div className="p-4 bg-gradient-to-r from-emerald-500/20 to-teal-600/5 border-b border-white/10 text-white flex justify-between items-center flex-shrink-0">
        <div className="flex gap-3 items-center">
          <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white relative">
            <BrainCircuit className="w-5 h-5 text-emerald-400" />
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900"></span>
          </div>
          <div>
            <h4 className="font-bold text-sm tracking-tight text-white">AI Coach Aura</h4>
            <span className="text-[10px] text-emerald-300 font-semibold uppercase tracking-widest">Active Smart Trainer</span>
          </div>
        </div>

        <button
          onClick={onClearHistory}
          className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-all cursor-pointer"
          title="Clear Conversation History"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Messages Log */}
      <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-white/5">
        
        {chatHistory.length === 0 && (
          <div className="text-center py-8 space-y-4 max-w-xs mx-auto mt-6">
            <Sparkles className="w-10 h-10 text-emerald-400 mx-auto animate-pulse" />
            <div className="space-y-1">
              <h5 className="font-bold text-white text-sm">Personal Wellness Advisor</h5>
              <p className="text-xs text-slate-300 leading-relaxed">
                Hey {profile.name}! I'm Aura, your AI companion. Ask me any questions about mobility programs, macros, sleep cycles, or training routines!
              </p>
            </div>
          </div>
        )}

        {chatHistory.map((m) => {
          const isUser = m.sender === "user";
          return (
            <div
              key={m.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"} items-end gap-2`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <BrainCircuit className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed font-semibold whitespace-pre-wrap ${
                  isUser
                    ? "bg-emerald-400 text-slate-950 rounded-br-none font-bold"
                    : "bg-white/5 text-slate-100 border border-white/10 rounded-bl-none"
                }`}
              >
                {m.text}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-start items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl rounded-bl-none flex gap-1.5 items-center">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Footer controls: Fast Queries and Chat Form */}
      <div className="p-4 border-t border-white/10 flex-shrink-0 bg-transparent space-y-3">
        
        {chatHistory.length === 0 && (
          <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full">
            {fastQueries.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleQueryClick(q)}
                className="flex-shrink-0 px-3 py-1.5 border border-white/10 bg-white/5 hover:border-emerald-400/50 hover:bg-emerald-400/10 rounded-xl text-[10px] font-bold text-slate-300 transition-all cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder="Type your question or request (e.g., core routine)..."
            className="flex-grow px-4 py-3 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white/10 transition-all"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-3 bg-emerald-400 hover:bg-emerald-500 disabled:bg-emerald-400/50 text-slate-950 font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
}

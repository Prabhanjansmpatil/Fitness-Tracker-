import React, { useState } from "react";
import { Badge, Challenge, Streak } from "../types";
import { Award, CheckCircle2, Trophy, Flame } from "lucide-react";

interface ChallengesProps {
  badges: Badge[];
  challenges: Challenge[];
  streak: Streak;
  onJoinChallenge: (id: string) => void;
}

export default function Challenges({
  badges,
  challenges,
  streak,
  onJoinChallenge,
}: ChallengesProps) {
  const [activeTab, setActiveTab] = useState<"challenges" | "badges">("challenges");

  return (
    <div className="space-y-6">
      
      {/* Streak Dashboard Summary */}
      <div className="glass-card bg-gradient-to-r from-amber-500/20 to-orange-600/20 text-white rounded-3xl p-6 border border-amber-500/30 flex justify-between items-center relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
          <Trophy className="w-44 h-44 text-amber-500" />
        </div>

        <div className="space-y-1 relative z-10">
          <span className="text-[10px] text-amber-300 uppercase tracking-widest font-bold">Streak Counter</span>
          <h3 className="text-2xl font-black">Daily Streak Consistency</h3>
          <p className="text-xs text-slate-300">Log your workouts and hydration daily to advance your streak!</p>
        </div>

        <div className="text-center z-10 flex flex-col items-center gap-1">
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-center text-amber-400 relative">
            <Flame className="w-8 h-8 fill-current animate-pulse" />
          </div>
          <strong className="block text-2xl font-black tracking-tight text-white">{streak.currentStreak} Days</strong>
          <span className="text-[9px] uppercase font-bold text-amber-300">Longest: {streak.longestStreak}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        <button
          onClick={() => setActiveTab("challenges")}
          className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === "challenges"
              ? "border-emerald-400 text-emerald-300"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          Active Challenges
        </button>
        <button
          onClick={() => setActiveTab("badges")}
          className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === "badges"
              ? "border-emerald-400 text-emerald-300"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          Achievements & Badges
        </button>
      </div>

      {/* Challenges Tab Content */}
      {activeTab === "challenges" && (
        <div className="space-y-4">
          {challenges.map((c) => {
            const percent = Math.min(100, Math.round((c.currentValue / c.target) * 100));
            return (
              <div
                key={c.id}
                className="glass-card rounded-3xl p-5 border border-white/10 flex flex-col sm:flex-row justify-between sm:items-center gap-4"
              >
                <div className="space-y-3 flex-grow">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full">
                      {c.type}
                    </span>
                    <h4 className="font-bold text-white text-sm mt-1.5">{c.name}</h4>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {c.description}
                    </p>
                  </div>

                  {c.joined && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                        <span>Progress: {c.currentValue} / {c.target}</span>
                        <span>{percent}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${percent}%` }}></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex-shrink-0">
                  {c.completed ? (
                    <div className="flex items-center gap-1.5 text-emerald-300 font-bold text-xs bg-emerald-400/10 border border-emerald-400/20 px-4 py-2 rounded-xl">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Completed
                    </div>
                  ) : c.joined ? (
                    <div className="text-center px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-semibold text-slate-300">
                      In Progress
                    </div>
                  ) : (
                    <button
                      onClick={() => onJoinChallenge(c.id)}
                      className="px-5 py-2.5 glass-btn-primary rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer"
                    >
                      Join Challenge
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Badges Tab Content */}
      {activeTab === "badges" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {badges.map((b) => {
            const isUnlocked = !!b.unlockedAt;
            return (
              <div
                key={b.id}
                className={`p-4 glass-card rounded-3xl border text-center flex flex-col items-center justify-between transition-all ${
                  isUnlocked
                    ? "border-emerald-500/20"
                    : "border-white/10 opacity-45"
                }`}
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center ${
                    isUnlocked
                      ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"
                      : "bg-white/5 text-slate-500 border border-white/5"
                  }`}>
                    <Award className="w-6 h-6" />
                  </div>

                  <div>
                    <h4 className="font-bold text-xs text-white leading-tight">{b.name}</h4>
                    <p className="text-[10px] text-slate-300 leading-snug mt-1 max-w-[120px] mx-auto">
                      {b.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-white/10 w-full">
                  {isUnlocked ? (
                    <span className="text-[9px] font-extrabold text-emerald-300 uppercase tracking-widest">
                      Unlocked
                    </span>
                  ) : (
                    <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest">
                      Locked
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

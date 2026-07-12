import React, { useState } from "react";
import { SleepLog } from "../types";
import { Moon, Sun, Star, HeartPulse } from "lucide-react";

interface SleepTrackerProps {
  sleepLogs: SleepLog[];
  onLogSleep: (log: SleepLog) => void;
}

export default function SleepTracker({ sleepLogs, onLogSleep }: SleepTrackerProps) {
  const [bedtime, setBedtime] = useState("22:30");
  const [waketime, setWaketime] = useState("06:30");
  const [quality, setQuality] = useState(4);
  const [notes, setNotes] = useState("");
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const calculateDuration = (bed: string, wake: string): number => {
    const [bedH, bedM] = bed.split(":").map(Number);
    const [wakeH, wakeM] = wake.split(":").map(Number);

    let bedMin = bedH * 60 + bedM;
    let wakeMin = wakeH * 60 + wakeM;

    if (wakeMin < bedMin) {
      // Crosses midnight
      wakeMin += 24 * 60;
    }

    return parseFloat(((wakeMin - bedMin) / 60).toFixed(1));
  };

  const handleLog = (e: React.FormEvent) => {
    e.preventDefault();
    const duration = calculateDuration(bedtime, waketime);

    const newLog: SleepLog = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split("T")[0],
      duration,
      quality,
      bedtime,
      waketime,
      notes: notes.trim(),
    };

    onLogSleep(newLog);
    setNotes("");
    setSuccessMsg(`Sleep logged: ${duration} hours total duration. Quality rating: ${quality}/5.`);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 5000);
  };

  const latestSleep = sleepLogs[sleepLogs.length - 1];

  return (
    <div className="space-y-6">
      
      {/* Calm Visual Header Card */}
      <div className="glass-card bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-indigo-900/40 text-slate-100 rounded-3xl p-6 border border-white/10 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
          <Moon className="w-56 h-56 text-indigo-300" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest">Recovery Engine</span>
              <h3 className="text-xl font-bold tracking-tight">Sleep & Neural Recovery</h3>
            </div>
            <Moon className="w-6 h-6 text-indigo-300 animate-pulse" />
          </div>

          {latestSleep ? (
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <span className="block text-[9px] uppercase font-bold text-indigo-200">Last Duration</span>
                <strong className="text-2xl font-black text-white">{latestSleep.duration} hrs</strong>
                <span className="block text-[10px] text-indigo-300 mt-1">Bedtime: {latestSleep.bedtime}</span>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <span className="block text-[9px] uppercase font-bold text-indigo-200">Sleep Quality</span>
                <strong className="text-2xl font-black text-white flex items-center gap-1">
                  {latestSleep.quality} <Star className="w-5 h-5 text-amber-300 fill-current" />
                </strong>
                <span className="block text-[10px] text-indigo-300 mt-1">Waketime: {latestSleep.waketime}</span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-indigo-200 leading-relaxed max-w-sm">
              Logging sleep metrics is highly critical for monitoring full-body neural recovery, heart-rate variability, and endocrine release.
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Log Sleep Form */}
        <div className="glass-card p-6 border border-white/10 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Moon className="w-4 h-4 text-indigo-300" /> Log Rest Details
          </h4>

          {successMsg && (
            <div className="p-3 bg-emerald-450/15 border border-emerald-450/20 text-emerald-350 rounded-xl text-xs font-semibold animate-pulse">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleLog} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-semibold text-slate-400 flex items-center gap-1">
                  <Moon className="w-3.5 h-3.5" /> Bedtime
                </label>
                <input
                  type="time"
                  value={bedtime}
                  onChange={(e) => setBedtime(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-semibold text-slate-400 flex items-center gap-1">
                  <Sun className="w-3.5 h-3.5" /> Waketime
                </label>
                <input
                  type="time"
                  value={waketime}
                  onChange={(e) => setWaketime(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-semibold text-slate-400 block">Sleep Quality Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setQuality(star)}
                    className="p-1 cursor-pointer transition-all hover:scale-110"
                  >
                    <Star
                      className={`w-6 h-6 transition-colors ${
                        star <= quality
                          ? "text-amber-300 fill-current"
                          : "text-white/10 fill-transparent hover:text-white/35"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-semibold text-slate-400">Sleep Notes</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Woke up refreshed, no midnight awakenings"
                className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 mt-2 glass-btn-primary rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Save Nightly Log
            </button>
          </form>
        </div>

        {/* Sleep Insights and trends */}
        <div className="space-y-4">
          
          <div className="glass-card p-4 border border-white/10 flex gap-3 text-indigo-250">
            <HeartPulse className="text-indigo-300 w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-white">Autonomic Recovery</h5>
              <p className="text-[10px] text-slate-300 leading-relaxed mt-0.5">
                Sleeping at least 7.5 hours allows your body to complete 5 complete REM and deep sleep cycles, reducing cortisol build-ups.
              </p>
            </div>
          </div>

          <div className="glass-card p-5 border border-white/10 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Past Sleep Cycles</h4>
            {sleepLogs.length === 0 ? (
              <p className="text-xs text-slate-300 italic">No past logs stored. Log rest above!</p>
            ) : (
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {sleepLogs.slice(-3).reverse().map((log) => (
                  <div key={log.id} className="p-3 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block">{log.date}</span>
                      <strong className="text-xs text-white">{log.duration} hours asleep</strong>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: log.quality }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-amber-300 fill-current" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}

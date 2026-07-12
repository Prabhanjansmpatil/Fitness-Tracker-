import React, { useState } from "react";
import { WaterLog } from "../types";
import { Droplets, Plus, Trash2, Bell, RefreshCw, Zap } from "lucide-react";

interface HydrationTrackerProps {
  waterLogs: WaterLog[];
  onLogWater: (amount: number) => void;
  onRemoveWater: (id: string) => void;
  dailyGoal: number; // in mL
}

export default function HydrationTracker({
  waterLogs,
  onLogWater,
  onRemoveWater,
  dailyGoal,
}: HydrationTrackerProps) {
  const [customAmount, setCustomAmount] = useState(250);
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  const todayStr = new Date().toISOString().split("T")[0];
  const todayLogs = waterLogs.filter((w) => w.date === todayStr);
  const totalWater = todayLogs.reduce((sum, w) => sum + w.amount, 0);
  const percent = Math.min(100, Math.round((totalWater / dailyGoal) * 100));

  const handleQuickAdd = (amt: number) => {
    onLogWater(amt);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customAmount <= 0) return;
    onLogWater(customAmount);
  };

  return (
    <div className="space-y-6">
      
      {/* Hydration Circular Progress Visual */}
      <div className="glass-card p-6 border border-white/10 flex flex-col items-center justify-center space-y-4">
        
        {/* Animated Fluid Glass Ring */}
        <div className="relative w-44 h-44 rounded-full border-4 border-white/15 flex items-center justify-center overflow-hidden">
          
          {/* Simulated Wave Background */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-blue-500/20 transition-all duration-500"
            style={{ height: `${percent}%` }}
          ></div>

          <div className="text-center z-10 space-y-1">
            <Droplets className="w-10 h-10 text-blue-400 mx-auto animate-bounce" />
            <strong className="block text-3xl font-black text-white">{(totalWater / 1000).toFixed(2)} L</strong>
            <span className="text-xs text-slate-300">Target: {(dailyGoal / 1000).toFixed(1)} L</span>
          </div>

          <div className="absolute top-2 right-2 text-xs font-bold text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
            {percent}%
          </div>
        </div>

        <div className="text-center space-y-1">
          <h4 className="font-bold text-white text-sm">Hydration Progress</h4>
          <p className="text-xs text-slate-300">Water is the absolute core of cellular hydration and continuous fat oxidation.</p>
        </div>
      </div>

      {/* Quick Add Presets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="glass-card p-6 border border-white/10 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Quick-Add Presets</h4>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => handleQuickAdd(250)}
              className="p-4 rounded-2xl border border-white/10 hover:border-blue-400/50 hover:bg-blue-400/10 bg-white/5 text-center space-y-2 transition-all cursor-pointer flex flex-col items-center"
            >
              <div className="text-blue-300 font-bold text-lg">250</div>
              <span className="text-[10px] text-slate-400 font-semibold">Glass</span>
            </button>

            <button
              onClick={() => handleQuickAdd(500)}
              className="p-4 rounded-2xl border border-white/10 hover:border-blue-400/50 hover:bg-blue-400/10 bg-white/5 text-center space-y-2 transition-all cursor-pointer flex flex-col items-center"
            >
              <div className="text-blue-300 font-bold text-lg">500</div>
              <span className="text-[10px] text-slate-400 font-semibold">Bottle</span>
            </button>

            <button
              onClick={() => handleQuickAdd(750)}
              className="p-4 rounded-2xl border border-white/10 hover:border-blue-400/50 hover:bg-blue-400/10 bg-white/5 text-center space-y-2 transition-all cursor-pointer flex flex-col items-center"
            >
              <div className="text-blue-300 font-bold text-lg">750</div>
              <span className="text-[10px] text-slate-400 font-semibold">Flask</span>
            </button>
          </div>

          <form onSubmit={handleCustomSubmit} className="flex gap-2">
            <input
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(Math.max(1, parseInt(e.target.value) || 250))}
              placeholder="Custom mL"
              className="flex-grow px-4 py-3 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/10 transition-all"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-blue-500/80 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Log Water
            </button>
          </form>
        </div>

        {/* Reminders & History */}
        <div className="space-y-4">
          
          {/* Hydration Smart Alert */}
          <div className="glass-card p-4 border border-white/10 flex items-center justify-between">
            <div className="flex gap-3">
              <Bell className="text-blue-400 w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-white">Hydration Reminders</h5>
                <p className="text-[10px] text-slate-300">Receive smart alerts every 2 hours to maintain water levels.</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={alertsEnabled}
              onChange={(e) => setAlertsEnabled(e.target.checked)}
              className="w-4 h-4 text-blue-450 bg-slate-900 border-white/10 rounded focus:ring-blue-450"
            />
          </div>

          {/* Today's Water Logs */}
          <div className="glass-card p-5 border border-white/10 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Intake Log</h4>
            {todayLogs.length === 0 ? (
              <p className="text-xs text-slate-300 italic">No water logs saved today yet.</p>
            ) : (
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {todayLogs.map((log) => (
                  <div key={log.id} className="p-3 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg"><Zap className="w-3.5 h-3.5" /></div>
                      <span className="text-xs font-semibold text-slate-200">{log.amount} mL logged</span>
                    </div>
                    <button
                      onClick={() => onRemoveWater(log.id)}
                      className="text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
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

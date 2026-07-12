import React from "react";
import { Check, Crown } from "lucide-react";

interface PremiumPromoProps {
  onUpgrade: () => void;
  isPremium: boolean;
}

export default function PremiumPromo({ onUpgrade, isPremium }: PremiumPromoProps) {
  const premiumFeatures = [
    { title: "Personal AI Coach Aura", desc: "Unlock full-unlimited server-side chats for tailored advice, recovery tips, and custom programs." },
    { title: "Advanced Fitness Analytics", desc: "Unlock beautiful interactive SVG charts covering long-term sleep variability, and calorie trends." },
    { title: "Dynamic Macro Planning", desc: "Gain deep pattern insights and customized daily daily carbohydrate, protein, and lipid targets." },
    { title: "Continuous Wearable Integration", desc: "Automatically sync bio-metrics and steps in real-time from active smartwatches." },
    { title: "Elite Group Challenges", desc: "Gain access to high-reward leaderboards and exclusive golden consistency achievements." },
  ];

  return (
    <div className="space-y-6">
      
      {/* Banner Card */}
      <div className="glass-card bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-indigo-900/40 text-white rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden border border-indigo-500/30">
        <div className="absolute top-0 right-0 p-6 opacity-5">
          <Crown className="w-48 h-48 text-indigo-300" />
        </div>

        <div className="relative z-10 max-w-lg mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-900 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
            <Crown className="w-3.5 h-3.5 fill-current" /> Aura Premium
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
            Unlock Your Peak Physical Potential
          </h2>
          
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Gain unlimited access to personal AI Coaching, custom workout modifications, macro balancing advice, and granular wearable sensor syncing.
          </p>

          <div className="pt-4">
            {isPremium ? (
              <div className="inline-flex items-center gap-1.5 px-6 py-3 bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 font-bold text-sm rounded-xl shadow-lg">
                <Check className="w-5 h-5 text-emerald-400" /> You Are An Active Aura Pro
              </div>
            ) : (
              <button
                onClick={onUpgrade}
                className="px-8 py-3.5 bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 text-slate-950 font-black text-sm rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                Activate Aura Premium Trial
              </button>
            )}
            <span className="block text-[10px] text-slate-400 mt-3 font-medium">Then $9.99/mo. Cancel anytime with a single click.</span>
          </div>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="glass-card p-6 border border-white/10 space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Compare the Tiers</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {premiumFeatures.map((f, idx) => (
            <div key={idx} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex gap-3">
              <div className="p-1.5 bg-amber-400/15 text-amber-300 border border-amber-400/20 rounded-xl h-fit">
                <Check className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white">{f.title}</h4>
                <p className="text-[10px] text-slate-300 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

import React, { useState } from "react";
import { UserProfile, WearableDevice } from "../types";
import { Watch, Bell, Shield, Download, Trash2, RefreshCw } from "lucide-react";

interface SettingsProps {
  profile: UserProfile;
  devices: WearableDevice[];
  onUpdateProfile: (p: Partial<UserProfile>) => void;
  onSyncDevice: (id: string) => void;
  onClearData: () => void;
}

export default function Settings({
  profile,
  devices,
  onUpdateProfile,
  onSyncDevice,
  onClearData,
}: SettingsProps) {
  const [name, setName] = useState(profile.name);
  const [weight, setWeight] = useState(profile.weight);
  const [height, setHeight] = useState(profile.height);
  const [age, setAge] = useState(profile.age);
  const [syncingMap, setSyncingMap] = useState<Record<string, boolean>>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name,
      weight,
      height,
      age,
    });
    setSuccessMsg("Profile configurations saved successfully!");
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const triggerSync = (id: string) => {
    setSyncingMap({ ...syncingMap, [id]: true });
    setTimeout(() => {
      setSyncingMap({ ...syncingMap, [id]: false });
      onSyncDevice(id);
      setSuccessMsg("Wearable biosensors synchronized successfully!");
      setTimeout(() => setSuccessMsg(null), 4000);
    }, 1500);
  };

  const handleExportData = () => {
    const dataToExport = {
      profile,
      devices,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Aura_Fitness_Export_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    setSuccessMsg("Your complete health ledger has been compiled and downloaded!");
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  return (
    <div className="space-y-6">

      {successMsg && (
        <div className="p-3.5 bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 rounded-2xl text-xs font-bold text-center animate-pulse">
          {successMsg}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Profile Settings Form */}
        <div className="glass-card p-6 border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-base">Modify Personal Profile</h3>
          <p className="text-xs text-slate-300">Updates will instantly recalibrate your BMR, target hydration levels, and exercise plans.</p>

          <form onSubmit={handleProfileSave} className="space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-semibold text-slate-400">Profile Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-semibold text-slate-400">Age (yrs)</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Math.max(1, parseInt(e.target.value) || 25))}
                  className="w-full px-3 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-semibold text-slate-400">Weight (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Math.max(10, parseInt(e.target.value) || 70))}
                  className="w-full px-3 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-semibold text-slate-400">Height (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Math.max(50, parseInt(e.target.value) || 170))}
                  className="w-full px-3 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 mt-1 glass-btn-primary rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Update Profile Info
            </button>
          </form>
        </div>

        {/* Wearable smartwatch integration */}
        <div className="glass-card p-6 border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-base">Connected Wearable Sync</h3>
          <p className="text-xs text-slate-300">Pair and synchronize steps, sleeping thresholds, and training records directly from heart-rate biosensors.</p>

          <div className="space-y-3">
            {devices.map((dev) => (
              <div key={dev.id} className="p-3 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
                <div className="flex gap-3">
                  <div className="p-2 bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 rounded-xl">
                    <Watch className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-white">{dev.name}</h4>
                    <span className="block text-[10px] text-slate-300 mt-0.5">{dev.type} • Synced: {dev.lastSynced}</span>
                  </div>
                </div>

                <button
                  onClick={() => triggerSync(dev.id)}
                  disabled={syncingMap[dev.id]}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                    dev.status === "Connected"
                      ? "border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10"
                      : "border-white/10 text-slate-400"
                  }`}
                >
                  {syncingMap[dev.id] ? (
                    <RefreshCw className="w-3 h-3 animate-spin" />
                  ) : (
                    "Sync Now"
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Privacy and Ledger Administration */}
      <div className="glass-card p-6 border border-white/10 space-y-4">
        <h3 className="font-bold text-white text-base">Privacy & Data Governance</h3>
        <p className="text-xs text-slate-300">Control who has visibility to your milestones and configure physical security settings.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 justify-between items-center">
            <div className="flex gap-3">
              <Shield className="text-emerald-300 w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-white">Strict Social Privacy</h4>
                <p className="text-[10px] text-slate-300">Keep my challenges and streak histories hidden from public feeds.</p>
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-emerald-500 bg-white/10 border-white/20 rounded focus:ring-emerald-500 cursor-pointer" />
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 justify-between items-center">
            <div className="flex gap-3">
              <Bell className="text-emerald-300 w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-white">Coaching Inactivity Warnings</h4>
                <p className="text-[10px] text-slate-300">Send supportive reminders if I remain sedentary for over 6 hours.</p>
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-emerald-500 bg-white/10 border-white/20 rounded focus:ring-emerald-500 cursor-pointer" />
          </div>
        </div>

        {/* Admin Data Operations */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
          <button
            onClick={handleExportData}
            className="flex-1 py-3 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-bold text-slate-300 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export Complete Health Ledger
          </button>

          <button
            onClick={onClearData}
            className="flex-1 py-3 bg-red-500/10 border border-red-500/25 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" /> Delete Account & Purge Data
          </button>
        </div>
      </div>

    </div>
  );
}

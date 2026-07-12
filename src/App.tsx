import React, { useState, useEffect } from "react";
import { UserProfile, FitnessGoals, WorkoutLog, MealLog, WaterLog, SleepLog, Badge, Challenge, WearableDevice, ChatMessage, Streak } from "./types";
import Onboarding from "./components/Onboarding";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";
import WorkoutTracker from "./components/WorkoutTracker";
import WorkoutLibrary from "./components/WorkoutLibrary";
import NutritionLogger from "./components/NutritionLogger";
import HydrationTracker from "./components/HydrationTracker";
import SleepTracker from "./components/SleepTracker";
import ActivityHistory from "./components/ActivityHistory";
import ProgressCharts from "./components/ProgressCharts";
import Challenges from "./components/Challenges";
import Settings from "./components/Settings";
import PremiumPromo from "./components/PremiumPromo";
import AICoach from "./components/AICoach";
import {
  Flame, Footprints, Droplets, Bed, Compass, Plus, Sparkles, TrendingUp,
  History, Settings as SettingsIcon, BrainCircuit, ShieldCheck, Trophy, LogOut, Menu, X, Crown, Dumbbell, Activity, ShieldAlert
} from "lucide-react";

export default function App() {
  // Authentication & Onboarding state
  const [authEmail, setAuthEmail] = useState<string>(() => localStorage.getItem("aura_auth_email") || "");
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem("aura_profile");
    return saved ? JSON.parse(saved) : null;
  });

  // Current active tab state
  const [tab, setTab] = useState<string>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Core Tracker States
  const [goals, setGoals] = useState<FitnessGoals>(() => {
    const saved = localStorage.getItem("aura_goals");
    if (saved) return JSON.parse(saved);
    return {
      weightTarget: 68,
      dailySteps: 10000,
      dailyWater: 2500,
      dailySleep: 8,
      dailyCalories: 2200,
      weeklyWorkouts: 4,
    };
  });

  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>(() => {
    const saved = localStorage.getItem("aura_workouts");
    if (saved) return JSON.parse(saved);
    // Preset logs for a beautiful first look
    return [
      {
        id: "w-pre-1",
        date: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
        type: "Strength Training",
        duration: 45,
        caloriesBurned: 350,
        averageHeartRate: 135,
        notes: "Excellent heavy press progress today. Upper chest is sore.",
        exercises: [
          { name: "Flat Bench Press", sets: [{ reps: 10, weight: 60, completed: true }] }
        ]
      },
      {
        id: "w-pre-2",
        date: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
        type: "HIIT",
        duration: 20,
        caloriesBurned: 240,
        averageHeartRate: 155,
        notes: "Intense tabata intervals. Challenging but rewarding.",
        exercises: []
      }
    ];
  });

  const [mealLogs, setMealLogs] = useState<MealLog[]>(() => {
    const saved = localStorage.getItem("aura_meals");
    if (saved) return JSON.parse(saved);
    const todayStr = new Date().toISOString().split("T")[0];
    return [
      {
        id: "m-pre-1",
        date: `${todayStr}T08:15:00Z`,
        mealType: "Breakfast",
        name: "Avocado Toast & Eggs",
        calories: 450,
        portionSize: "1 plate",
        protein: 22,
        carbs: 35,
        fat: 18,
      },
      {
        id: "m-pre-2",
        date: `${todayStr}T13:00:00Z`,
        mealType: "Lunch",
        name: "Grilled Chicken Breast with Quinoa",
        calories: 550,
        portionSize: "1 container",
        protein: 45,
        carbs: 50,
        fat: 10,
      }
    ];
  });

  const [waterLogs, setWaterLogs] = useState<WaterLog[]>(() => {
    const saved = localStorage.getItem("aura_water");
    if (saved) return JSON.parse(saved);
    const todayStr = new Date().toISOString().split("T")[0];
    return [
      { id: "wat-pre-1", date: todayStr, amount: 500 },
      { id: "wat-pre-2", date: todayStr, amount: 250 },
    ];
  });

  const [sleepLogs, setSleepLogs] = useState<SleepLog[]>(() => {
    const saved = localStorage.getItem("aura_sleep");
    if (saved) return JSON.parse(saved);
    const todayStr = new Date().toISOString().split("T")[0];
    const yesterdayStr = new Date(Date.now() - 24 * 3600 * 1000).toISOString().split("T")[0];
    return [
      {
        id: "s-pre-1",
        date: yesterdayStr,
        duration: 7.5,
        quality: 4,
        bedtime: "23:00",
        waketime: "06:30",
        notes: "Smooth recovery cycle, woke up clear and alert.",
      }
    ];
  });

  const [steps, setSteps] = useState<number>(() => {
    const saved = localStorage.getItem("aura_steps");
    return saved ? parseInt(saved) : 6230;
  });

  const [streak, setStreak] = useState<Streak>(() => {
    const saved = localStorage.getItem("aura_streak");
    if (saved) return JSON.parse(saved);
    return {
      currentStreak: 4,
      longestStreak: 12,
      lastActiveDate: new Date().toISOString().split("T")[0],
    };
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem("aura_badges");
    if (saved) return JSON.parse(saved);
    return [
      { id: "b1", name: "First Step", description: "Log your very first step count threshold", icon: "footprints", unlockedAt: new Date().toISOString(), category: "steps" },
      { id: "b2", name: "Hydration Hero", description: "Drink 2.5L of water in a single day", icon: "droplet", unlockedAt: new Date().toISOString(), category: "hydration" },
      { id: "b3", name: "Streak Legend", description: "Maintain consistency for 7 consecutive days", icon: "flame", category: "streak" },
      { id: "b4", name: "Workout Warrior", description: "Complete 10 fitness logs", icon: "dumbbell", category: "workouts" },
    ];
  });

  const [challenges, setChallenges] = useState<Challenge[]>(() => {
    const saved = localStorage.getItem("aura_challenges");
    if (saved) return JSON.parse(saved);
    return [
      { id: "c1", name: "7-Day Steps Sprint", description: "Reach a cumulative total of 70,000 steps this week.", type: "steps", target: 70000, currentValue: 42000, startDate: new Date().toISOString(), endDate: new Date(Date.now() + 5 * 24 * 3600 * 1000).toISOString(), joined: true, completed: false },
      { id: "c2", name: "Water Hydration Marathon", description: "Log at least 2.5L of water every single day for 5 days.", type: "hydration", target: 5, currentValue: 3, startDate: new Date().toISOString(), endDate: new Date(Date.now() + 4 * 24 * 3600 * 1000).toISOString(), joined: false, completed: false },
      { id: "c3", name: "Calorie Balance Routine", description: "Stay within your daily targeted caloric limit (+/- 10%) for 3 days.", type: "calories", target: 3, currentValue: 1, startDate: new Date().toISOString(), endDate: new Date(Date.now() + 6 * 24 * 3600 * 1000).toISOString(), joined: true, completed: false },
    ];
  });

  const [devices, setDevices] = useState<WearableDevice[]>([
    { id: "dev1", name: "Apple Watch Series 9", type: "Smartwatch", status: "Connected", lastSynced: "Just now" },
    { id: "dev2", name: "Fitbit Charge 6", type: "Fitness Band", status: "Disconnected", lastSynced: "2 hours ago" },
  ]);

  // AI Coach Chat History
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("aura_chat");
    return saved ? JSON.parse(saved) : [];
  });
  const [coachLoading, setCoachLoading] = useState(false);

  // Write changes to localStorage
  useEffect(() => {
    if (authEmail) localStorage.setItem("aura_auth_email", authEmail);
    else localStorage.removeItem("aura_auth_email");
  }, [authEmail]);

  useEffect(() => {
    if (profile) localStorage.setItem("aura_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("aura_goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem("aura_workouts", JSON.stringify(workoutLogs));
  }, [workoutLogs]);

  useEffect(() => {
    localStorage.setItem("aura_meals", JSON.stringify(mealLogs));
  }, [mealLogs]);

  useEffect(() => {
    localStorage.setItem("aura_water", JSON.stringify(waterLogs));
  }, [waterLogs]);

  useEffect(() => {
    localStorage.setItem("aura_sleep", JSON.stringify(sleepLogs));
  }, [sleepLogs]);

  useEffect(() => {
    localStorage.setItem("aura_steps", steps.toString());
  }, [steps]);

  useEffect(() => {
    localStorage.setItem("aura_streak", JSON.stringify(streak));
  }, [streak]);

  useEffect(() => {
    localStorage.setItem("aura_badges", JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem("aura_challenges", JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    localStorage.setItem("aura_chat", JSON.stringify(chatHistory));
  }, [chatHistory]);

  const handleOnboardingComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
    // Initialize goals based on preferences
    const isWeightLoss = newProfile.goal === "Weight Loss";
    setGoals({
      weightTarget: isWeightLoss ? Math.round(newProfile.weight * 0.95) : Math.round(newProfile.weight * 1.05),
      dailySteps: newProfile.activityLevel === "Sedentary" ? 7000 : 10000,
      dailyWater: 2500,
      dailySleep: 8,
      dailyCalories: isWeightLoss ? 1800 : 2500,
      weeklyWorkouts: newProfile.activityLevel === "Sedentary" ? 3 : 5,
    });
    setTab("dashboard");
  };

  const handleLogWorkout = (newLog: WorkoutLog) => {
    setWorkoutLogs([...workoutLogs, newLog]);
    
    // Check and update milestones / badges / streaks
    const todayStr = new Date().toISOString().split("T")[0];
    if (streak.lastActiveDate !== todayStr) {
      const isYesterday = streak.lastActiveDate === new Date(Date.now() - 24 * 3600 * 1000).toISOString().split("T")[0];
      setStreak({
        currentStreak: isYesterday ? streak.currentStreak + 1 : 1,
        longestStreak: Math.max(streak.longestStreak, isYesterday ? streak.currentStreak + 1 : 1),
        lastActiveDate: todayStr,
      });
    }

    // Advance challenges if applicable
    setChallenges(
      challenges.map((c) => {
        if (c.joined && c.type === "workouts") {
          const newVal = c.currentValue + 1;
          const completed = newVal >= c.target;
          return { ...c, currentValue: newVal, completed };
        }
        return c;
      })
    );
  };

  const handleLogMeal = (newMeal: MealLog) => {
    setMealLogs([...mealLogs, newMeal]);
  };

  const handleRemoveMeal = (id: string) => {
    setMealLogs(mealLogs.filter((m) => m.id !== id));
  };

  const handleLogWater = (amount: number) => {
    const todayStr = new Date().toISOString().split("T")[0];
    const newLog: WaterLog = {
      id: Math.random().toString(36).substr(2, 9),
      date: todayStr,
      amount,
    };
    const updated = [...waterLogs, newLog];
    setWaterLogs(updated);

    // Calculate total water today to see if badge / challenge completes
    const totalToday = updated.filter((w) => w.date === todayStr).reduce((sum, w) => sum + w.amount, 0);
    if (totalToday >= goals.dailyWater) {
      setBadges(
        badges.map((b) => (b.id === "b2" && !b.unlockedAt ? { ...b, unlockedAt: new Date().toISOString() } : b))
      );
    }
  };

  const handleRemoveWater = (id: string) => {
    setWaterLogs(waterLogs.filter((w) => w.id !== id));
  };

  const handleLogSleep = (newSleep: SleepLog) => {
    setSleepLogs([...sleepLogs, newSleep]);
  };

  const handleJoinChallenge = (id: string) => {
    setChallenges(challenges.map((c) => (c.id === id ? { ...c, joined: true } : c)));
  };

  const handleSyncDevice = (id: string) => {
    setDevices(
      devices.map((d) => (d.id === id ? { ...d, status: "Connected" as const, lastSynced: "Just now" } : d))
    );
    // Simulating step sync increase
    setSteps((prev) => prev + 1500);
    alert("Smartwatch bio-data and steps synchronized successfully!");
  };

  const handleClearData = () => {
    if (confirm("Are you absolutely sure you want to delete all local workout, meal, water, and sleep ledger logs? This action is irreversible.")) {
      localStorage.clear();
      setWorkoutLogs([]);
      setMealLogs([]);
      setWaterLogs([]);
      setSleepLogs([]);
      setSteps(5000);
      setProfile(null);
      setAuthEmail("");
      setTab("dashboard");
    }
  };

  const handleUpgradePremium = () => {
    if (profile) {
      const updatedProfile = { ...profile, isPremium: true };
      setProfile(updatedProfile);
      alert("Aura Pro activated successfully! You now have full server-side AI Coach privileges.");
    }
  };

  const handleSendMessage = async (msg: string) => {
    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "user",
      text: msg,
      timestamp: new Date().toISOString(),
    };

    const updatedHistory = [...chatHistory, userMsg];
    setChatHistory(updatedHistory);
    setCoachLoading(true);

    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: msg,
          userProfile: profile,
          history: updatedHistory,
        }),
      });
      const data = await res.json();
      
      const coachMsg: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "coach",
        text: data.text,
        timestamp: new Date().toISOString(),
      };
      setChatHistory([...updatedHistory, coachMsg]);
    } catch (error) {
      console.error("AI Coach Fetch error:", error);
      const errMsg: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "coach",
        text: "Apologies, I hit a temporary systemic sync error. Let's try again in a few moments!",
        timestamp: new Date().toISOString(),
      };
      setChatHistory([...updatedHistory, errMsg]);
    } finally {
      setCoachLoading(false);
    }
  };

  const handleClearChatHistory = () => {
    setChatHistory([]);
  };

  const handleQuickLog = (type: "workout" | "meal" | "water" | "sleep" | "steps") => {
    if (type === "workout") setTab("workout_tracker");
    else if (type === "meal") setTab("nutrition");
    else if (type === "water") setTab("hydration");
    else if (type === "sleep") setTab("sleep");
    else if (type === "steps") {
      setSteps((prev) => prev + 1000);
      alert("Logged +1,000 steps today!");
    }
  };

  // Log Out Action
  const handleLogout = () => {
    if (confirm("Confirm Logout? Your persistent local ledger will remain securely on this machine.")) {
      setAuthEmail("");
      setProfile(null);
    }
  };

  // Render Flows
  if (!authEmail) {
    return <Auth onSuccess={(email) => setAuthEmail(email)} />;
  }

  if (!profile || !profile.hasCompletedOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  // Active Tab View router
  const renderTabContent = () => {
    switch (tab) {
      case "dashboard":
        return (
          <Dashboard
            profile={profile}
            goals={goals}
            workoutLogs={workoutLogs}
            mealLogs={mealLogs}
            waterLogs={waterLogs}
            sleepLogs={sleepLogs}
            steps={steps}
            activeMinutes={workoutLogs.reduce((sum, w) => sum + w.duration, 0)}
            onQuickLog={handleQuickLog}
            onNavigate={(newTab) => setTab(newTab)}
          />
        );
      case "workout_tracker":
        return <WorkoutTracker onLogWorkout={handleLogWorkout} onNavigate={(newTab) => setTab(newTab)} />;
      case "workout_library":
        return (
          <WorkoutLibrary
            onSelectTemplate={(template) => {
              // Select preset template and jump straight into tracker tab
              alert(`Selected "${template.name}". Moving you to active tracker state.`);
              setTab("workout_tracker");
            }}
          />
        );
      case "nutrition":
        return (
          <NutritionLogger
            mealLogs={mealLogs}
            onLogMeal={handleLogMeal}
            onRemoveMeal={handleRemoveMeal}
            dailyCalorieGoal={goals.dailyCalories}
          />
        );
      case "hydration":
        return (
          <HydrationTracker
            waterLogs={waterLogs}
            onLogWater={handleLogWater}
            onRemoveWater={handleRemoveWater}
            dailyGoal={goals.dailyWater}
          />
        );
      case "sleep":
        return <SleepTracker sleepLogs={sleepLogs} onLogSleep={handleLogSleep} />;
      case "history":
        return (
          <ActivityHistory
            workoutLogs={workoutLogs}
            mealLogs={mealLogs}
            waterLogs={waterLogs}
            sleepLogs={sleepLogs}
          />
        );
      case "charts":
        return (
          <ProgressCharts
            workoutLogs={workoutLogs}
            mealLogs={mealLogs}
            waterLogs={waterLogs}
            sleepLogs={sleepLogs}
          />
        );
      case "coach":
        return (
          <AICoach
            profile={profile}
            chatHistory={chatHistory}
            onSendMessage={handleSendMessage}
            onClearHistory={handleClearChatHistory}
            loading={coachLoading}
          />
        );
      case "challenges":
        return (
          <Challenges
            badges={badges}
            challenges={challenges}
            streak={streak}
            onJoinChallenge={handleJoinChallenge}
          />
        );
      case "premium":
        return <PremiumPromo onUpgrade={handleUpgradePremium} isPremium={profile.isPremium} />;
      case "settings":
        return (
          <Settings
            profile={profile}
            devices={devices}
            onUpdateProfile={(updated) => setProfile({ ...profile, ...updated })}
            onSyncDevice={handleSyncDevice}
            onClearData={handleClearData}
          />
        );
      default:
        return <div className="text-slate-400 italic">Route tab not implemented yet.</div>;
    }
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Compass },
    { id: "workout_tracker", label: "Live Tracker", icon: Dumbbell },
    { id: "workout_library", label: "Preset Library", icon: Activity },
    { id: "nutrition", label: "Nutrition Log", icon: Flame },
    { id: "hydration", label: "Hydration", icon: Droplets },
    { id: "sleep", label: "Sleep Recovery", icon: Bed },
    { id: "history", label: "History Feed", icon: History },
    { id: "charts", label: "Trend Charts", icon: TrendingUp },
    { id: "coach", label: "AI Coach Aura", icon: BrainCircuit, premium: true },
    { id: "challenges", label: "Consistency & Streaks", icon: Trophy },
    { id: "premium", label: "Premium Upgrade", icon: Crown },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row text-slate-100 antialiased relative overflow-x-hidden" style={{ background: "radial-gradient(circle at 0% 0%, #1e293b 0%, #0f172a 100%)" }}>
      {/* Background Mesh Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/15 blur-[100px] z-0"></div>
      <div className="pointer-events-none absolute top-1/2 -right-24 w-80 h-80 rounded-full bg-emerald-500/10 blur-[80px] z-0"></div>
      <div className="pointer-events-none absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-rose-500/10 blur-[80px] z-0"></div>
      
      {/* Mobile Header Bar */}
      <div className="md:hidden border-b border-white/10 bg-white/5 backdrop-blur-md px-6 py-4 flex justify-between items-center z-30 w-full relative">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          <h1 className="text-lg font-black tracking-tight text-white">Aura</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1 hover:bg-white/5 rounded-lg text-slate-300"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <div
        className={`fixed inset-y-0 left-0 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform duration-300 ease-in-out border-r md:border border-white/10 bg-slate-900/40 md:bg-white/5 backdrop-blur-xl w-64 p-6 flex flex-col justify-between z-40 md:rounded-3xl md:m-4 md:h-[calc(100vh-2rem)]`}
      >
        <div className="space-y-6">
          {/* Brand header */}
          <div className="hidden md:flex items-center gap-2.5">
            <ShieldCheck className="w-7 h-7 text-emerald-400" />
            <h1 className="text-xl font-black tracking-tight text-white">Aura Fitness</h1>
          </div>

          {/* Nav Items List */}
          <nav className="space-y-1 overflow-y-auto max-h-[70vh] pr-1">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? "bg-emerald-400 text-slate-950 font-bold shadow-lg shadow-emerald-400/20"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComp className="w-4 h-4 flex-shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.premium && !profile.isPremium && (
                    <span className="px-1.5 py-0.5 bg-amber-400 text-[8px] font-black uppercase text-slate-900 rounded-md">Pro</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer info: User & Log out */}
        <div className="pt-6 border-t border-white/10 space-y-4">
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 font-black text-sm">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div className="truncate">
              <span className="block text-xs font-bold text-white leading-tight truncate">{profile.name}</span>
              <span className="block text-[10px] text-slate-400 mt-0.5 truncate">{authEmail}</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/10"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {/* Main Panel stage */}
      <main className="flex-1 p-6 md:p-8 max-w-5xl mx-auto w-full overflow-x-hidden relative z-10">
        {renderTabContent()}
      </main>

    </div>
  );
}

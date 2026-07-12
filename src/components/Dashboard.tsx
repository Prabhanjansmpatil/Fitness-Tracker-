import React from "react";
import { UserProfile, FitnessGoals, WorkoutLog, MealLog, WaterLog, SleepLog } from "../types";
import { Flame, Footprints, Droplets, Bed, Compass, Plus, Sparkles, TrendingUp, ChevronRight, Activity } from "lucide-react";

interface DashboardProps {
  profile: UserProfile;
  goals: FitnessGoals;
  workoutLogs: WorkoutLog[];
  mealLogs: MealLog[];
  waterLogs: WaterLog[];
  sleepLogs: SleepLog[];
  steps: number;
  activeMinutes: number;
  onQuickLog: (type: "workout" | "meal" | "water" | "sleep" | "steps") => void;
  onNavigate: (tab: string) => void;
}

export default function Dashboard({
  profile,
  goals,
  workoutLogs,
  mealLogs,
  waterLogs,
  sleepLogs,
  steps,
  activeMinutes,
  onQuickLog,
  onNavigate,
}: DashboardProps) {
  // Calculations for today's logs
  const todayStr = new Date().toISOString().split("T")[0];

  // Calories Burned = BMR + Workout Calories
  const bmr = profile.gender === "Male" 
    ? 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5
    : 10 * profile.weight + 6.25 * profile.height - 5 * profile.age - 161;
  
  const todayWorkouts = workoutLogs.filter((w) => w.date.startsWith(todayStr));
  const workoutCalBurned = todayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalCalBurned = Math.round(bmr * 1.2) + workoutCalBurned; // BMR with light lifestyle multiplier + workout active burn

  // Calories Consumed & Macros
  const todayMeals = mealLogs.filter((m) => m.date.startsWith(todayStr));
  const caloriesConsumed = todayMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = todayMeals.reduce((sum, m) => sum + (m.protein || 0), 0);
  const totalCarbs = todayMeals.reduce((sum, m) => sum + (m.carbs || 0), 0);
  const totalFats = todayMeals.reduce((sum, m) => sum + (m.fat || 0), 0);

  // Water Consumed
  const todayWaterLogs = waterLogs.filter((w) => w.date === todayStr);
  const waterConsumed = todayWaterLogs.reduce((sum, w) => sum + w.amount, 0);

  // Sleep Today
  const latestSleep = sleepLogs[sleepLogs.length - 1];
  const sleepDuration = latestSleep ? latestSleep.duration : 0;
  const sleepQuality = latestSleep ? latestSleep.quality : 0;

  // Percentage Calculations
  const stepsPercent = Math.min(100, Math.round((steps / goals.dailySteps) * 100));
  const waterPercent = Math.min(100, Math.round((waterConsumed / goals.dailyWater) * 100));
  const sleepPercent = Math.min(100, Math.round((sleepDuration / goals.dailySleep) * 100));
  const caloriesPercent = Math.min(100, Math.round((caloriesConsumed / goals.dailyCalories) * 100));

  return (
    <div className="space-y-6">
      
      {/* Personalized Greeting */}
      <div className="glass-card p-6 text-white relative overflow-hidden bg-gradient-to-br from-emerald-500/15 to-teal-500/5 border-emerald-500/20 shadow-lg">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
          <Sparkles className="w-48 h-48 text-emerald-400" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-emerald-300 text-xs uppercase tracking-wider font-semibold">Today's Focus</p>
              <h2 className="text-2xl font-bold tracking-tight text-white">How's it going, {profile.name}?</h2>
            </div>
            {profile.isPremium ? (
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider">Aura Pro</span>
            ) : (
              <button 
                onClick={() => onNavigate("premium")}
                className="px-3 py-1 bg-amber-400 text-slate-900 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-amber-300 transition-all cursor-pointer"
              >
                Go Premium
              </button>
            )}
          </div>
          
          <p className="text-sm text-slate-100 leading-relaxed max-w-md">
            Your goal is <strong className="text-emerald-300">{profile.goal}</strong>. You've completed <strong className="text-white">{todayWorkouts.length}</strong> active workouts today. Keep fueling consistency!
          </p>
 
          <div className="flex gap-4 pt-1">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-2 text-center flex-1 border border-white/5">
              <span className="block text-[10px] text-emerald-300 uppercase tracking-widest font-semibold">BMR Calories</span>
              <strong className="text-lg text-white">{Math.round(bmr)} kcal</strong>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-2 text-center flex-1 border border-white/5">
              <span className="block text-[10px] text-emerald-300 uppercase tracking-widest font-semibold">Active Burn</span>
              <strong className="text-lg text-white">+{workoutCalBurned} kcal</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Goal Rings & Radial Completion */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        {/* Steps Card */}
        <div className="glass-card glass-card-hover p-4 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-400/10 border border-emerald-400/20 rounded-xl text-emerald-400">
              <Footprints className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-emerald-400">{stepsPercent}%</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-300 uppercase tracking-wider font-semibold">Daily Steps</span>
            <strong className="text-xl text-white font-bold">{steps.toLocaleString()}</strong>
            <span className="block text-[10px] text-slate-400 mt-1">Goal: {goals.dailySteps.toLocaleString()}</span>
          </div>
          <div className="absolute right-0 bottom-0 w-full h-1.5 bg-white/5 overflow-hidden">
            <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${stepsPercent}%` }}></div>
          </div>
        </div>

        {/* Calories Consumed Card */}
        <div className="glass-card glass-card-hover p-4 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-rose-400/10 border border-rose-400/20 rounded-xl text-rose-400">
              <Flame className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-rose-400">{caloriesPercent}%</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-300 uppercase tracking-wider font-semibold">Calories Eaten</span>
            <strong className="text-xl text-white font-bold">{caloriesConsumed} kcal</strong>
            <span className="block text-[10px] text-slate-400 mt-1">Goal: {goals.dailyCalories} kcal</span>
          </div>
          <div className="absolute right-0 bottom-0 w-full h-1.5 bg-white/5 overflow-hidden">
            <div className="h-full bg-rose-400 rounded-full" style={{ width: `${caloriesPercent}%` }}></div>
          </div>
        </div>

        {/* Hydration Card */}
        <div className="glass-card glass-card-hover p-4 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-400/10 border border-blue-400/20 rounded-xl text-blue-400">
              <Droplets className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-blue-400">{waterPercent}%</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-300 uppercase tracking-wider font-semibold">Water Intake</span>
            <strong className="text-xl text-white font-bold">{(waterConsumed / 1000).toFixed(2)} L</strong>
            <span className="block text-[10px] text-slate-400 mt-1">Goal: {(goals.dailyWater / 1000).toFixed(1)} L</span>
          </div>
          <div className="absolute right-0 bottom-0 w-full h-1.5 bg-white/5 overflow-hidden">
            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${waterPercent}%` }}></div>
          </div>
        </div>

        {/* Sleep Card */}
        <div className="glass-card glass-card-hover p-4 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-indigo-400/10 border border-indigo-400/20 rounded-xl text-indigo-400">
              <Bed className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-indigo-400">{sleepPercent}%</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-300 uppercase tracking-wider font-semibold">Sleep Duration</span>
            <strong className="text-xl text-white font-bold">{sleepDuration} hr</strong>
            <span className="block text-[10px] text-slate-400 mt-1">Goal: {goals.dailySleep} hr</span>
          </div>
          <div className="absolute right-0 bottom-0 w-full h-1.5 bg-white/5 overflow-hidden">
            <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${sleepPercent}%` }}></div>
          </div>
        </div>

      </div>

      {/* Quick Action Logger */}
      <div className="glass-card p-4 rounded-2xl border border-white/10">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Quick Logging</h3>
        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={() => onQuickLog("workout")}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 flex flex-col items-center gap-1.5 hover:scale-105 active:scale-95 transition-all cursor-pointer text-white"
          >
            <div className="p-1.5 bg-emerald-400/20 text-emerald-400 rounded-lg"><Plus className="w-4 h-4" /></div>
            <span className="text-[10px] font-semibold">Workout</span>
          </button>
          
          <button
            onClick={() => onQuickLog("meal")}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 flex flex-col items-center gap-1.5 hover:scale-105 active:scale-95 transition-all cursor-pointer text-white"
          >
            <div className="p-1.5 bg-rose-400/20 text-rose-400 rounded-lg"><Plus className="w-4 h-4" /></div>
            <span className="text-[10px] font-semibold">Meal</span>
          </button>

          <button
            onClick={() => onQuickLog("water")}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 flex flex-col items-center gap-1.5 hover:scale-105 active:scale-95 transition-all cursor-pointer text-white"
          >
            <div className="p-1.5 bg-blue-400/20 text-blue-400 rounded-lg"><Plus className="w-4 h-4" /></div>
            <span className="text-[10px] font-semibold">Water</span>
          </button>

          <button
            onClick={() => onQuickLog("steps")}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 flex flex-col items-center gap-1.5 hover:scale-105 active:scale-95 transition-all cursor-pointer text-white"
          >
            <div className="p-1.5 bg-emerald-400/20 text-emerald-400 rounded-lg"><Plus className="w-4 h-4" /></div>
            <span className="text-[10px] font-semibold">Steps</span>
          </button>
        </div>
      </div>

      {/* Main Secondary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Active Session & Macros Tracker */}
        <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-white text-base">Nutrition & Macros</h3>
            <button onClick={() => onNavigate("nutrition")} className="text-xs text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer">
              Meal Details <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
              <span className="block text-[10px] text-slate-300 uppercase tracking-widest font-semibold">Protein</span>
              <strong className="text-sm text-white">{totalProtein}g</strong>
              <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-emerald-400" style={{ width: `${Math.min(100, Math.round((totalProtein / 140) * 100))}%` }}></div>
              </div>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
              <span className="block text-[10px] text-slate-300 uppercase tracking-widest font-semibold">Carbs</span>
              <strong className="text-sm text-white">{totalCarbs}g</strong>
              <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-amber-400" style={{ width: `${Math.min(100, Math.round((totalCarbs / 220) * 100))}%` }}></div>
              </div>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
              <span className="block text-[10px] text-slate-300 uppercase tracking-widest font-semibold">Fats</span>
              <strong className="text-sm text-white">{totalFats}g</strong>
              <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-rose-400" style={{ width: `${Math.min(100, Math.round((totalFats / 70) * 100))}%` }}></div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-400/10 border border-emerald-400/20 rounded-xl text-xs text-emerald-300 flex justify-between items-center">
            <span>Daily calorie intake target: <strong className="text-white">{goals.dailyCalories} kcal</strong></span>
            <span className="font-semibold text-emerald-400">{caloriesConsumed} eaten</span>
          </div>
        </div>

        {/* Workout Activity Summary */}
        <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-white text-base">Workout Metrics</h3>
              <button onClick={() => onNavigate("workout_tracker")} className="text-xs text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer">
                Track Workout <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-4 bg-emerald-400/15 border border-emerald-400/20 rounded-2xl text-emerald-400 flex-shrink-0">
                <Activity className="w-8 h-8" />
              </div>
              <div>
                <strong className="block text-2xl text-white font-black">{activeMinutes}</strong>
                <span className="text-xs text-slate-300">Total active minutes tracked today</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Recent logs</h4>
              {workoutLogs.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No workouts tracked this week yet. Start today!</p>
              ) : (
                <div className="space-y-2 max-h-[100px] overflow-y-auto">
                  {workoutLogs.slice(-2).map((w) => (
                    <div key={w.id} className="flex justify-between items-center text-xs p-2 bg-white/5 border border-white/10 rounded-lg">
                      <span className="font-medium text-slate-200">{w.type}</span>
                      <span className="text-slate-400">{w.duration} min • {w.caloriesBurned} kcal</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

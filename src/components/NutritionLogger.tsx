import React, { useState } from "react";
import { MealLog } from "../types";
import { Plus, Trash2, Utensils, Award, BrainCircuit, Sparkles } from "lucide-react";

interface NutritionLoggerProps {
  mealLogs: MealLog[];
  onLogMeal: (meal: MealLog) => void;
  onRemoveMeal: (id: string) => void;
  dailyCalorieGoal: number;
}

export default function NutritionLogger({
  mealLogs,
  onLogMeal,
  onRemoveMeal,
  dailyCalorieGoal,
}: NutritionLoggerProps) {
  const [mealType, setMealType] = useState<"Breakfast" | "Lunch" | "Dinner" | "Snack">("Breakfast");
  const [name, setName] = useState("");
  const [calories, setCalories] = useState(350);
  const [portionSize, setPortionSize] = useState("1 serving");
  const [protein, setProtein] = useState(25);
  const [carbs, setCarbs] = useState(40);
  const [fat, setFat] = useState(10);

  const todayStr = new Date().toISOString().split("T")[0];
  const todayMeals = mealLogs.filter((m) => m.date.startsWith(todayStr));

  const totalCalories = todayMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = todayMeals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = todayMeals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = todayMeals.reduce((sum, m) => sum + m.fat, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newMeal: MealLog = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      mealType,
      name: name.trim(),
      calories: Math.max(0, calories),
      portionSize: portionSize.trim() || "1 serving",
      protein: Math.max(0, protein),
      carbs: Math.max(0, carbs),
      fat: Math.max(0, fat),
    };

    onLogMeal(newMeal);
    setName("");
    setPortionSize("1 serving");
  };

  const getInsightText = () => {
    if (todayMeals.length === 0) {
      return "Log a meal to receive instant AI nutrition and macro-balance insights.";
    }
    const proteinRatio = (totalProtein * 4) / (totalCalories || 1);
    if (proteinRatio > 0.3) {
      return "Fantastic! Your high-protein eating pattern is highly supportive of cellular recovery and muscle synthesis.";
    }
    if (totalCalories > dailyCalorieGoal) {
      return "You've exceeded today's macro energy goal. Focus on low-density veggies, extra water, and fiber for the remainder of the evening.";
    }
    return "Excellent carbohydrate and lipid balance today. This keeps glycogen reserves full for intense workout sessions!";
  };

  return (
    <div className="space-y-6">
      
      {/* Daily Nutrition Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-1">
          <span className="block text-[10px] text-slate-400 uppercase font-semibold">Calories Eaten</span>
          <strong className="text-xl font-bold text-white">{totalCalories} / {dailyCalorieGoal} kcal</strong>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 animate-pulse" style={{ width: `${Math.min(100, (totalCalories / dailyCalorieGoal) * 100)}%` }}></div>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-2">
          <span className="block text-[10px] text-slate-400 uppercase font-semibold">Protein intake</span>
          <div className="flex justify-between items-center text-xs">
            <strong className="text-sm text-emerald-300 font-bold">{totalProtein}g</strong>
            <span className="text-slate-400">Target: 140g</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400" style={{ width: `${Math.min(100, (totalProtein / 140) * 100)}%` }}></div>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-2">
          <span className="block text-[10px] text-slate-400 uppercase font-semibold">Carbs & Fats Ratio</span>
          <div className="flex justify-between text-xs font-bold">
            <span className="text-amber-300">C: {totalCarbs}g</span>
            <span className="text-rose-300">F: {totalFats}g</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden flex">
            <div className="h-full bg-amber-400" style={{ width: `${Math.min(50, (totalCarbs / 300) * 100)}%` }}></div>
            <div className="h-full bg-rose-450" style={{ width: `${Math.min(50, (totalFats / 100) * 100)}%` }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Meal Logging Form */}
        <div className="glass-card p-6 border border-white/10 space-y-4 h-fit">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Utensils className="w-4 h-4 text-emerald-400" /> Log Meal
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {(["Breakfast", "Lunch", "Dinner", "Snack"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setMealType(type)}
                  className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    mealType === type
                      ? "border-emerald-400 bg-emerald-400/10 ring-1 ring-emerald-400 text-emerald-300"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Food Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Oatmeal with Almonds"
                className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white/10 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Calories (kcal)</label>
                <input
                  type="number"
                  value={calories}
                  onChange={(e) => setCalories(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white/10 transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Portion Size</label>
                <input
                  type="text"
                  value={portionSize}
                  onChange={(e) => setPortionSize(e.target.value)}
                  placeholder="1 bowl / 150g"
                  className="w-full px-4 py-2.5 text-xs rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1 text-center">
                <label className="text-[9px] uppercase tracking-wider font-semibold text-slate-400">Protein (g)</label>
                <input
                  type="number"
                  value={protein}
                  onChange={(e) => setProtein(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-2 py-2 text-xs rounded-lg text-center glass-input text-white"
                />
              </div>

              <div className="space-y-1 text-center">
                <label className="text-[9px] uppercase tracking-wider font-semibold text-slate-400">Carbs (g)</label>
                <input
                  type="number"
                  value={carbs}
                  onChange={(e) => setCarbs(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-2 py-2 text-xs rounded-lg text-center glass-input text-white"
                />
              </div>

              <div className="space-y-1 text-center">
                <label className="text-[9px] uppercase tracking-wider font-semibold text-slate-400">Fats (g)</label>
                <input
                  type="number"
                  value={fat}
                  onChange={(e) => setFat(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-2 py-2 text-xs rounded-lg text-center glass-input text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 mt-4 glass-btn-primary rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-slate-950" /> Log Food Item
            </button>
          </form>
        </div>

        {/* Logged Meals & Patterns */}
        <div className="space-y-6">
          
          {/* Quick AI Advisor */}
          <div className="p-4 bg-emerald-400/10 border border-emerald-400/20 rounded-2xl flex gap-3 relative overflow-hidden text-emerald-300">
            <BrainCircuit className="text-emerald-400 w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" /> Nutrition Advisor
              </span>
              <p className="text-xs text-slate-200 leading-relaxed font-semibold">
                {getInsightText()}
              </p>
            </div>
          </div>

          {/* Today's Meals List */}
          <div className="glass-card p-6 border border-white/10 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Meal Ledger</h4>
            {todayMeals.length === 0 ? (
              <p className="text-xs text-slate-300 italic">No food logged today. Begin filling your logs!</p>
            ) : (
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {todayMeals.map((m) => (
                  <div key={m.id} className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mr-2">{m.mealType}</span>
                      <h5 className="font-semibold text-white text-xs inline-block">{m.name}</h5>
                      <span className="block text-[10px] text-slate-400 mt-0.5">{m.portionSize} • P:{m.protein}g C:{m.carbs}g F:{m.fat}g</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <strong className="text-xs text-white font-bold">{m.calories} kcal</strong>
                      <button
                        onClick={() => onRemoveMeal(m.id)}
                        className="text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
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

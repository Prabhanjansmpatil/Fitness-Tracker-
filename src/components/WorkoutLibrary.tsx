import React, { useState } from "react";
import { WorkoutTemplate } from "../types";
import { Search, SlidersHorizontal, Clock, Dumbbell, Flame, Play, HelpCircle } from "lucide-react";

interface WorkoutLibraryProps {
  onSelectTemplate: (template: WorkoutTemplate) => void;
}

export default function WorkoutLibrary({ onSelectTemplate }: WorkoutLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedEquipment, setSelectedEquipment] = useState("All");

  const templates: WorkoutTemplate[] = [
    {
      id: "strength-full-1",
      name: "Full Body Hypertrophy Blast",
      category: "Strength Training",
      duration: 45,
      calories: 360,
      difficulty: "Intermediate",
      equipment: ["Dumbbells", "Bench", "Resistance Bands"],
      exercises: ["Dumbbell Squats", "Incline Bench Press", "Romanian Deadlifts", "Lateral Raises", "Overhead Tricep Extensions"],
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=60",
    },
    {
      id: "cardio-hiit-1",
      name: "Scientific HIIT Conditioning",
      category: "HIIT",
      duration: 25,
      calories: 310,
      difficulty: "Advanced",
      equipment: ["Bodyweight", "Timer"],
      exercises: ["Jumping Jacks", "Burpees", "Mountain Climbers", "High Knees", "Plank Jacks"],
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=60",
    },
    {
      id: "yoga-mobility-1",
      name: "Sunrise Flow & Deep Flex",
      category: "Yoga",
      duration: 30,
      calories: 120,
      difficulty: "Beginner",
      equipment: ["Yoga Mat"],
      exercises: ["Child's Pose", "Downward Dog", "Warrior II", "Cobra Pose", "Pigeon Stretch"],
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=60",
    },
    {
      id: "strength-upper-1",
      name: "Upper Body Power Push",
      category: "Strength Training",
      duration: 40,
      calories: 320,
      difficulty: "Advanced",
      equipment: ["Barbell", "Dumbbells", "Pull-up Bar"],
      exercises: ["Overhead Press", "Barbell Rows", "Pull-ups", "Dumbbell Shrugs", "Push-ups"],
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=60",
    },
    {
      id: "cardio-fatburn-1",
      name: "Fat Burn Calisthenics Routine",
      category: "Cardio",
      duration: 20,
      calories: 220,
      difficulty: "Beginner",
      equipment: ["Bodyweight"],
      exercises: ["Air Squats", "Jumping Jacks", "High Knees", "Flutter Kicks", "Wall Sit"],
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=60",
    },
    {
      id: "yoga-spine-1",
      name: "Spinal Health & Decompression",
      category: "Yoga",
      duration: 15,
      calories: 80,
      difficulty: "Beginner",
      equipment: ["Yoga Mat", "Foam Roller"],
      exercises: ["Cat-Cow Pose", "Sphinx Pose", "Spinal Twist", "Bridge Pose", "Foam Rolling Back"],
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=60",
    },
  ];

  const categories = ["All", "Strength Training", "Cardio", "Yoga", "HIIT"];
  const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];
  const equipmentOptions = ["All", "Bodyweight", "Dumbbells", "Barbell", "Yoga Mat"];

  // Filter templates
  const filteredTemplates = templates.filter((t) => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.exercises.some((ex) => ex.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || t.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || t.difficulty === selectedDifficulty;
    const matchesEquipment = selectedEquipment === "All" || t.equipment.some((eq) => eq.toLowerCase().includes(selectedEquipment.toLowerCase()) || selectedEquipment.toLowerCase().includes(eq.toLowerCase()));

    return matchesSearch && matchesCategory && matchesDifficulty && matchesEquipment;
  });

  return (
    <div className="space-y-6">
      
      {/* Search & Filters Header */}
      <div className="glass-card p-5 rounded-3xl border border-white/10 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exercises (e.g., Squats, Burpees, Bench)..."
            className="w-full pl-11 pr-4 py-3 text-sm rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white/10 transition-all"
          />
        </div>

        {/* Categories Carousel */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-emerald-400 text-slate-950 font-bold shadow-md shadow-emerald-400/15"
                  : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Advanced Filters */}
        <div className="flex gap-4 pt-2 border-t border-white/10 text-xs">
          <div className="flex-1 space-y-1">
            <span className="font-semibold text-slate-400 uppercase tracking-widest text-[9px]">Difficulty</span>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-3 py-2 rounded-xl glass-input text-white bg-slate-900 border border-white/10 focus:outline-none focus:ring-1 focus:ring-emerald-400 focus:bg-white/10 transition-all text-xs"
            >
              {difficulties.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 space-y-1">
            <span className="font-semibold text-slate-400 uppercase tracking-widest text-[9px]">Equipment</span>
            <select
              value={selectedEquipment}
              onChange={(e) => setSelectedEquipment(e.target.value)}
              className="w-full px-3 py-2 rounded-xl glass-input text-white bg-slate-900 border border-white/10 focus:outline-none focus:ring-1 focus:ring-emerald-400 focus:bg-white/10 transition-all text-xs"
            >
              {equipmentOptions.map((eq) => (
                <option key={eq} value={eq}>{eq}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Workouts */}
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-12 glass-card rounded-3xl border border-white/10 space-y-3">
          <HelpCircle className="w-12 h-12 text-slate-400 mx-auto" />
          <h4 className="font-bold text-white text-base">No Matching Workouts</h4>
          <p className="text-xs text-slate-300 max-w-sm mx-auto">Try refining your search queries or clearing filters to locate workout guides.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredTemplates.map((t) => (
            <div key={t.id} className="glass-card rounded-3xl border border-white/10 overflow-hidden shadow-sm hover:border-emerald-400/40 hover:scale-[1.01] transition-all flex flex-col justify-between">
              
              <div>
                <div className="relative h-40 bg-slate-800/50">
                  <img
                    src={t.image}
                    referrerPolicy="no-referrer"
                    alt={t.name}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/90 border border-white/15 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-300 shadow-sm uppercase tracking-wider">
                    {t.category}
                  </div>
                  <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm uppercase tracking-wider border ${
                    t.difficulty === "Beginner" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" :
                    t.difficulty === "Intermediate" ? "bg-amber-500/20 text-amber-300 border-amber-500/30" : "bg-rose-500/20 text-rose-300 border-rose-500/30"
                  }`}>
                    {t.difficulty}
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="font-bold text-white text-base leading-snug">{t.name}</h3>
                    <div className="flex gap-4 text-xs text-slate-300 mt-2 font-medium">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> {t.duration} min</span>
                      <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-rose-400 animate-pulse" /> {t.calories} kcal</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400">Exercises Included ({t.exercises.length})</span>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {t.exercises.join(", ")}
                    </p>
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400">Equipment Needed</span>
                    <div className="flex flex-wrap gap-1">
                      {t.equipment.map((eq, idx) => (
                        <span key={idx} className="text-[10px] font-semibold bg-white/5 border border-white/5 text-slate-200 px-2 py-0.5 rounded">
                          {eq}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectTemplate(t)}
                  className="w-full py-3 glass-btn-primary rounded-2xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-slate-950" /> Run Workout Guide
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

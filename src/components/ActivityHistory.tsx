import React, { useState } from "react";
import { WorkoutLog, MealLog, WaterLog, SleepLog } from "../types";
import { Calendar, Filter, Dumbbell, Utensils, Droplets, Moon, ArrowDownAz, HelpCircle } from "lucide-react";

interface ActivityHistoryProps {
  workoutLogs: WorkoutLog[];
  mealLogs: MealLog[];
  waterLogs: WaterLog[];
  sleepLogs: SleepLog[];
}

type FilterType = "All" | "Workouts" | "Meals" | "Hydration" | "Sleep";

export default function ActivityHistory({
  workoutLogs,
  mealLogs,
  waterLogs,
  sleepLogs,
}: ActivityHistoryProps) {
  const [filterType, setFilterType] = useState<FilterType>("All");
  const [search, setSearch] = useState("");

  interface UnifiedEvent {
    id: string;
    type: FilterType;
    title: string;
    description: string;
    timestamp: string; // ISO or date string
    value: string;
    icon: any;
    color: string;
  }

  // Aggregate logs into unified timeline
  const unifiedEvents: UnifiedEvent[] = [];

  workoutLogs.forEach((w) => {
    unifiedEvents.push({
      id: w.id,
      type: "Workouts",
      title: `${w.type} Session`,
      description: w.notes || `Completed ${w.exercises.length} distinct exercises.`,
      timestamp: w.date,
      value: `${w.duration} mins • ${w.caloriesBurned} kcal`,
      icon: Dumbbell,
      color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    });
  });

  mealLogs.forEach((m) => {
    unifiedEvents.push({
      id: m.id,
      type: "Meals",
      title: `${m.mealType}: ${m.name}`,
      description: `Portion: ${m.portionSize} (P:${m.protein}g C:${m.carbs}g F:${m.fat}g)`,
      timestamp: m.date,
      value: `${m.calories} kcal`,
      icon: Utensils,
      color: "text-rose-400 bg-rose-400/10 border-rose-400/20",
    });
  });

  // To prevent clutter, waterLogs can be grouped by day or listed as individual entries
  // Let's list individual logs or group them nicely. To keep timeline high quality, individual is excellent!
  waterLogs.forEach((wat) => {
    unifiedEvents.push({
      id: wat.id,
      type: "Hydration",
      title: `Logged Water Intake`,
      description: `Replenished systemic fluid reserves.`,
      timestamp: `${wat.date}T12:00:00Z`, // middle of day for listing
      value: `${wat.amount} mL`,
      icon: Droplets,
      color: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    });
  });

  sleepLogs.forEach((s) => {
    unifiedEvents.push({
      id: s.id,
      type: "Sleep",
      title: `Nightly Sleep Rested`,
      description: s.notes || `Autonomic recovery quality: ${s.quality}/5 stars.`,
      timestamp: `${s.date}T08:00:00Z`, // morning wake
      value: `${s.duration} hrs`,
      icon: Moon,
      color: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
    });
  });

  // Sort timeline by date descending
  const sortedEvents = unifiedEvents
    .filter((e) => {
      const matchesType = filterType === "All" || e.type === filterType;
      const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase()) ||
                            e.description.toLowerCase().includes(search.toLowerCase());
      return matchesType && matchesSearch;
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const filterOptions: FilterType[] = ["All", "Workouts", "Meals", "Hydration", "Sleep"];

  return (
    <div className="space-y-6">
      
      {/* Controls Card */}
      <div className="glass-card p-5 rounded-3xl border border-white/10 space-y-4">
        
        <div className="relative">
          <Calendar className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activity notes, titles, food names..."
            className="w-full pl-11 pr-4 py-3 text-sm rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white/10 transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilterType(opt)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filterType === opt
                  ? "bg-emerald-400 text-slate-950 font-bold shadow-md shadow-emerald-400/15"
                  : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline List */}
      <div className="glass-card p-6 rounded-3xl border border-white/10">
        
        {sortedEvents.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto" />
            <h4 className="font-bold text-white text-base">Empty Timeline Feed</h4>
            <p className="text-xs text-slate-300 max-w-xs mx-auto">We couldn't find any tracked logs matching this filter. Log new entries to see updates!</p>
          </div>
        ) : (
          <div className="relative border-l-2 border-white/10 pl-6 ml-4 space-y-8">
            {sortedEvents.map((event) => {
              const IconComp = event.icon;
              const dateObj = new Date(event.timestamp);
              const formattedDate = dateObj.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <div key={event.id} className="relative">
                  
                  {/* Timeline Point Indicator */}
                  <div className={`absolute -left-[35px] top-1.5 p-1.5 rounded-full border border-white/15 ${event.color} bg-slate-900 shadow-sm z-10`}>
                    <IconComp className="w-4 h-4" />
                  </div>

                  {/* Log Card */}
                  <div className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{event.type} • {formattedDate}</span>
                        <h4 className="font-bold text-white text-sm mt-0.5">{event.title}</h4>
                      </div>
                      <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-slate-200 shadow-sm self-start sm:self-center">
                        {event.value}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pt-1 max-w-xl font-medium">
                      {event.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
}

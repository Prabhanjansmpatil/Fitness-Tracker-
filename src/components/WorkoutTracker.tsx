import React, { useState, useEffect, useRef } from "react";
import { WorkoutLog, ExerciseLog, WorkoutStyle } from "../types";
import { Play, Pause, Square, Plus, Trash2, Heart, Flame, Timer, CheckCircle, Dumbbell, Sparkles } from "lucide-react";

interface WorkoutTrackerProps {
  onLogWorkout: (log: WorkoutLog) => void;
  onNavigate: (tab: string) => void;
}

export default function WorkoutTracker({ onLogWorkout, onNavigate }: WorkoutTrackerProps) {
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [time, setTime] = useState(0); // seconds
  const [type, setType] = useState("Strength Training");
  const [heartRate, setHeartRate] = useState<number>(120);
  const [notes, setNotes] = useState("");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  // Active exercises during workout session
  const [exercises, setExercises] = useState<ExerciseLog[]>([
    { name: "Bench Press", sets: [{ reps: 10, weight: 60, completed: true }] },
  ]);

  const incrementRef = useRef<any>(null);

  useEffect(() => {
    if (isActive && !isPaused) {
      incrementRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      if (incrementRef.current) clearInterval(incrementRef.current);
    }
    return () => {
      if (incrementRef.current) clearInterval(incrementRef.current);
    };
  }, [isActive, isPaused]);

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
    setTime(0);
    setSuccessMessage(null);
    setExercises([{ name: "First Exercise", sets: [{ reps: 10, weight: 20, completed: true }] }]);
  };

  const handlePauseResume = () => {
    setIsPaused(!isPaused);
  };

  const handleAddExercise = () => {
    setExercises([
      ...exercises,
      { name: "New Exercise", sets: [{ reps: 10, weight: 10, completed: true }] },
    ]);
  };

  const handleRemoveExercise = (exIndex: number) => {
    setExercises(exercises.filter((_, i) => i !== exIndex));
  };

  const handleUpdateExerciseName = (exIndex: number, name: string) => {
    const updated = [...exercises];
    updated[exIndex].name = name;
    setExercises(updated);
  };

  const handleAddSet = (exIndex: number) => {
    const updated = [...exercises];
    updated[exIndex].sets.push({ reps: 10, weight: 10, completed: true });
    setExercises(updated);
  };

  const handleRemoveSet = (exIndex: number, setIndex: number) => {
    const updated = [...exercises];
    updated[exIndex].sets = updated[exIndex].sets.filter((_, i) => i !== setIndex);
    setExercises(updated);
  };

  const handleUpdateSet = (exIndex: number, setIndex: number, field: "reps" | "weight", value: number) => {
    const updated = [...exercises];
    updated[exIndex].sets[setIndex] = {
      ...updated[exIndex].sets[setIndex],
      [field]: value,
    };
    setExercises(updated);
  };

  const handleFinish = () => {
    setIsActive(false);
    
    // Estimate calories burned (e.g., 8 calories per minute average)
    const minutes = Math.max(1, Math.round(time / 60));
    const calculatedCalories = minutes * 8;

    const newLog: WorkoutLog = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      type,
      duration: minutes,
      caloriesBurned: calculatedCalories,
      averageHeartRate: heartRate || 130,
      notes,
      exercises,
    };

    onLogWorkout(newLog);
    
    // Set custom inline success message instead of raw window alert
    setSuccessMessage(`Logged! Burned ~${calculatedCalories} kcal in ${minutes} minutes.`);
    
    // Reset form
    setTime(0);
    setNotes("");
    setExercises([{ name: "Bench Press", sets: [{ reps: 10, weight: 60, completed: true }] }]);

    // Auto-fade success toast after 5 seconds
    setTimeout(() => {
      setSuccessMessage(null);
    }, 5000);
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [
      hrs > 0 ? String(hrs).padStart(2, "0") : null,
      String(mins).padStart(2, "0"),
      String(secs).padStart(2, "0"),
    ]
      .filter(Boolean)
      .join(":");
  };

  const workoutTypes = [
    "Strength Training",
    "Cardio",
    "Yoga",
    "HIIT",
    "Walking",
    "Cycling",
    "Custom Workouts"
  ];

  return (
    <div className="space-y-6">
      
      {/* Toast Notification */}
      {successMessage && (
        <div className="p-4 bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 rounded-2xl flex items-center gap-2 shadow-lg animate-fade-in relative overflow-hidden">
          <Sparkles className="w-5 h-5 text-emerald-400 flex-shrink-0 animate-bounce" />
          <span className="text-xs font-semibold">{successMessage}</span>
          <button 
            onClick={() => setSuccessMessage(null)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400/60 hover:text-emerald-400 text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* Active Workout Screen */}
      {isActive ? (
        <div className="glass-card rounded-3xl overflow-hidden relative">
          
          {/* Header Panel */}
          <div className="p-6 bg-gradient-to-r from-rose-500/20 to-rose-600/5 border-b border-white/10 text-white flex justify-between items-center">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-rose-300">Live Recording</span>
              <h3 className="text-xl font-bold">{type} Session</h3>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-400 animate-pulse" />
              <input
                type="number"
                value={heartRate}
                onChange={(e) => setHeartRate(Math.max(40, parseInt(e.target.value) || 120))}
                className="w-16 bg-white/10 text-white border border-white/10 rounded-lg px-2 py-1 text-center font-bold focus:outline-none focus:ring-1 focus:ring-rose-400"
              />
              <span className="text-xs font-semibold text-slate-300">BPM</span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Timer Visual */}
            <div className="text-center space-y-2 py-6 bg-white/5 border border-white/10 rounded-2xl relative overflow-hidden">
              <div className="absolute top-3 left-3 text-slate-400 flex items-center gap-1.5">
                <Timer className="w-4 h-4" />
                <span className="text-xs font-mono">Timer</span>
              </div>
              <h2 className="text-5xl font-black font-mono text-white tracking-widest">
                {formatTime(time)}
              </h2>
              <p className="text-xs text-slate-300 uppercase tracking-widest">
                {isPaused ? "Paused" : "Actively Tracking"}
              </p>
            </div>

            {/* Exercises Log Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-white text-sm">Exercises & Sets</h4>
                <button
                  onClick={handleAddExercise}
                  className="px-3 py-1.5 glass-btn-primary rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Exercise
                </button>
              </div>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                {exercises.map((ex, exIdx) => (
                  <div key={exIdx} className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                    <div className="flex justify-between items-center">
                      <input
                        type="text"
                        value={ex.name}
                        onChange={(e) => handleUpdateExerciseName(exIdx, e.target.value)}
                        className="font-semibold text-sm bg-transparent border-b border-dashed border-white/20 focus:border-emerald-400 focus:outline-none text-white w-2/3"
                      />
                      <button
                        onClick={() => handleRemoveExercise(exIdx)}
                        className="text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-4 gap-2 text-[10px] font-bold uppercase text-slate-400 text-center">
                        <span>Set</span>
                        <span>Weight (kg)</span>
                        <span>Reps</span>
                        <span>Action</span>
                      </div>

                      {ex.sets.map((set, setIdx) => (
                        <div key={setIdx} className="grid grid-cols-4 gap-2 items-center text-center">
                          <span className="text-xs font-mono font-bold text-slate-300">{setIdx + 1}</span>
                          <input
                            type="number"
                            value={set.weight || 0}
                            onChange={(e) => handleUpdateSet(exIdx, setIdx, "weight", Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full px-2 py-1 text-xs text-center border rounded-lg bg-slate-900/50 border-white/10 text-white focus:ring-1 focus:ring-emerald-400 focus:outline-none"
                          />
                          <input
                            type="number"
                            value={set.reps || 0}
                            onChange={(e) => handleUpdateSet(exIdx, setIdx, "reps", Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full px-2 py-1 text-xs text-center border rounded-lg bg-slate-900/50 border-white/10 text-white focus:ring-1 focus:ring-emerald-400 focus:outline-none"
                          />
                          <button
                            onClick={() => handleRemoveSet(exIdx, setIdx)}
                            className="mx-auto text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => handleAddSet(exIdx)}
                      className="w-full py-1 text-[11px] text-emerald-400 border border-dashed border-white/10 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
                    >
                      + Add Set
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes Section */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Session Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="How did this workout feel? Any personal milestones or challenges?"
                className="w-full px-4 py-2 text-xs rounded-xl border border-white/10 bg-slate-900/50 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all min-h-[60px]"
              />
            </div>

            {/* Tracker Actions */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <button
                onClick={handlePauseResume}
                className="py-3 px-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer text-slate-200"
              >
                {isPaused ? <Play className="w-4 h-4 text-emerald-400" /> : <Pause className="w-4 h-4 text-amber-400" />}
                {isPaused ? "Resume Session" : "Pause Session"}
              </button>

              <button
                onClick={handleFinish}
                className="py-3 px-4 glass-btn-primary rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-400/10 transition-all cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                Finish Workout
              </button>
            </div>

          </div>
        </div>
      ) : (
        /* Configuration Screen */
        <div className="glass-card p-6 border border-white/10 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Start Workout Tracking</h3>
            <p className="text-xs text-slate-300">Initialize a live fitness session to log real-time active metrics, sets, weights, reps, and heart rate values.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">Workout Discipline</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {workoutTypes.map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`p-3 rounded-2xl border text-center font-medium text-xs transition-all cursor-pointer ${
                      type === t
                        ? "border-emerald-400 bg-emerald-400/10 ring-1 ring-emerald-400 text-emerald-300"
                        : "border-white/10 hover:border-white/20 hover:bg-white/5 text-slate-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-emerald-400/10 border border-emerald-400/20 rounded-2xl flex gap-3">
              <Dumbbell className="text-emerald-400 w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-emerald-300">Ready to break a sweat?</h4>
                <p className="text-[11px] text-emerald-400/80 mt-0.5">
                  Click 'Begin Tracking Session' below to start the dynamic count-up timer. You can log all sets and weight numbers during the live workout.
                </p>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="w-full py-4 glass-btn-primary rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-400/20 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" /> Begin Tracking Session
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

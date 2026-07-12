import React, { useState } from "react";
import { UserProfile, FitnessGoal, ActivityLevel, WorkoutStyle } from "../types";
import { ArrowRight, ArrowLeft, Check, Compass, Dumbbell, Award, Target, Activity } from "lucide-react";

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState("Unspecified");
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [goal, setGoal] = useState<FitnessGoal>("General Fitness");
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>("Moderately Active");
  const [workoutStyle, setWorkoutStyle] = useState<WorkoutStyle>("Balanced Workout");
  const [workoutReminders, setWorkoutReminders] = useState(true);
  const [hydrationAlerts, setHydrationAlerts] = useState(true);
  const [sleepReminders, setSleepReminders] = useState(false);
  const [weeklyReports, setWeeklyReports] = useState(true);

  const totalSteps = 5;

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Complete onboarding and trigger parent action
      const profile: UserProfile = {
        name: name.trim() || "Gym Companion",
        age,
        gender,
        height,
        weight,
        goal,
        activityLevel,
        workoutStyle,
        notificationPreferences: {
          workoutReminders,
          hydrationAlerts,
          sleepReminders,
          weeklyReports,
        },
        hasCompletedOnboarding: true,
        isPremium: false,
      };
      onComplete(profile);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const goalsList: { value: FitnessGoal; title: string; desc: string }[] = [
    { value: "Weight Loss", title: "Lose Weight & Burn Fat", desc: "Build calorie deficits and elevate metabolic activity safely." },
    { value: "Muscle Gain", title: "Gain Lean Muscle", desc: "Focus on hypertrophy, strength progress, and protein targets." },
    { value: "Endurance", title: "Enhance Stamina", desc: "Improve cardiovascular endurance, lung capacity, and recovery." },
    { value: "General Fitness", title: "Active & Energetic", desc: "Maintain energy levels, joint flexibility, and everyday health." },
    { value: "Mental Clarity", title: "Zen & Recovery", desc: "Manage daily stress, improve sleep quality, and stretch mindfully." },
  ];

  const activityLevels: { value: ActivityLevel; title: string; desc: string }[] = [
    { value: "Sedentary", title: "Sedentary", desc: "Desk job, little to no regular recreational exercise." },
    { value: "Lightly Active", title: "Lightly Active", desc: "Light walking or workout 1-2 times a week." },
    { value: "Moderately Active", title: "Moderately Active", desc: "Dynamic active routine, sports/gym 3-5 days a week." },
    { value: "Very Active", title: "Very Active", desc: "Intense daily athletic conditioning, physical worker, or 6+ workouts/week." },
  ];

  const workoutStyles: { value: WorkoutStyle; icon: any; title: string }[] = [
    { value: "Strength Training", icon: Dumbbell, title: "Weightlifting & Hypertrophy" },
    { value: "Cardio/HIIT", icon: Activity, title: "HIIT, Sprinting & Endurance" },
    { value: "Yoga/Flexibility", icon: Compass, title: "Yoga, Pilates & Mobility" },
    { value: "Walking/Running", icon: Award, title: "Jogging, Hiking & Road Running" },
    { value: "Balanced Workout", icon: Target, title: "A customized hybrid mix of styles" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden" style={{ background: "radial-gradient(circle at 0% 0%, #1e293b 0%, #0f172a 100%)" }}>
      {/* Background Mesh Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/15 blur-[100px]"></div>
      <div className="pointer-events-none absolute top-1/2 -right-24 w-80 h-80 rounded-full bg-emerald-500/10 blur-[80px]"></div>
      <div className="pointer-events-none absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-rose-500/10 blur-[80px]"></div>

      <div className="w-full max-w-xl glass-card p-6 sm:p-8 flex flex-col justify-between transition-all relative z-10">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Step {step} of {totalSteps}
            </span>
            <span className="text-xs font-medium text-slate-300">
              {Math.round((step / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="flex-grow min-h-[360px] flex flex-col justify-center">
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-white">
                  Welcome to Aura
                </h1>
                <p className="text-slate-300">
                  Let's craft your personalized fitness profile. What should we call you?
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white/10 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(Math.max(1, parseInt(e.target.value) || 25))}
                      className="w-full px-4 py-3 rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl glass-input text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
                    >
                      <option value="Male" className="bg-slate-900 text-white">Male</option>
                      <option value="Female" className="bg-slate-900 text-white">Female</option>
                      <option value="Non-Binary" className="bg-slate-900 text-white">Non-Binary</option>
                      <option value="Unspecified" className="bg-slate-900 text-white">Prefer not to say</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">
                  Physical Statistics
                </h2>
                <p className="text-slate-300">
                  We use your height and weight to customize target calorie burns, hydration demands, and health ratios.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-slate-200">Height</span>
                    <span className="text-sm font-bold text-emerald-400">{height} cm</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="230"
                    value={height}
                    onChange={(e) => setHeight(parseInt(e.target.value))}
                    className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-slate-200">Weight</span>
                    <span className="text-sm font-bold text-emerald-400">{weight} kg</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="200"
                    value={weight}
                    onChange={(e) => setWeight(parseInt(e.target.value))}
                    className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div className="p-4 bg-emerald-400/10 rounded-2xl border border-emerald-400/20">
                  <div className="flex gap-3">
                    <Activity className="text-emerald-400 w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-emerald-300">Your Base BMI is {((weight) / ((height / 100) * (height / 100))).toFixed(1)}</h4>
                      <p className="text-xs text-emerald-400/80 mt-0.5">
                        Aura's AI Coach will adjust your workout programs and nutrition macro recommendations accordingly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">
                  What is your primary goal?
                </h2>
                <p className="text-slate-300">
                  Choose the objective that guides your workout programs and coaching advice.
                </p>
              </div>

              <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                {goalsList.map((g) => (
                  <button
                    key={g.value}
                    onClick={() => setGoal(g.value)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between transition-all cursor-pointer ${
                      goal === g.value
                        ? "border-emerald-400 bg-emerald-400/10 text-emerald-300"
                        : "border-white/10 hover:border-white/20 hover:bg-white/5"
                    }`}
                  >
                    <div className="space-y-1">
                      <h3 className="font-semibold text-white">{g.title}</h3>
                      <p className="text-xs text-slate-300">{g.desc}</p>
                    </div>
                    {goal === g.value && (
                      <div className="bg-emerald-400 text-slate-900 rounded-full p-1 flex-shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">
                  Activity Level & Style
                </h2>
                <p className="text-slate-300">
                  Tell us about your daily activity routine and what training styles you love.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-200 mb-2">
                    Current Lifestyle
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {activityLevels.map((act) => (
                      <button
                        key={act.value}
                        onClick={() => setActivityLevel(act.value)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          activityLevel === act.value
                            ? "border-emerald-400 bg-emerald-400/10 ring-1 ring-emerald-400"
                            : "border-white/10 hover:border-white/20 hover:bg-white/5"
                        }`}
                      >
                        <span className="block font-medium text-xs text-white">{act.title}</span>
                        <span className="block text-[10px] text-slate-300 mt-1 line-clamp-2 leading-snug">{act.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-200 mb-2">
                    Preferred Style
                  </label>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {workoutStyles.map((style) => {
                      const IconComp = style.icon;
                      return (
                        <button
                          key={style.value}
                          onClick={() => setWorkoutStyle(style.value)}
                          className={`flex-shrink-0 px-4 py-3 rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
                            workoutStyle === style.value
                              ? "border-emerald-400 bg-emerald-400 text-slate-900 font-bold"
                              : "border-white/10 hover:border-white/20 hover:bg-white/5 text-slate-300"
                          }`}
                        >
                          <IconComp className="w-4 h-4" />
                          <span className="text-xs font-medium">{style.value}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">
                  Notifications & Review
                </h2>
                <p className="text-slate-300">
                  Ensure you remain motivated on your journey. Tailor your notifications.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl">
                    <div>
                      <h4 className="text-sm font-medium text-white">Workout Reminders</h4>
                      <p className="text-xs text-slate-300">Reminders on chosen workout days</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={workoutReminders}
                      onChange={(e) => setWorkoutReminders(e.target.checked)}
                      className="w-4 h-4 text-emerald-400 bg-white/10 border-white/20 rounded focus:ring-emerald-400"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl">
                    <div>
                      <h4 className="text-sm font-medium text-white">Hydration Reminders</h4>
                      <p className="text-xs text-slate-300">Gentle reminders to log hourly water intake</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={hydrationAlerts}
                      onChange={(e) => setHydrationAlerts(e.target.checked)}
                      className="w-4 h-4 text-emerald-400 bg-white/10 border-white/20 rounded focus:ring-emerald-400"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl">
                    <div>
                      <h4 className="text-sm font-medium text-white">Sleep Alerts</h4>
                      <p className="text-xs text-slate-300">Bedtime warnings to maximize overnight recovery</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={sleepReminders}
                      onChange={(e) => setSleepReminders(e.target.checked)}
                      className="w-4 h-4 text-emerald-400 bg-white/10 border-white/20 rounded focus:ring-emerald-400"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl">
                    <div>
                      <h4 className="text-sm font-medium text-white">Weekly Performance Reports</h4>
                      <p className="text-xs text-slate-300">Direct analytics about streaks and challenges</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={weeklyReports}
                      onChange={(e) => setWeeklyReports(e.target.checked)}
                      className="w-4 h-4 text-emerald-400 bg-white/10 border-white/20 rounded focus:ring-emerald-400"
                    />
                  </div>
                </div>

                <div className="text-xs text-slate-400 text-center italic mt-2">
                  By completing onboarding, your baseline metrics will initialize immediately.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-8 pt-4 border-t border-white/10">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              step === 1
                ? "text-slate-600 cursor-not-allowed opacity-40"
                : "text-slate-300 hover:bg-white/5"
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <button
            onClick={nextStep}
            disabled={step === 1 && !name.trim()}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold glass-btn-primary active:scale-95 transition-all cursor-pointer ${
              step === 1 && !name.trim() ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {step === totalSteps ? "Generate My Plan" : "Continue"}{" "}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

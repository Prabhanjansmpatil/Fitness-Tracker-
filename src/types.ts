export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  height: number; // in cm
  weight: number; // in kg
  goal: FitnessGoal;
  activityLevel: ActivityLevel;
  workoutStyle: WorkoutStyle;
  notificationPreferences: {
    workoutReminders: boolean;
    hydrationAlerts: boolean;
    sleepReminders: boolean;
    weeklyReports: boolean;
  };
  hasCompletedOnboarding: boolean;
  isPremium: boolean;
}

export type FitnessGoal = "Weight Loss" | "Muscle Gain" | "Endurance" | "General Fitness" | "Mental Clarity";

export type ActivityLevel = "Sedentary" | "Lightly Active" | "Moderately Active" | "Very Active";

export type WorkoutStyle = "Strength Training" | "Cardio/HIIT" | "Yoga/Flexibility" | "Balanced Workout" | "Walking/Running";

export interface FitnessGoals {
  weightTarget: number; // kg
  dailySteps: number;
  dailyWater: number; // mL
  dailySleep: number; // hours
  dailyCalories: number; // kcal
  weeklyWorkouts: number;
}

export interface WorkoutLog {
  id: string;
  date: string; // ISO string
  type: string; // "Strength Training" | "Cardio" | "Yoga" | "HIIT" | etc.
  duration: number; // in minutes
  caloriesBurned: number;
  averageHeartRate?: number;
  notes?: string;
  exercises: ExerciseLog[];
}

export interface ExerciseLog {
  name: string;
  sets: ExerciseSet[];
}

export interface ExerciseSet {
  reps?: number;
  weight?: number; // kg
  duration?: number; // seconds for cardio/planks
  completed: boolean;
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  category: string;
  duration: number; // minutes
  calories: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  equipment: string[];
  exercises: string[];
  image: string;
}

export interface MealLog {
  id: string;
  date: string;
  mealType: "Breakfast" | "Lunch" | "Dinner" | "Snack";
  name: string;
  calories: number;
  portionSize: string;
  protein: number; // g
  carbs: number; // g
  fat: number; // g
}

export interface WaterLog {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number; // mL
}

export interface SleepLog {
  id: string;
  date: string; // YYYY-MM-DD
  duration: number; // hours
  quality: number; // 1-5 stars
  bedtime: string; // HH:MM
  waketime: string; // HH:MM
  notes?: string;
}

export interface StepLog {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface Streak {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string; // date unlocked
  category: "steps" | "workouts" | "hydration" | "streak" | "general";
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  type: "steps" | "workouts" | "hydration" | "calories";
  target: number;
  currentValue: number;
  startDate: string;
  endDate: string;
  joined: boolean;
  completed: boolean;
  rewardBadgeId?: string;
}

export interface WearableDevice {
  id: string;
  name: string;
  type: "Smartwatch" | "Fitness Band" | "Heart Rate Monitor";
  status: "Connected" | "Disconnected" | "Syncing";
  lastSynced: string; // ISO or human readable
}

export interface ChatMessage {
  id: string;
  sender: "user" | "coach";
  text: string;
  timestamp: string;
}

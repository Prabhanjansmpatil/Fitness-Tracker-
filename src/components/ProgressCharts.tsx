import React, { useState } from "react";
import { WorkoutLog, MealLog, WaterLog, SleepLog } from "../types";
import { TrendingUp, BarChart2 } from "lucide-react";

interface ProgressChartsProps {
  workoutLogs: WorkoutLog[];
  mealLogs: MealLog[];
  waterLogs: WaterLog[];
  sleepLogs: SleepLog[];
}

type ChartCategory = "Steps" | "Calories" | "Water" | "Sleep";

export default function ProgressCharts({
  workoutLogs,
  mealLogs,
  waterLogs,
  sleepLogs,
}: ProgressChartsProps) {
  const [activeCategory, setActiveCategory] = useState<ChartCategory>("Steps");

  // Weekly trends data corresponding to the selected category
  const weeklyData: Record<ChartCategory, { day: string; value: number; label: string }[]> = {
    Steps: [
      { day: "Mon", value: 6500, label: "6.5k" },
      { day: "Tue", value: 8200, label: "8.2k" },
      { day: "Wed", value: 10400, label: "10.4k" },
      { day: "Thu", value: 7100, label: "7.1k" },
      { day: "Fri", value: 9300, label: "9.3k" },
      { day: "Sat", value: 11500, label: "11.5k" },
      { day: "Sun", value: 8900, label: "8.9k" },
    ],
    Calories: [
      { day: "Mon", value: 2100, label: "2.1k" },
      { day: "Tue", value: 1850, label: "1.85k" },
      { day: "Wed", value: 2400, label: "2.4k" },
      { day: "Thu", value: 1950, label: "1.95k" },
      { day: "Fri", value: 2200, label: "2.2k" },
      { day: "Sat", value: 2600, label: "2.6k" },
      { day: "Sun", value: 2050, label: "2.05k" },
    ],
    Water: [
      { day: "Mon", value: 1800, label: "1.8L" },
      { day: "Tue", value: 2200, label: "2.2L" },
      { day: "Wed", value: 2500, label: "2.5L" },
      { day: "Thu", value: 2000, label: "2.0L" },
      { day: "Fri", value: 2400, label: "2.4L" },
      { day: "Sat", value: 2800, label: "2.8L" },
      { day: "Sun", value: 2100, label: "2.1L" },
    ],
    Sleep: [
      { day: "Mon", value: 6.5, label: "6.5h" },
      { day: "Tue", value: 7.2, label: "7.2h" },
      { day: "Wed", value: 8.0, label: "8h" },
      { day: "Thu", value: 6.8, label: "6.8h" },
      { day: "Fri", value: 7.5, label: "7.5h" },
      { day: "Sat", value: 8.5, label: "8.5h" },
      { day: "Sun", value: 7.8, label: "7.8h" },
    ],
  };

  const currentDataset = weeklyData[activeCategory];
  const maxVal = Math.max(...currentDataset.map((d) => d.value)) * 1.15 || 100;

  // Chart layout config
  const chartHeight = 160;
  const chartWidth = 320;
  const padding = 20;

  const points = currentDataset.map((d, index) => {
    const x = padding + (index * (chartWidth - padding * 2)) / (currentDataset.length - 1);
    const y = chartHeight - padding - (d.value * (chartHeight - padding * 2)) / maxVal;
    return { x, y, label: d.label, day: d.day };
  });

  const polylinePath = points.map((p) => `${p.x},${p.y}`).join(" ");

  const colorThemes: Record<ChartCategory, { stroke: string; fill: string; accent: string }> = {
    Steps: { stroke: "#34d399", fill: "rgba(52, 211, 153, 0.08)", accent: "bg-emerald-400" },
    Calories: { stroke: "#fb7185", fill: "rgba(251, 113, 133, 0.08)", accent: "bg-rose-400" },
    Water: { stroke: "#60a5fa", fill: "rgba(96, 165, 250, 0.08)", accent: "bg-blue-400" },
    Sleep: { stroke: "#a78bfa", fill: "rgba(167, 139, 250, 0.08)", accent: "bg-indigo-400" },
  };

  const currentTheme = colorThemes[activeCategory];

  return (
    <div className="space-y-6">
      
      {/* Category selector */}
      <div className="grid grid-cols-4 gap-2">
        {(["Steps", "Calories", "Water", "Sleep"] as ChartCategory[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
              activeCategory === cat
                ? "border-emerald-500/30 bg-emerald-400/10 text-emerald-300 font-bold glass-card"
                : "border-white/5 bg-white/5 text-slate-400 hover:text-white hover:border-white/20 glass-card"
            }`}
          >
            <span className="block text-xs">{cat}</span>
          </button>
        ))}
      </div>

      {/* SVG Line/Area Spline Visualizer */}
      <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-6">
        
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Weekly Performance Trends</span>
            <h3 className="text-base font-bold text-white flex items-center gap-1.5 mt-0.5">
              <TrendingUp className="w-4 h-4 text-emerald-400" /> {activeCategory} Progress Chart
            </h3>
          </div>
          <div className="flex gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${currentTheme.accent} self-center`}></span>
            <span className="text-xs text-slate-400 font-semibold">{activeCategory} Metrics</span>
          </div>
        </div>

        {/* Responsive Chart Stage */}
        <div className="w-full flex justify-center">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full max-w-md overflow-visible"
          >
            {/* Gridlines */}
            <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3,3" />
            <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3,3" />
            <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="rgba(255, 255, 255, 0.15)" />

            {/* Area Fill */}
            <path
              d={`M ${points[0].x} ${chartHeight - padding} L ${polylinePath} L ${points[points.length - 1].x} ${chartHeight - padding} Z`}
              fill={currentTheme.fill}
            />

            {/* Stroke Line */}
            <path
              d={`M ${polylinePath}`}
              fill="none"
              stroke={currentTheme.stroke}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive Data Dots & Value Labels */}
            {points.map((p, idx) => (
              <g key={idx}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="4.5"
                  fill="#1a1e2b"
                  stroke={currentTheme.stroke}
                  strokeWidth="2.5"
                />
                <text
                  x={p.x}
                  y={p.y - 10}
                  textAnchor="middle"
                  className="fill-slate-300 font-mono text-[8.5px] font-bold"
                >
                  {p.label}
                </text>
                <text
                  x={p.x}
                  y={chartHeight - 4}
                  textAnchor="middle"
                  className="fill-slate-400 font-semibold text-[9px]"
                >
                  {p.day}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Analytics Insight Summary Card */}
      <div className="glass-card p-4 border border-white/10 flex gap-4">
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-300 flex-shrink-0 self-center">
          <BarChart2 className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-white">Consistency Quotient</h4>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Your daily {activeCategory.toLowerCase()} logs are showing positive upward curves. Maintaining these thresholds for another 5 days will solidify this metabolic routine.
          </p>
        </div>
      </div>

    </div>
  );
}

"use client";

import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  ChartOptions,
  ScriptableContext,
} from "chart.js";
import { useAppStore } from "../hooks/useAppStore";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function IntoleranceTrendsChart() {
  const { state } = useAppStore();
  const streakDays = Math.max(1, state.streakCount);
  const [filterDays, setFilterDays] = useState<number>(7);

  const startDay = Math.max(1, streakDays - filterDays + 1);
  const labels = Array.from({ length: filterDays }, (_, i) => `D${startDay + i}`);
  
  const symptomsArray = Array.from({ length: filterDays }, (_, i) => {
    const day = startDay + i;
    const daySymptoms = state.loggedSymptoms.filter(s => s.dayNumber === day);
    if (daySymptoms.length === 0) return null;
    return daySymptoms.map(s => s.symptoms.join(", ")).join(" | ") || null;
  });

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: "Symptom Severity",
        data: Array.from({ length: filterDays }, (_, i) => {
          const day = startDay + i;
          const daySymptoms = state.loggedSymptoms.filter(s => s.dayNumber === day);
          if (daySymptoms.length > 0) {
            return Math.max(...daySymptoms.map(s => s.severity));
          }
          return 0; // No symptoms, 0 severity
        }),
        backgroundColor: (context: ScriptableContext<"bar">) => {
          const symptom = symptomsArray[context.dataIndex];
          return symptom
            ? "#8ac590" /* primary-container */
            : "#c9e8c3"; /* secondary-container */
        },
        borderColor: "transparent",
        borderWidth: 0,
        borderRadius: 6,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        enabled: true,
        // @ts-expect-error chartjs types
        callbacks: {
          // @ts-expect-error chartjs types
          label: (context) => {
            const symptom = symptomsArray[context.dataIndex];
            return symptom ? `Severity: ${context.formattedValue} (${symptom})` : `No Symptoms Recorded`;
          },
        },
      },
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        display: true,
        beginAtZero: true,
        max: 5,
        grid: {
          color: "rgba(113, 121, 111, 0.1)", // outline-variant with opacity
        },
        ticks: {
          stepSize: 1,
          color: "#71796f", // outline
          padding: 8,
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#71796f", // outline
        },
      },
    },
  };

  return (
    <section className="relative w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
      <div className="bg-white rounded-[28px] shadow-sm border border-secondary/20 relative overflow-hidden p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-[20px] text-primary">
            Intolerance Trends
          </h3>
          <div className="flex bg-[#f8fafc] border border-secondary/20 rounded-full p-1 shadow-sm">
            {[3, 7, 14].map((days) => (
              <button
                key={days}
                onClick={() => setFilterDays(days)}
                className={`px-3 py-1 rounded-full text-[12px] font-bold transition-all ${
                  filterDays === days
                    ? "bg-primary text-white shadow-sm"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {days}D
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-[20px] bg-[#f8fafc] p-4 shadow-inner border border-secondary/5 mt-1">
          <div className="h-48 w-full">
            <Bar options={options} data={chartData} />
          </div>
        </div>
      </div>
    </section>
  );
}

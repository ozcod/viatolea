"use client";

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

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const data = {
  labels: ["M", "T", "W", "T", "F", "S", "S"],
  datasets: [
    {
      label: "Symptom Severity",
      data: [1, 2, 4.5, 1.5, 2.5, 4, 2.25],
      // Mocking symptom peaks
      symptoms: [null, null, "Bloating", null, null, "Headache", null] as (
        | string
        | null
      )[],
      backgroundColor: (context: ScriptableContext<"bar">) => {
        const symptom = (context.dataset.symptoms as (string | null)[])?.[
          context.dataIndex
        ];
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
      // @ts-ignore
      callbacks: {
        // @ts-ignore
        label: (context) => `Severity: ${context.formattedValue}`,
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
        drawBorder: false,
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

export default function IntoleranceTrendsChart() {
  return (
    <section className="space-y-md">
      <div className="flex items-center justify-between">
        <h3 className="font-headline-sm text-headline-sm text-on-surface">
          Intolerance Trends
        </h3>
        <button className="flex items-center font-label-lg text-label-lg text-primary">
          Last 7 Days{" "}
          <span className="material-symbols-outlined ml-1">expand_more</span>
        </button>
      </div>
      <div className="rounded-xl bg-surface-container-lowest p-lg shadow-[0_4px_12px_rgba(75,32,44,0.04)]">
        <div className="h-48 w-full">
          <Bar options={options} data={data} />
        </div>
      </div>
    </section>
  );
}

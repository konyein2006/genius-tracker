"use client";

import { Category } from "@/count/types/expense";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
  Title,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function ExpenseChart({
  categoryTotals,
}: {
  categoryTotals: Record<Category, { amount: number; color: string }>;
}) {
  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: "Expense",
        data: Object.values(categoryTotals).map((item) => item.amount),
        backgroundColor: Object.values(categoryTotals).map(
          (item) => item.color,
        ),
        borderWidth: 1,
      },
    ],
  };

  const options: ChartOptions<"pie"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Personal Expense Tracker",
      },
    },
  };

  const totalAmount = Object.values(categoryTotals)
    .map((item) => item.amount)
    .reduce((total, num) => total + num, 0);

  return (
    <div className="space-y-10">
      <h2 className="text-2xl font-thin">Expenses Tracker Chart</h2>
      {totalAmount === 0 ? (
        <p className="text-center text-amber-600 py-12">
          No expense recorded yet. Add an expense to view your category
          breakdown.
        </p>
      ) : (
        <div className="h-96 w-full my-6">
          <Pie data={data} options={options} />
        </div>
      )}
    </div>
  );
}

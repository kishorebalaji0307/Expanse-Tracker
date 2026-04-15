import React from "react";
import { Pie } from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function MyChart({ income, expenses }) {

  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [Number(income), Number(expenses)],
    backgroundColor: ["#8B5CF6", "#F43F5E"],
hoverBackgroundColor: ["#7C3AED", "#E11D48"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <h2>Income vs Expense</h2>
      <Pie data={data} />
    </div>
  );
}
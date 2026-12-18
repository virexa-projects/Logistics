"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  {
    year: "2024",
    reported: 13869,
    recovered: 1409,
  },
  {
    year: "2025 (to Nov 30)",
    reported: 18829,
    recovered: 1332,
  },
];

export default function RailwayLostLuggageChart() {
  return (
    <div className="h-[450px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip
            formatter={(value) => new Intl.NumberFormat("en-IN").format(value)}
          />
          <Legend />
          <Bar
            dataKey="reported"
            name="Items reported lost"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="recovered"
            name="Items recovered & returned"
            fill="#10b981"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

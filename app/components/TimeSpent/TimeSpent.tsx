import React from "react";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { formatTime } from "./formatTime";

const chartData = [
  { name: "Mathematics", value: 45, color: "#FFC107" },
  { name: "Physics", value: 62, color: "#4285F4" },
  { name: "Biology", value: 122, color: "#8B3DFF" },
  { name: "Language", value: 40, color: "#FF005C" },
];

export default function TimeSpent() {
  return (
    <div>
      <h3 className="font-bold text-xl mb-4">Time Spent</h3>

      <div className="bg-[#fafafa] rounded-3xl p-6 shadow-sm">
        <h4 className="text-center text-blue-500 font-semibold">
          Good job, keep going!
        </h4>

        <div className="w-full h-[220px] md:h-[250px]">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={2}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>

              <text
                x="50%"
                y="46%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="20"
                fontWeight="600"
              >
                4 hours
              </text>

              <text
                x="50%"
                y="58%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="18"
              >
                35 mins
              </text>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {chartData.map((item) => (
            <div key={item.name} className="flex items-center gap-3 text-sm">
              <div
                className="w-4 h-4 rounded"
                style={{
                  background: item.color,
                }}
              />

              <span>
                {item.name} - {formatTime(item.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

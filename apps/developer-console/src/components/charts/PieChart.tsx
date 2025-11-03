"use client"

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"

const data = [
  { name: "Group A", value: 45 },
  { name: "Group B", value: 23 },
  { name: "Group C", value: 15 },
  { name: "Group D", value: 17 },
]
const COLORS = ["#8a3be2", "#7EFF9A", "#4285F4", "#FBBC04"]

const CelerfiPieChart = () => {
  return (
    <ResponsiveContainer width="100%" height={159}>
      <PieChart width={151}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={70}
          cornerRadius={45}
          paddingAngle={8}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${entry.name}`}
              fill={COLORS[index % COLORS.length]}
              stroke=""
            />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}

export default CelerfiPieChart

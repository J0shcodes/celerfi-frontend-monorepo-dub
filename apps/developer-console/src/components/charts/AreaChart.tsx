"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"

const data = [
  {
    name: "Apr",
    uv: 10,
    pv: 2400,
    amt: 2400,
  },
  {
    name: "May",
    uv: 20,
    pv: 1398,
    amt: 2210,
  },
  {
    name: "Jun",
    uv: 20,
    pv: 9800,
    amt: 2290,
  },
  {
    name: "Jul",
    uv: 35,
    pv: 3908,
    amt: 2000,
  },
  {
    name: "Aug",
    uv: 55,
    pv: 4800,
    amt: 2181,
  },
  {
    name: "Sep",
    uv: 100,
    pv: 3800,
    amt: 2500,
  },
  {
    name: "Oct",
    uv: 85,
    pv: 4300,
    amt: 2100,
  },
  {
    name: "Nov",
    uv: 89,
    pv: 4300,
    amt: 2100,
  },
  {
    name: "Dec",
    uv: 77,
    pv: 4300,
    amt: 2100,
  },
  {
    name: "Jan",
    uv: 93,
    pv: 4300,
    amt: 2100,
  },
  {
    name: "Feb",
    uv: 75,
    pv: 4300,
    amt: 2100,
  },
  {
    name: "Mar",
    uv: 72,
    pv: 4300,
    amt: 2100,
  },
]

const CelerFiAreaChart = ({ height }: { height: number }) => {
  return (
    <section style={{ width: "100%" }}>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart
          width={500}
          height={height}
          data={data}
          syncId="anyId"
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              {/* Top color (same as stroke) */}
              <stop offset="0%" stopColor="#3694EB" stopOpacity={0.8} />
              {/* Bottom color (same as fill) */}
              <stop offset="100%" stopColor="#151B28" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <YAxis />
          {/* <Tooltip /> */}
          <Area
            // type="monotone"
            dataKey="uv"
            stroke="#3694EB"
            fill="url(#colorUv)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </section>
  )
}

export default CelerFiAreaChart

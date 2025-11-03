import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { useId } from "react"

// #region Sample data
const data = [
  {
    name: "Apr",
    uv: 10,
    pv: 0,
  },
  {
    name: "May",
    uv: 20,
    pv: 10,
  },
  {
    name: "Jun",
    uv: 20,
    pv: 10,
  },
  {
    name: "Jul",
    uv: 65,
    pv: 27,
  },
  {
    name: "Aug",
    uv: 105,
    pv: 90,
  },
  {
    name: "Sep",
    uv: 90,
    pv: 80,
  },
  {
    name: "Oct",
    uv: 93,
    pv: 80,
  },
  {
    name: "Nov",
    uv: 89,
    pv: 78,
  },
  {
    name: "Dec",
    uv: 80,
    pv: 75,
  },
  {
    name: "Jan",
    uv: 87,
    pv: 79,
  },
  {
    name: "Feb",
    uv: 75,
    pv: 35,
  },
  {
    name: "Mar",
    uv: 72,
    pv: 32,
  },
]
// #endregion
const CelerfiStackedAreaChart = ({
  height,
  stroke1,
  stroke2,
}: {
  height: number
  stroke1: string
  stroke2: string
}) => {
  const uniqueId = useId()
  const uvGradientId = `colorUv-${uniqueId}`
  const pvGradientId = `colorPv-${uniqueId}`

  return (
    <section style={{ width: "100%" }}>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart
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
            <linearGradient id={uvGradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke1} stopOpacity={0.8} />
              <stop offset="100%" stopColor="#151B28" stopOpacity={0.1} />
            </linearGradient>

            <linearGradient id={pvGradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke2} stopOpacity={0.8} />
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
            stroke={stroke1}
            fill={`url(#${uvGradientId})`}
            stackId="1"
          />
          <Area
            // type="monotone"
            dataKey="pv"
            stroke={stroke2}
            fill={`url(#${pvGradientId})`}
            stackId="2"
          />
        </AreaChart>
      </ResponsiveContainer>
    </section>
  )
}

export default CelerfiStackedAreaChart

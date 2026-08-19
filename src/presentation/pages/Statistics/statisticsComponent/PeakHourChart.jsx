import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import '../statisticsStyle/middle.css'

export default function PeakHourChart({ data, peakHourAt }) {
  return (
    <div className="chart-card large-chart">
      <h2>Peak Hours{peakHourAt ? ` - ${peakHourAt}` : ""}</h2>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--color-chart-grid)"
            />

            <XAxis dataKey="time" tick={{ fill: "var(--color-chart-axis)", fontWeight: 700 }} />

            <YAxis
              domain={[0, (dataMax) => dataMax === 0 ? 1 : Math.ceil(dataMax * 1.25)]}
              tick={{ fill: "var(--color-chart-axis)", fontWeight: 700 }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="visitors"
              stroke="var(--color-chart-line)"
              strokeWidth={2}
              dot={{
                r: 5,
                fill: "var(--color-chart-line)",
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

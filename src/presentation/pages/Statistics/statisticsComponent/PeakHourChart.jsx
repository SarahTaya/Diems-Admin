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

const data = [
  { time: "9 AM", visitors: 120 },
  { time: "11 AM", visitors: 180 },
  { time: "1 PM", visitors: 260 },
  { time: "3 PM", visitors: 420 },
  { time: "5 PM", visitors: 600 },
];

export default function PeakHourChart() {
  return (
    <div className="chart-card large-chart">
      <h2>Peak Hours</h2>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="time" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="visitors"
              stroke="#0f6b3d"
              strokeWidth={2}
              dot={{
                r: 5,
                fill: "#0f6b3d",
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
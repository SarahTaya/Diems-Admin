import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { time: "9:00 AM", sales: 10 },
  { time: "12:00 PM", sales: 60 },
  { time: "1:30 PM", sales: 30 },
  { time: "3:00 PM", sales: 75 },
  { time: "3:30 PM", sales: 28 },
  { time: "6:00 PM", sales: 170 },
];

export default function DailySalesChart() {
  return (
    <div className="mini-line-chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" tick={{ fontSize: 9 }} />
          <YAxis tick={{ fontSize: 9 }} width={28} />
          <Tooltip />
          <Line
            type="monotone"
  dataKey="sales"
  stroke="#0f6b3d"
  strokeWidth={2}
  dot={{ r: 4, fill: "#0f6b3d" }}
  label={{
    position: "top",
    fontSize: 10,
    fill: "#0b386d",
  }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const data = [
  { day: "Mon", visitors: 440, color: "#8b5cf6" },
  { day: "Tue", visitors: 240, color: "#a7dfc2" },
  { day: "Wed", visitors: 320, color: "#2563eb" },
  { day: "Thu", visitors: 180, color: "#06b6d4" },
  { day: "Fri", visitors: 520, color: "#ef4444" },
  { day: "Sat", visitors: 600, color: "#f59e0b" },
  { day: "Sun", visitors: 350, color: "#2f855a" },
];

export default function BusyDayChart() {
  return (
    <div className="chart-card small-chart">
      <h2>The Most Busy Day In The Week</h2>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="visitors"
              barSize={26}
              radius={[8, 8, 0, 0]}
            >
              {data.map((item) => (
                <Cell key={item.day} fill={item.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
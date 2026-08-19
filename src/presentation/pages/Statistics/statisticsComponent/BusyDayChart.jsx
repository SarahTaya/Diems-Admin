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

const colors = [
  "var(--color-chart-purple)", "var(--color-chart-mint)",
  "var(--color-chart-blue)", "var(--color-chart-cyan)",
  "var(--color-chart-red)", "var(--color-chart-orange)",
  "var(--color-chart-green)",
];

export default function BusyDayChart({ data }) {
  return (
    <div className="chart-card small-chart">
      <h2>The Most Busy Day In The Week</h2>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--color-chart-grid)" />
            <XAxis dataKey="day" tick={{ fill: "var(--color-chart-axis)", fontWeight: 700 }} />
            <YAxis tick={{ fill: "var(--color-chart-axis)", fontWeight: 700 }} />
            <Tooltip />

            <Bar
              dataKey="visitors"
              barSize={26}
              radius={[8, 8, 0, 0]}
            >
              {data.map((item, index) => (
                <Cell key={item.day} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

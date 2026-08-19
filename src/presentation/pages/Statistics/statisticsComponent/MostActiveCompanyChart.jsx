import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from "recharts";
import '../statisticsStyle/bottom.css'

const colors = [
  "var(--color-chart-green)",
  "var(--color-chart-blue)",
  "var(--color-chart-pink)",
  "var(--color-chart-cyan)",
];

export default function MostActiveCompanyChart({ data }) {
  const formatCompanyName = (name) =>
    name.length > 20 ? `${name.slice(0, 18)}...` : name;

  return (
    <div className="bottom-card active-company-card">
      <h2>Most Active Company</h2>

      <div className="active-chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 12, left: 4, bottom: 5 }}
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              width={125}
              tickFormatter={formatCompanyName}
              tick={{ fontSize: 10, fontWeight: 700, fill: "var(--color-chart-axis)" }}
            />
            <Tooltip />

            <Bar dataKey="value" barSize={14} radius={[0, 8, 8, 0]}>
              {data.map((item, index) => (
                <Cell key={item.name} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

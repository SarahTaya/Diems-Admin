import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import '../statisticsStyle/bottom.css'
const colors = [
  "#2563eb",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
  "#ef4444",
  "#ec4899",
  "#84cc16",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#eab308",
];

export default function CompanySectorsChart({ data }) {
  return (
    <div className="bottom-card sectors-card">
      <h2>Companies Sectors</h2>

      <div className="donut-card-content sectors-card-content">
        <ResponsiveContainer width="46%" height={175}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={68}
            >
              {data.map((item, index) => (
                <Cell key={item.name} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="chart-legend">
          {data.map((item, index) => (
            <div className="legend-row" key={item.name}>
              <span>{item.name}</span>
              <i style={{ backgroundColor: colors[index % colors.length] }}></i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import '../statisticsStyle/bottom.css'
const data = [
  { name: "Technology", value: 35, color: "#2563eb" },
  { name: "Industrial", value: 25, color: "#f59e0b" },
  { name: "Food", value: 20, color: "#8b5cf6" },
  { name: "Culture", value: 15, color: "#06b6d4" },
  { name: "Others", value: 5, color: "#10b981" },
];

export default function CompanySectorsChart() {
  return (
    <div className="bottom-card">
      <h2>Companies Sectors</h2>

      <div className="donut-card-content">
        <ResponsiveContainer width="65%" height={190}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={75}
            >
              {data.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="chart-legend">
          {data.map((item) => (
            <div className="legend-row" key={item.name}>
              <span>{item.name}</span>
              <i style={{ backgroundColor: item.color }}></i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
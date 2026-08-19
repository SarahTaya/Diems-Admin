import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import '../statisticsStyle/bottom.css'
export default function AcceptedCompaniesChart({ data }) {
  const chartData = [
    { name: "Accepting", value: data?.accepted ?? 0, color: "var(--color-chart-green)" },
    { name: "Refused", value: data?.rejected ?? 0, color: "var(--color-chart-red)" },
  ];
  return (
    <div className="bottom-card">
      <h2>Percentage of accepted and rejected companies</h2>

      <div className="donut-card-content">
        <ResponsiveContainer width="65%" height={190}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              innerRadius={55}
              outerRadius={78}
              paddingAngle={2}
            >
              {chartData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="chart-legend">
          {chartData.map((item) => (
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

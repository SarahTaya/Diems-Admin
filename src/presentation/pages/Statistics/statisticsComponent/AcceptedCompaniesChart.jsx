import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import '../statisticsStyle/bottom.css'
const data = [
  { name: "Accepting", value: 80, color: "#45a66f" },
  { name: "Refused", value: 20, color: "#e11d1d" },
];

export default function AcceptedCompaniesChart() {
  return (
    <div className="bottom-card">
      <h2>Percentage of accepted and rejected companies</h2>

      <div className="donut-card-content">
        <ResponsiveContainer width="65%" height={190}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={55}
              outerRadius={78}
              paddingAngle={2}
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
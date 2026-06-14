import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Families", value: 45, color: "#f59e0b" },
  { name: "VIP", value: 25, color: "#0b386d" },
  { name: "Dividual", value: 20, color: "#0f6b3d" },
  { name: "Special", value: 10, color: "#ef4444" },
];

export default function TicketTypeDonutChart() {
  return (
    <div className="donut-chart-layout">
      <div className="donut-chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={28}
              outerRadius={42}
              paddingAngle={2}
            >
              {data.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="donut-legend">
        {data.map((item) => (
          <div className="legend-item" key={item.name}>
            <span>{item.name}</span>
            <i style={{ backgroundColor: item.color }}></i>
          </div>
        ))}
      </div>
    </div>
  );
}
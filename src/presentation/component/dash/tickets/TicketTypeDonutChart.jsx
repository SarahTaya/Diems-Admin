import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const colors = [
  "var(--color-chart-orange)",
  "var(--color-chart-red)",
  "var(--color-chart-purple)",
  "var(--color-chart-cyan)",
];

export default function TicketTypeDonutChart({ data = [] }) {
  const chartData = data.map((item, index) => ({
    ...item,
    color: colors[index % colors.length],
  }));

  return (
    <div className="donut-chart-layout">
      <div className="donut-chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="55%"
              outerRadius="82%"
              paddingAngle={2}
            >
              {chartData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value}%`, "Sales"]} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="donut-legend">
        {chartData.map((item) => (
          <div className="legend-item" key={item.name}>
            <span>{item.name} ({item.value}%)</span>
            <i style={{ backgroundColor: item.color }}></i>
          </div>
        ))}
      </div>
    </div>
  );
}

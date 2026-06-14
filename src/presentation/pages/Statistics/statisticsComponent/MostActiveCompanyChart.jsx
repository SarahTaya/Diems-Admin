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

const data = [
  { name: "Samsung", value: 470, color: "#10b981" },
  { name: "الضيف", value: 250, color: "#2563eb" },
  { name: "الابتكار", value: 130, color: "#ef767a" },
  { name: "المستقبل", value: 500, color: "#06b6d4" },
];

export default function MostActiveCompanyChart() {
  return (
    <div className="bottom-card active-company-card">
      <h2>Most Active Company</h2>

      <div className="active-chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              width={80}
              tick={{ fontSize: 12, fontWeight: 700 }}
            />
            <Tooltip />

            <Bar dataKey="value" barSize={14} radius={[0, 8, 8, 0]}>
              {data.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
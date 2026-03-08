import { Cell, Pie, PieChart as RePieChart, ResponsiveContainer, Tooltip } from "recharts";

interface PieChartProps {
  data: Array<{ name: string; value: number }>;
}

const COLORS = ["#2563eb", "#0ea5e9", "#10b981", "#f59e0b", "#f97316", "#ef4444"];

export function PieChart({ data }: PieChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <RePieChart>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={90}>
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </RePieChart>
    </ResponsiveContainer>
  );
}

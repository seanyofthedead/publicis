import {
  CartesianGrid,
  Legend,
  Line,
  LineChart as ReLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface LineChartProps {
  data: Array<Record<string, string | number>>;
  xKey: string;
  yKey: string;
  stroke?: string;
}

export function LineChart({ data, xKey, yKey, stroke = "#2563eb" }: LineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ReLineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey={yKey} stroke={stroke} strokeWidth={2} />
      </ReLineChart>
    </ResponsiveContainer>
  );
}

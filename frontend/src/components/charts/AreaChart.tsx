import {
  Area,
  AreaChart as ReAreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface AreaChartProps {
  data: Array<Record<string, string | number>>;
  xKey: string;
  yKey: string;
}

export function AreaChart({ data, xKey, yKey }: AreaChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ReAreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey={yKey} stroke="#8b5cf6" fill="#c4b5fd" />
      </ReAreaChart>
    </ResponsiveContainer>
  );
}

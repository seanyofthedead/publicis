import { Line, LineChart, ResponsiveContainer } from "recharts";

interface MetricSparklineProps {
  values: number[];
}

export function MetricSparkline({ values }: MetricSparklineProps) {
  const data = values.map((value, idx) => ({ idx, value }));
  return (
    <ResponsiveContainer width="100%" height={40}>
      <LineChart data={data}>
        <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

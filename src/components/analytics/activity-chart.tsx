'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
  ChartLegend,
  ChartLegendContent
} from '@/components/ui/chart';

const chartData = [
  { activityLevel: '0-2 Proposals', dealsClosed: 3, fill: "var(--color-low)" },
  { activityLevel: '3-5 Proposals', dealsClosed: 7, fill: "var(--color-medium)" },
  { activityLevel: '6-9 Proposals', dealsClosed: 11, fill: "var(--color-high)" },
  { activityLevel: '10+ Proposals', dealsClosed: 15, fill: "var(--color-pro)" },
];

const chartConfig = {
  dealsClosed: {
    label: 'Deals Closed',
  },
  low: {
    label: "Low Activity",
    color: "hsl(var(--chart-1))",
  },
  medium: {
    label: "Medium Activity",
    color: "hsl(var(--chart-2))",
  },
  high: {
    label: "High Activity",
    color: "hsl(var(--chart-3))",
  },
  pro: {
    label: "Pro Activity",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function ActivityChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="activityLevel"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="dealsClosed" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

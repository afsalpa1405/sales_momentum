
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';

const chartData = [
    { month: 'Jan', proposals: 45, closed: 5 },
    { month: 'Feb', proposals: 52, closed: 7 },
    { month: 'Mar', proposals: 60, closed: 9 },
    { month: 'Apr', proposals: 55, closed: 8 },
    { month: 'May', proposals: 65, closed: 11 },
    { month: 'Jun', proposals: 70, closed: 12 },
];

const chartConfig = {
  proposals: {
    label: 'Proposals Sent',
    color: 'hsl(var(--chart-1))',
  },
  closed: {
    label: 'Deals Closed',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function ActivityChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="proposals" fill="var(--color-proposals)" radius={4} />
          <Bar dataKey="closed" fill="var(--color-closed)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

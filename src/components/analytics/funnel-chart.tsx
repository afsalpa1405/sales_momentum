
'use client';

import { Funnel, FunnelChart as RechartsFunnelChart, LabelList, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';


const data = [
  { value: 120, name: 'New Leads Identified', fill: 'hsl(var(--chart-1))' },
  { value: 98, name: 'Leads Qualified', fill: 'hsl(var(--chart-2))' },
  { value: 75, name: 'Opportunities Created', fill: 'hsl(var(--chart-3))' },
  { value: 60, name: 'Proposals Sent', fill: 'hsl(var(--chart-4))' },
  { value: 45, name: 'Deals Won', fill: 'hsl(var(--chart-5))' },
]

const chartConfig = {
  value: {
    label: 'Count',
  },
  'New Leads Identified': {
    label: 'New Leads Identified',
    color: 'hsl(var(--chart-1))',
  },
  'Leads Qualified': {
    label: 'Leads Qualified',
    color: 'hsl(var(--chart-2))',
  },
  'Opportunities Created': {
    label: 'Opportunities Created',
    color: 'hsl(var(--chart-3))',
  },
  'Proposals Sent': {
    label: 'Proposals Sent',
    color: 'hsl(var(--chart-4))',
  },
  'Deals Won': {
    label: 'Deals Won',
    color: 'hsl(var(--chart-5))',
  },
} satisfies ChartConfig


export function FunnelChart() {
  return (
    <div className="h-[250px] w-full">
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
            <RechartsFunnelChart data={data}>
            <Tooltip content={<ChartTooltipContent />} />
            <Funnel
                dataKey="value"
                nameKey="name"
                isAnimationActive
            >
                <LabelList position="right" fill="hsl(var(--foreground))" stroke="none" dataKey="name" className="capitalize" />
                <LabelList position="center" fill="hsl(var(--primary-foreground))" stroke="none" dataKey="value" />
            </Funnel>
            </RechartsFunnelChart>
        </ResponsiveContainer>
        </ChartContainer>
    </div>
  );
}

'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig
} from '@/components/ui/chart';

const chartData = [
  { day: 'Mon', minutes: 50, completed: 2 },
  { day: 'Tue', minutes: 75, completed: 3 },
  { day: 'Wed', minutes: 25, completed: 1 },
  { day: 'Thu', minutes: 90, completed: 4 },
  { day: 'Fri', minutes: 45, completed: 2 },
  { day: 'Sat', minutes: 120, completed: 5 },
  { day: 'Sun', minutes: 30, completed: 1 },
];

const chartConfig = {
    minutes: {
      label: 'Minutes',
      color: 'hsl(var(--chart-1))',
    },
    completed: {
      label: 'Sessions',
      color: 'hsl(var(--chart-2))',
    },
} satisfies ChartConfig

export function FocusChart() {
  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle>Focus Activity</CardTitle>
        <CardDescription>Your focus minutes for the last 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
             <YAxis
              yAxisId="left"
              orientation="left"
              stroke="hsl(var(--muted-foreground))"
              axisLine={false}
              tickLine={false}
              tickMargin={10}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="hsl(var(--muted-foreground))"
              axisLine={false}
              tickLine={false}
              tickMargin={10}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="minutes" fill="hsl(var(--chart-1))" radius={4} yAxisId="left" />
            <Bar dataKey="completed" fill="hsl(var(--chart-2))" radius={4} yAxisId="right" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

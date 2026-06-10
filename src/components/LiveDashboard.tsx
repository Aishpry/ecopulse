'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { FOOTPRINT_THRESHOLDS } from '@/lib/constants';
import { Entry } from '@/lib/storage';
import { Leaf, AlertTriangle, TrendingDown, BarChart3 } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

interface DashboardProps {
  entries: Entry[];
}

const chartConfig = {
  emissions: {
    label: 'CO₂ Emissions',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function LiveDashboard({ entries }: DashboardProps) {
  const [view, setView] = useState<'weekly' | 'monthly'>('weekly');
  const latestEntry = entries[0];
  
  const getStatusColor = (val: number) => {
    if (val <= FOOTPRINT_THRESHOLDS.LOW) return 'bg-green-500';
    if (val <= FOOTPRINT_THRESHOLDS.MEDIUM) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusText = (val: number) => {
    if (val <= FOOTPRINT_THRESHOLDS.LOW) return 'Low Impact';
    if (val <= FOOTPRINT_THRESHOLDS.MEDIUM) return 'Moderate Impact';
    return 'High Impact';
  };

  const getStatusIcon = (val: number) => {
    if (val <= FOOTPRINT_THRESHOLDS.LOW) return <Leaf className="text-green-500" />;
    if (val <= FOOTPRINT_THRESHOLDS.MEDIUM) return <TrendingDown className="text-yellow-500" />;
    return <AlertTriangle className="text-red-500" />;
  };

  const calculateMonthlyAvg = () => {
    if (entries.length === 0) return 0;
    const now = new Date();
    const thisMonth = entries.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    if (thisMonth.length === 0) return 0;
    const sum = thisMonth.reduce((acc, curr) => acc + curr.totalEmissions, 0);
    return Number((sum / thisMonth.length).toFixed(1));
  };

  const monthlyAvg = calculateMonthlyAvg();

  const chartData = useMemo(() => {
    const days = view === 'weekly' ? 7 : 30;
    const result = [];
    const now = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      const dayEntries = entries.filter(e => e.date === dateStr);
      const total = dayEntries.reduce((acc, curr) => acc + curr.totalEmissions, 0);
      
      result.push({
        date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        emissions: total,
      });
    }
    return result;
  }, [entries, view]);

  if (!latestEntry) {
    return (
      <Card className="bg-secondary/20 border-dashed border-2">
        <CardContent className="flex flex-col items-center justify-center p-12 text-center text-muted-foreground">
          <Leaf className="h-12 w-12 mb-4 opacity-20" />
          <p className="font-headline text-lg">No data logged yet.</p>
          <p className="text-sm">Start by adding your daily habits above.</p>
        </CardContent>
      </Card>
    );
  }

  const dailyProgress = Math.min((latestEntry.totalEmissions / 20) * 100, 100);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="shadow-lg border-none">
          <CardHeader className="pb-2">
            <CardTitle className="font-headline text-lg flex items-center gap-2">
              {getStatusIcon(latestEntry.totalEmissions)}
              Daily Score
            </CardTitle>
            <CardDescription>Based on your last entry</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-4xl font-headline font-bold">{latestEntry.totalEmissions}</span>
              <span className="text-muted-foreground mb-1">kg CO₂</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className={latestEntry.totalEmissions > FOOTPRINT_THRESHOLDS.MEDIUM ? 'text-red-600' : 'text-muted-foreground'}>
                  {getStatusText(latestEntry.totalEmissions)}
                </span>
                <span>Goal: &lt;4kg</span>
              </div>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div 
                  className={`h-full transition-all ${getStatusColor(latestEntry.totalEmissions)}`} 
                  style={{ width: `${dailyProgress}%` }} 
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-none">
          <CardHeader className="pb-2">
            <CardTitle className="font-headline text-lg">Monthly Average</CardTitle>
            <CardDescription>Current month tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-4xl font-headline font-bold">{monthlyAvg}</span>
              <span className="text-muted-foreground mb-1">kg CO₂ / day</span>
            </div>
            <div className="p-3 bg-secondary/50 rounded-lg">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Travel</p>
                  <p className="font-bold text-primary">{latestEntry.categories.travel}kg</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Diet</p>
                  <p className="font-bold text-primary">{latestEntry.categories.diet}kg</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Energy</p>
                  <p className="font-bold text-primary">{latestEntry.categories.energy}kg</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-none">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <div>
            <CardTitle className="font-headline text-lg flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Progress History
            </CardTitle>
            <CardDescription>Your emission trends over time</CardDescription>
          </div>
          <Tabs defaultValue="weekly" onValueChange={(v) => setView(v as 'weekly' | 'monthly')}>
            <TabsList className="bg-secondary">
              <TabsTrigger value="weekly" className="text-xs">7D</TabsTrigger>
              <TabsTrigger value="monthly" className="text-xs">30D</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="pt-4">
          <ChartContainer config={chartConfig} className="h-[200px] w-full">
            <BarChart data={chartData}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.1} />
              <XAxis 
                dataKey="date" 
                tickLine={false} 
                axisLine={false} 
                tickMargin={8}
                fontSize={10}
                tickFormatter={(value) => view === 'monthly' ? value.split(' ')[1] : value}
              />
              <YAxis 
                hide 
                domain={[0, 'dataMax + 5']}
              />
              <ChartTooltip 
                cursor={false} 
                content={<ChartTooltipContent hideLabel />} 
              />
              <Bar 
                dataKey="emissions" 
                fill="var(--color-emissions)" 
                radius={[4, 4, 0, 0]} 
                barSize={view === 'weekly' ? 32 : 8}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

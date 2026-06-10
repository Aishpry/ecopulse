
'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { FOOTPRINT_THRESHOLDS } from '@/lib/constants';
import { Entry } from '@/lib/storage';
import { Leaf, AlertTriangle, TrendingDown } from 'lucide-react';

interface DashboardProps {
  entries: Entry[];
}

export function LiveDashboard({ entries }: DashboardProps) {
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="shadow-lg">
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
            <Progress value={dailyProgress} className={`h-2 ${getStatusColor(latestEntry.totalEmissions)} opacity-20`} />
            <div className={`h-2 -mt-4 rounded-full ${getStatusColor(latestEntry.totalEmissions)}`} style={{ width: `${dailyProgress}%` }} />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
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
  );
}

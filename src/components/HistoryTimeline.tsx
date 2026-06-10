
'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Entry } from '@/lib/storage';
import { Calendar, Trash2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FOOTPRINT_THRESHOLDS } from '@/lib/constants';

interface HistoryTimelineProps {
  entries: Entry[];
  onDelete: (id: string) => void;
}

export function HistoryTimeline({ entries, onDelete }: HistoryTimelineProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDotColor = (val: number) => {
    if (val <= FOOTPRINT_THRESHOLDS.LOW) return 'bg-green-500';
    if (val <= FOOTPRINT_THRESHOLDS.MEDIUM) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (entries.length === 0) return null;

  return (
    <Card className="border-none shadow-md">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          History Log
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <div className="divide-y">
          {entries.map((entry) => (
            <div key={entry.id} className="group flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`h-3 w-3 rounded-full ${getDotColor(entry.totalEmissions)}`} />
                <div>
                  <p className="font-medium text-sm">{formatDate(entry.date)}</p>
                  <p className="text-xs text-muted-foreground">
                    {entry.totalEmissions}kg CO₂ total
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex flex-col items-end mr-4">
                   <div className="flex gap-1 text-[10px] text-muted-foreground">
                     <span>T: {entry.categories.travel}kg</span>
                     <span>•</span>
                     <span>D: {entry.categories.diet}kg</span>
                     <span>•</span>
                     <span>E: {entry.categories.energy}kg</span>
                   </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-muted-foreground hover:text-destructive h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => onDelete(entry.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <ChevronRight className="h-4 w-4 text-muted-foreground/30" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}


'use client';

import React from 'react';
import { HabitTracker } from '@/components/HabitTracker';
import { LiveDashboard } from '@/components/LiveDashboard';
import { AIGreenGuide } from '@/components/AIGreenGuide';
import { HistoryTimeline } from '@/components/HistoryTimeline';
import { useEcoPulseStorage } from '@/lib/storage';
import { Leaf, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { entries, addEntry, deleteEntry, isLoaded } = useEcoPulseStorage();
  const { toast } = useToast();

  const handleSave = (entry: any) => {
    addEntry(entry);
    toast({
      title: "Impact Logged!",
      description: `Daily footprint: ${entry.totalEmissions}kg CO₂. Keep it up!`,
    });
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="font-headline text-primary">EcoPulse is loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="bg-primary p-1.5 rounded-lg shadow-sm">
              <Leaf className="text-white h-6 w-6" />
            </div>
            <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">EcoPulse</h1>
          </div>
          <p className="text-muted-foreground text-sm font-medium">Track your impact, embrace sustainability.</p>
        </div>
        <div className="flex items-center gap-4 bg-white/50 backdrop-blur px-4 py-2 rounded-full border shadow-sm">
           <Info className="h-4 w-4 text-primary opacity-50" />
           <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
             {entries.length} Logged Days
           </p>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Tracker and AI Tips */}
        <div className="lg:col-span-7 space-y-8">
          <section id="tracker">
            <HabitTracker onSave={handleSave} />
          </section>

          <section id="ai-guide">
            <AIGreenGuide latestEntry={entries[0]} />
          </section>
        </div>

        {/* Right Column - Dashboard and History */}
        <div className="lg:col-span-5 space-y-8">
          <section id="dashboard">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3 px-1">Overview</h2>
            <LiveDashboard entries={entries} />
          </section>

          <section id="history">
            <HistoryTimeline entries={entries} onDelete={deleteEntry} />
          </section>
        </div>
      </main>

      <footer className="pt-12 pb-8 text-center text-muted-foreground text-xs space-y-2">
        <div className="flex justify-center gap-4 mb-4 opacity-30">
          <div className="h-px w-12 bg-muted-foreground self-center" />
          <Leaf className="h-4 w-4" />
          <div className="h-px w-12 bg-muted-foreground self-center" />
        </div>
        <p>&copy; {new Date().getFullYear()} EcoPulse • Powered by AI Intelligence</p>
        <p>Calculations based on standard industry CO₂ emission factors.</p>
      </footer>
    </div>
  );
}

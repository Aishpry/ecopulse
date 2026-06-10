
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, RefreshCw, Loader2, CheckCircle } from 'lucide-react';
import { generateSustainabilityTips } from '@/ai/flows/generate-sustainability-tips';
import { Entry } from '@/lib/storage';

interface AIGreenGuideProps {
  latestEntry: Entry | undefined;
}

export function AIGreenGuide({ latestEntry }: AIGreenGuideProps) {
  const [tips, setTips] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTips = async () => {
    if (!latestEntry) return;
    setLoading(true);
    try {
      // Determine highest categories
      const cats = latestEntry.categories;
      const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
      const topCats = sorted.map(c => c[0] === 'travel' ? 'Car/Transit Travel' : c[0] === 'diet' ? 'Meat consumption' : 'Home Energy Usage');

      const result = await generateSustainabilityTips({
        highestEmissionCategories: topCats,
      });
      setTips(result.tips);
    } catch (error) {
      console.error('Failed to get tips', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (latestEntry && tips.length === 0) {
      fetchTips();
    }
  }, [latestEntry]);

  if (!latestEntry) return null;

  return (
    <Card className="border-none bg-primary text-primary-foreground shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <Sparkles size={120} />
      </div>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="font-headline text-xl flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            AI Green Guide
          </CardTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={fetchTips} 
            disabled={loading}
            className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/10"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          </Button>
        </div>
        <CardDescription className="text-primary-foreground/70">
          Personalized actions to lower your {latestEntry.totalEmissions}kg footprint.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-12 bg-white/10 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {tips.length > 0 ? (
              tips.map((tip, idx) => (
                <div key={idx} className="flex gap-3 p-4 bg-white/10 rounded-xl border border-white/5 hover:bg-white/20 transition-colors">
                  <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{tip}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-center opacity-70 italic py-4">Click refresh to generate tips.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}


'use client';

import { useState, useEffect } from 'react';

export interface Entry {
  id: string;
  date: string;
  carKm: number;
  busKm: number;
  bikeKm: number;
  nonVegMeals: number;
  vegMeals: number;
  energyKwh: number;
  totalEmissions: number;
  categories: {
    travel: number;
    diet: number;
    energy: number;
  };
}

const STORAGE_KEY = 'ecopulse_entries';

export function useEcoPulseStorage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setEntries(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse entries', e);
      }
    }
    setIsLoaded(true);
  }, []);

  const addEntry = (entry: Entry) => {
    const updated = [entry, ...entries].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setEntries(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const deleteEntry = (id: string) => {
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return { entries, addEntry, deleteEntry, isLoaded };
}

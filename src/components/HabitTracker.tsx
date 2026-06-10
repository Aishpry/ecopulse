
'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Car, Bus, Bike, UtensilsCrossed, Zap, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { EMISSION_FACTORS } from '@/lib/constants';
import { Entry } from '@/lib/storage';

interface HabitTrackerProps {
  onSave: (entry: Entry) => void;
}

export function HabitTracker({ onSave }: HabitTrackerProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    carKm: 0,
    busKm: 0,
    bikeKm: 0,
    nonVegMeals: 0,
    vegMeals: 0,
    energyKwh: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'date' ? value : parseFloat(value) || 0,
    }));
  };

  const calculateEmissions = () => {
    const travel = (formData.carKm * EMISSION_FACTORS.TRAVEL.CAR) + (formData.busKm * EMISSION_FACTORS.TRAVEL.BUS);
    const diet = (formData.nonVegMeals * EMISSION_FACTORS.MEALS.NON_VEG) + (formData.vegMeals * EMISSION_FACTORS.MEALS.VEG);
    const energy = formData.energyKwh * EMISSION_FACTORS.ENERGY.ELECTRICITY_KWH;
    
    const total = travel + diet + energy;

    return {
      totalEmissions: Number(total.toFixed(2)),
      categories: {
        travel: Number(travel.toFixed(2)),
        diet: Number(diet.toFixed(2)),
        energy: Number(energy.toFixed(2)),
      }
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { totalEmissions, categories } = calculateEmissions();
    
    const entry: Entry = {
      id: crypto.randomUUID(),
      ...formData,
      totalEmissions,
      categories,
    };

    onSave(entry);
    setStep(1);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      carKm: 0,
      busKm: 0,
      bikeKm: 0,
      nonVegMeals: 0,
      vegMeals: 0,
      energyKwh: 0,
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-2">
              <Label htmlFor="date">Entry Date</Label>
              <Input type="date" id="date" name="date" value={formData.date} onChange={handleChange} />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <Car className="text-primary" />
                <div className="flex-1 space-y-1">
                  <Label htmlFor="carKm">Car Travel (km)</Label>
                  <Input type="number" id="carKm" name="carKm" placeholder="0" value={formData.carKm || ''} onChange={handleChange} />
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <Bus className="text-primary" />
                <div className="flex-1 space-y-1">
                  <Label htmlFor="busKm">Public Transit (km)</Label>
                  <Input type="number" id="busKm" name="busKm" placeholder="0" value={formData.busKm || ''} onChange={handleChange} />
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <Bike className="text-primary" />
                <div className="flex-1 space-y-1">
                  <Label htmlFor="bikeKm">Active Travel (km)</Label>
                  <Input type="number" id="bikeKm" name="bikeKm" placeholder="0" value={formData.bikeKm || ''} onChange={handleChange} />
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <UtensilsCrossed className="text-primary" />
                <div className="flex-1 space-y-1">
                  <Label htmlFor="nonVegMeals">Non-Veg Meals Today</Label>
                  <Input type="number" id="nonVegMeals" name="nonVegMeals" placeholder="0" value={formData.nonVegMeals || ''} onChange={handleChange} />
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <UtensilsCrossed className="text-primary opacity-50" />
                <div className="flex-1 space-y-1">
                  <Label htmlFor="vegMeals">Veg/Vegan Meals Today</Label>
                  <Input type="number" id="vegMeals" name="vegMeals" placeholder="0" value={formData.vegMeals || ''} onChange={handleChange} />
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <Zap className="text-primary" />
                <div className="flex-1 space-y-1">
                  <Label htmlFor="energyKwh">Electricity Usage (kWh)</Label>
                  <CardDescription className="text-xs">Approx units consumed today</CardDescription>
                  <Input type="number" id="energyKwh" name="energyKwh" placeholder="0" value={formData.energyKwh || ''} onChange={handleChange} />
                </div>
              </div>
            </div>
            <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
              <h4 className="font-headline text-sm mb-2 text-primary">Summary Preview</h4>
              <p className="text-xs text-muted-foreground">You are about to save an entry for {formData.date}.</p>
            </div>
          </div>
        );
    }
  };

  const stepTitles = ["Travel Habits", "Dietary Impact", "Energy Usage"];

  return (
    <Card className="shadow-xl border-none overflow-hidden">
      <CardHeader className="bg-primary text-primary-foreground">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold uppercase tracking-wider opacity-70">Step {step} of 3</span>
          <div className="flex gap-1">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-1 w-8 rounded-full transition-colors ${i <= step ? 'bg-accent' : 'bg-primary-foreground/20'}`} />
            ))}
          </div>
        </div>
        <CardTitle className="font-headline text-2xl">{stepTitles[step-1]}</CardTitle>
        <CardDescription className="text-primary-foreground/80">Track your daily choices to calculate your footprint.</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form id="habit-form" onSubmit={handleSubmit}>
          {renderStep()}
        </form>
      </CardContent>
      <CardFooter className="flex justify-between border-t p-4 bg-muted/20">
        <Button 
          variant="outline" 
          onClick={() => setStep(s => Math.max(1, s - 1))}
          disabled={step === 1}
        >
          <ChevronLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        {step < 3 ? (
          <Button onClick={() => setStep(s => Math.min(3, s + 1))} className="bg-accent hover:bg-accent/90">
            Next <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button type="submit" form="habit-form" className="bg-accent hover:bg-accent/90">
            Save Entry <CheckCircle2 className="ml-2 h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

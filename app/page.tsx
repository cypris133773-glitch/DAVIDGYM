'use client';

import { useState, useEffect } from 'react';
import { Dumbbell, Plus, BookOpen, Zap } from 'lucide-react';
import OnboardingScreen from './components/OnboardingScreen';
import PlanListScreen from './components/PlanListScreen';
import WorkoutScreen from './components/WorkoutScreen';
import { WorkoutPlan } from './lib/types';

type AppScreen = 'home' | 'onboarding' | 'plans' | 'workout';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<WorkoutPlan | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(0);

  // Load plans from localStorage
  useEffect(() => {
    const savedPlans = localStorage.getItem('fitnessPlans');
    if (savedPlans) {
      setPlans(JSON.parse(savedPlans));
    }
  }, []);

  // Save plans to localStorage
  useEffect(() => {
    localStorage.setItem('fitnessPlans', JSON.stringify(plans));
  }, [plans]);

  const handleCreatePlan = (newPlan: WorkoutPlan) => {
    setPlans([...plans, newPlan]);
    setCurrentScreen('plans');
  };

  const handleDeletePlan = (planId: string) => {
    setPlans(plans.filter(p => p.id !== planId));
  };

  const handleSelectPlan = (plan: WorkoutPlan, dayIndex: number = 0) => {
    setSelectedPlan(plan);
    setSelectedDay(dayIndex);
    setCurrentScreen('workout');
  };

  const handleBackToPlans = () => {
    setSelectedPlan(null);
    setCurrentScreen('plans');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-light to-bg-gray">
      {currentScreen === 'home' && (
        <HomeScreen
          onStartOnboarding={() => setCurrentScreen('onboarding')}
          onViewPlans={() => setCurrentScreen('plans')}
          plansCount={plans.length}
        />
      )}

      {currentScreen === 'onboarding' && (
        <OnboardingScreen
          onComplete={handleCreatePlan}
          onBack={() => setCurrentScreen('home')}
        />
      )}

      {currentScreen === 'plans' && (
        <PlanListScreen
          plans={plans}
          onSelectPlan={handleSelectPlan}
          onDeletePlan={handleDeletePlan}
          onCreateNew={() => setCurrentScreen('onboarding')}
          onBack={() => setCurrentScreen('home')}
        />
      )}

      {currentScreen === 'workout' && selectedPlan && (
        <WorkoutScreen
          plan={selectedPlan}
          dayIndex={selectedDay}
          onBack={handleBackToPlans}
        />
      )}
    </main>
  );
}

interface HomeScreenProps {
  onStartOnboarding: () => void;
  onViewPlans: () => void;
  plansCount: number;
}

function HomeScreen({ onStartOnboarding, onViewPlans, plansCount }: HomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Hero Section */}
      <div className="text-center mb-12 max-w-md">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-gradient-to-br from-primary to-accent-purple rounded-3xl">
            <Dumbbell size={48} className="text-white" />
          </div>
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-3">DAVIDGYM</h1>
        <p className="text-lg text-gray-600 font-medium">Dein persönlicher Trainingsbegleiter</p>
      </div>

      {/* CTA Buttons */}
      <div className="w-full max-w-md space-y-3 mb-12">
        <button
          onClick={onStartOnboarding}
          className="ios-button w-full text-lg py-4 flex items-center justify-center gap-2 font-semibold"
        >
          <Plus size={20} />
          Neuen Plan erstellen
        </button>

        {plansCount > 0 && (
          <button
            onClick={onViewPlans}
            className="ios-button-secondary w-full text-lg py-4 flex items-center justify-center gap-2 font-semibold"
          >
            <BookOpen size={20} />
            Meine Pläne ({plansCount})
          </button>
        )}
      </div>

      {/* Features */}
      <div className="w-full max-w-md grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 shadow-ios border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Dumbbell size={20} className="text-primary" />
            <h3 className="font-semibold text-gray-900">350+ Übungen</h3>
          </div>
          <p className="text-xs text-gray-600">Premium-Bewegungen</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-ios border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={20} className="text-accent-orange" />
            <h3 className="font-semibold text-gray-900">Personalisiert</h3>
          </div>
          <p className="text-xs text-gray-600">Für dich optimiert</p>
        </div>
      </div>
    </div>
  );
}

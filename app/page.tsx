'use client';

import { useState, useEffect } from 'react';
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
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">💪</div>
        <h1 className="text-5xl font-bold text-text-primary mb-2">FitnessPro</h1>
        <p className="text-lg text-text-secondary">Your Personal Training Companion</p>
      </div>

      <div className="w-full max-w-md space-y-4">
        <button
          onClick={onStartOnboarding}
          className="ios-button w-full text-lg py-4"
        >
          Create New Plan
        </button>

        {plansCount > 0 && (
          <button
            onClick={onViewPlans}
            className="ios-button-secondary w-full text-lg py-4 border-2 border-primary"
          >
            My Plans ({plansCount})
          </button>
        )}
      </div>

      <div className="mt-16 max-w-md text-center">
        <div className="bg-white rounded-2xl p-6 shadow-ios">
          <h3 className="font-semibold text-text-primary mb-2">Features</h3>
          <ul className="text-sm text-text-secondary space-y-2">
            <li>✓ 350+ Premium Exercises</li>
            <li>✓ Personalized Plans</li>
            <li>✓ Smart Rest Timers</li>
            <li>✓ Save & Track Progress</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

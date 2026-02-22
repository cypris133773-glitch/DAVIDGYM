'use client';

import { WorkoutPlan } from '../lib/types';

interface PlanListScreenProps {
  plans: WorkoutPlan[];
  onSelectPlan: (plan: WorkoutPlan, dayIndex?: number) => void;
  onDeletePlan: (planId: string) => void;
  onCreateNew: () => void;
  onBack: () => void;
}

export default function PlanListScreen({
  plans,
  onSelectPlan,
  onDeletePlan,
  onCreateNew,
  onBack,
}: PlanListScreenProps) {
  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="text-primary text-lg font-semibold"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-bold">My Plans</h1>
        <button
          onClick={onCreateNew}
          className="text-primary text-lg font-semibold"
        >
          +
        </button>
      </div>

      {plans.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-2xl font-bold mb-2">No Plans Yet</h2>
          <p className="text-text-secondary mb-6">Create your first personalized workout plan</p>
          <button
            onClick={onCreateNew}
            className="ios-button"
          >
            Create Plan
          </button>
        </div>
      ) : (
        <div className="space-y-4 max-w-2xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-2xl p-6 shadow-ios"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{plan.name}</h3>
                  <p className="text-sm text-text-secondary">
                    {plan.days.length} workouts · {plan.userProfile.trainingDaysPerWeek} days/week
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Delete this plan?')) {
                      onDeletePlan(plan.id);
                    }
                  }}
                  className="text-red-500 text-2xl ml-4"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2 mb-4">
                {plan.days.slice(0, 3).map((day, idx) => (
                  <button
                    key={day.id}
                    onClick={() => onSelectPlan(plan, idx)}
                    className="w-full text-left p-3 rounded-xl bg-bg-gray hover:bg-primary-light transition-all"
                  >
                    <div className="font-semibold text-sm">{day.name}</div>
                    <div className="text-xs text-text-secondary">
                      {day.exercises.length} exercises
                    </div>
                  </button>
                ))}
                {plan.days.length > 3 && (
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className="w-full text-left p-3 rounded-xl text-primary font-semibold text-sm"
                  >
                    View all {plan.days.length} workouts →
                  </button>
                )}
              </div>

              <div className="text-xs text-text-secondary">
                Created {new Date(plan.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { ArrowLeft, Plus, Trash2, ChevronRight, Dumbbell, CalendarDays } from 'lucide-react';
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
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-primary font-semibold"
        >
          <ArrowLeft size={20} />
          Zurück
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Meine Pläne</h1>
        <button
          onClick={onCreateNew}
          className="p-2 bg-gradient-to-br from-primary to-accent-purple rounded-xl text-white"
        >
          <Plus size={20} />
        </button>
      </div>

      {plans.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="p-6 bg-primary-light rounded-3xl mb-6">
            <Dumbbell size={48} className="text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-gray-900">Noch keine Pläne</h2>
          <p className="text-text-secondary mb-6 text-center">Erstelle deinen ersten personalisierten Trainingsplan</p>
          <button
            onClick={onCreateNew}
            className="ios-button flex items-center gap-2"
          >
            <Plus size={18} />
            Plan erstellen
          </button>
        </div>
      ) : (
        <div className="space-y-4 max-w-2xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-2xl p-5 shadow-ios border border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900">{plan.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-sm text-text-secondary">
                      <Dumbbell size={14} />
                      {plan.days.length} Workouts
                    </span>
                    <span className="flex items-center gap-1 text-sm text-text-secondary">
                      <CalendarDays size={14} />
                      {plan.userProfile.trainingDaysPerWeek} Tage/Woche
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Diesen Plan löschen?')) {
                      onDeletePlan(plan.id);
                    }
                  }}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="space-y-2 mb-4">
                {plan.days.slice(0, 3).map((day, idx) => (
                  <button
                    key={day.id}
                    onClick={() => onSelectPlan(plan, idx)}
                    className="w-full text-left p-3 rounded-xl bg-gray-50 hover:bg-primary-light transition-all flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{day.name}</div>
                      <div className="text-xs text-text-secondary">
                        {day.exercises.length} Übungen
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-gray-400 group-hover:text-primary transition-all" />
                  </button>
                ))}
                {plan.days.length > 3 && (
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className="w-full text-left p-3 rounded-xl text-primary font-semibold text-sm flex items-center gap-1 hover:bg-primary-light transition-all"
                  >
                    Alle {plan.days.length} Workouts anzeigen
                    <ChevronRight size={16} />
                  </button>
                )}
              </div>

              <div className="text-xs text-text-secondary pt-3 border-t border-gray-100">
                Erstellt am {new Date(plan.createdAt).toLocaleDateString('de-DE')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import { ArrowLeft, User, AlertTriangle, Target, Award, Calendar, Trophy, CheckCircle } from 'lucide-react';
import { UserProfile, TrainingExperience, SplitType, TrainingGoal, TrainingDuration } from '../lib/types';
import { generateWorkoutPlan } from '../lib/planGenerator';
import { WorkoutPlan } from '../lib/types';

interface OnboardingScreenProps {
  onComplete: (plan: WorkoutPlan) => void;
  onBack: () => void;
}

const stepIcons = [User, AlertTriangle, Target, Award, Calendar, Trophy, CheckCircle];
const stepTitles = [
  'Persönliche Daten',
  'Verletzungen',
  'Fokus-Bereiche',
  'Erfahrungslevel',
  'Trainings-Split',
  'Trainingsziel',
  'Zusammenfassung',
];

export default function OnboardingScreen({ onComplete, onBack }: OnboardingScreenProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    age: 25,
    height: 180,
    weight: 80,
    injuries: [],
    focusMuscleGroups: [],
    trainingDaysPerWeek: 4,
    experience: 'beginner',
    splitType: '2-body',
    goal: 'hypertrophy',
    trainingDuration: 60,
  });

  const [selectedInjuries, setSelectedInjuries] = useState<string[]>([]);
  const [selectedFocus, setSelectedFocus] = useState<string[]>([]);

  const injuryOptions = [
    { key: 'Shoulder', label: 'Schulter' },
    { key: 'Knee', label: 'Knie' },
    { key: 'Lower Back', label: 'Unterer Rücken' },
    { key: 'Wrist', label: 'Handgelenk' },
    { key: 'Elbow', label: 'Ellbogen' },
    { key: 'Hip', label: 'Hüfte' },
    { key: 'Ankle', label: 'Knöchel' },
  ];

  const muscleGroupOptions = [
    { key: 'chest', label: 'Brust' },
    { key: 'back', label: 'Rücken' },
    { key: 'shoulders', label: 'Schultern' },
    { key: 'biceps', label: 'Bizeps' },
    { key: 'triceps', label: 'Trizeps' },
    { key: 'quadriceps', label: 'Quadrizeps' },
    { key: 'hamstrings', label: 'Beinbeuger' },
    { key: 'glutes', label: 'Gesäß' },
    { key: 'calves', label: 'Waden' },
    { key: 'abs', label: 'Bauch' },
  ];

  const handleInjuryToggle = (injury: string) => {
    setSelectedInjuries(prev =>
      prev.includes(injury)
        ? prev.filter(i => i !== injury)
        : [...prev, injury]
    );
  };

  const handleFocusToggle = (muscle: string) => {
    setSelectedFocus(prev =>
      prev.includes(muscle)
        ? prev.filter(m => m !== muscle)
        : [...prev, muscle]
    );
  };

  const handleNext = () => {
    if (step < 7) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    const fullProfile: UserProfile = {
      ...(profile as UserProfile),
      injuries: selectedInjuries,
      focusMuscleGroups: selectedFocus.length > 0 ? selectedFocus : muscleGroupOptions.map(m => m.key),
    };

    const plan = generateWorkoutPlan(fullProfile);
    onComplete(plan);
  };

  const StepIcon = stepIcons[step - 1];

  return (
    <div className="min-h-screen p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={step > 1 ? handlePrevious : onBack}
          className="flex items-center gap-1 text-primary font-semibold"
        >
          <ArrowLeft size={20} />
          Zurück
        </button>
        <span className="text-text-secondary font-medium">Schritt {step} von 7</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${(step / 7) * 100}%`,
            background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)',
          }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-2xl mx-auto w-full">
        {/* Step Icon & Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-primary-light rounded-xl">
            <StepIcon size={24} className="text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">{stepTitles[step - 1]}</h2>
        </div>

        {step === 1 && (
          <StepOne profile={profile} setProfile={setProfile} />
        )}

        {step === 2 && (
          <StepTwo
            selectedInjuries={selectedInjuries}
            injuryOptions={injuryOptions}
            onToggle={handleInjuryToggle}
          />
        )}

        {step === 3 && (
          <StepThree
            selectedFocus={selectedFocus}
            muscleGroupOptions={muscleGroupOptions}
            onToggle={handleFocusToggle}
          />
        )}

        {step === 4 && (
          <StepFour
            experience={profile.experience}
            setExperience={(exp: TrainingExperience) => setProfile({...profile, experience: exp})}
          />
        )}

        {step === 5 && (
          <StepFive
            splitType={profile.splitType}
            trainingDaysPerWeek={profile.trainingDaysPerWeek}
            setSplitType={(split: SplitType) => setProfile({...profile, splitType: split})}
            setTrainingDaysPerWeek={(days: number) => setProfile({...profile, trainingDaysPerWeek: days})}
          />
        )}

        {step === 6 && (
          <StepSix
            goal={profile.goal}
            duration={profile.trainingDuration}
            setGoal={(goal: TrainingGoal) => setProfile({...profile, goal})}
            setDuration={(duration: TrainingDuration) => setProfile({...profile, trainingDuration: duration})}
          />
        )}

        {step === 7 && (
          <StepSeven profile={profile as UserProfile} />
        )}

        {/* Navigation */}
        <div className="flex gap-4 mt-10 pt-6 border-t border-gray-100">
          <button
            onClick={handlePrevious}
            disabled={step === 1}
            className="ios-button-secondary flex-1 disabled:opacity-30"
          >
            Zurück
          </button>
          {step < 7 ? (
            <button
              onClick={handleNext}
              className="ios-button flex-1"
            >
              Weiter
            </button>
          ) : (
            <button
              onClick={handleComplete}
              className="ios-button flex-1"
            >
              Plan erstellen
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepOne({ profile, setProfile }: any) {
  return (
    <div className="space-y-6 flex-1">
      <p className="text-text-secondary">Erzähl uns etwas über dich</p>

      <div className="space-y-5">
        <div className="bg-white rounded-2xl p-5 shadow-ios border border-gray-100">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Alter: <span className="text-primary text-lg">{profile.age} Jahre</span>
          </label>
          <input
            type="range"
            min="15"
            max="80"
            value={profile.age}
            onChange={(e) => setProfile({...profile, age: parseInt(e.target.value)})}
            className="w-full h-2 bg-primary-light rounded-lg accent-primary"
          />
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-ios border border-gray-100">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Größe: <span className="text-primary text-lg">{profile.height} cm</span>
          </label>
          <input
            type="range"
            min="150"
            max="220"
            value={profile.height}
            onChange={(e) => setProfile({...profile, height: parseInt(e.target.value)})}
            className="w-full h-2 bg-primary-light rounded-lg accent-primary"
          />
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-ios border border-gray-100">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Gewicht: <span className="text-primary text-lg">{profile.weight} kg</span>
          </label>
          <input
            type="range"
            min="40"
            max="150"
            value={profile.weight}
            onChange={(e) => setProfile({...profile, weight: parseInt(e.target.value)})}
            className="w-full h-2 bg-primary-light rounded-lg accent-primary"
          />
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-ios border border-gray-100">
          <label className="block text-sm font-semibold text-gray-700 mb-4">
            Trainingstage pro Woche
          </label>
          <div className="flex gap-2">
            {[2, 3, 4, 5, 6, 7].map(days => (
              <button
                key={days}
                onClick={() => setProfile({...profile, trainingDaysPerWeek: days})}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                  profile.trainingDaysPerWeek === days
                    ? 'bg-gradient-to-br from-primary to-accent-purple text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {days}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepTwo({ selectedInjuries, injuryOptions, onToggle }: any) {
  return (
    <div className="space-y-6 flex-1">
      <p className="text-text-secondary">Wir passen deinen Plan entsprechend an</p>

      <div className="grid grid-cols-2 gap-3">
        {injuryOptions.map((injury: any) => (
          <button
            key={injury.key}
            onClick={() => onToggle(injury.key)}
            className={`p-4 rounded-2xl font-semibold transition-all border-2 ${
              selectedInjuries.includes(injury.key)
                ? 'bg-gradient-to-br from-primary to-accent-purple text-white border-transparent shadow-md'
                : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
            }`}
          >
            {injury.label}
          </button>
        ))}
      </div>

      {selectedInjuries.length === 0 && (
        <p className="text-sm text-text-secondary text-center bg-green-50 p-3 rounded-xl">
          Keine Verletzungen ausgewählt - super!
        </p>
      )}
    </div>
  );
}

function StepThree({ selectedFocus, muscleGroupOptions, onToggle }: any) {
  return (
    <div className="space-y-6 flex-1">
      <p className="text-text-secondary">Welche Muskeln möchtest du besonders trainieren?</p>

      <div className="grid grid-cols-2 gap-3">
        {muscleGroupOptions.map((muscle: any) => (
          <button
            key={muscle.key}
            onClick={() => onToggle(muscle.key)}
            className={`p-4 rounded-2xl font-semibold transition-all border-2 ${
              selectedFocus.includes(muscle.key)
                ? 'bg-gradient-to-br from-primary to-accent-purple text-white border-transparent shadow-md'
                : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
            }`}
          >
            {muscle.label}
          </button>
        ))}
      </div>

      <p className="text-sm text-text-secondary text-center">
        {selectedFocus.length === 0
          ? 'Alle Muskelgruppen werden gleichmäßig trainiert'
          : `${selectedFocus.length} Bereiche ausgewählt`}
      </p>
    </div>
  );
}

function StepFour({ experience, setExperience }: any) {
  const levels = [
    { value: 'beginner', label: 'Anfänger', desc: 'Weniger als 1 Jahr Training', icon: '🌱' },
    { value: 'intermediate', label: 'Fortgeschritten', desc: '1-3 Jahre regelmäßiges Training', icon: '💪' },
    { value: 'advanced', label: 'Profi', desc: '3+ Jahre intensives Training', icon: '🏆' },
  ];

  return (
    <div className="space-y-6 flex-1">
      <p className="text-text-secondary">Das hilft uns, die richtige Intensität zu empfehlen</p>

      <div className="space-y-3">
        {levels.map(level => (
          <button
            key={level.value}
            onClick={() => setExperience(level.value)}
            className={`w-full p-5 rounded-2xl text-left transition-all border-2 ${
              experience === level.value
                ? 'bg-gradient-to-br from-primary to-accent-purple text-white border-transparent shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{level.icon}</span>
              <div>
                <div className="font-bold text-lg">{level.label}</div>
                <div className={`text-sm ${experience === level.value ? 'text-indigo-100' : 'text-gray-500'}`}>
                  {level.desc}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepFive({ splitType, trainingDaysPerWeek, setSplitType, setTrainingDaysPerWeek }: any) {
  const splits = [
    { value: '2-body', label: '2er-Split', desc: 'Ober-/Unterkörper (2 Tage)' },
    { value: '3-ppl', label: 'Push/Pull/Beine', desc: 'PPL (3 Tage)' },
    { value: '4-upper-lower', label: 'Ober-/Unterkörper', desc: 'OK/UK (4 Tage)' },
    { value: 'bro-split', label: 'Bro-Split', desc: 'Einzelne Muskeltage (4-7 Tage)' },
  ];

  return (
    <div className="space-y-6 flex-1">
      <p className="text-text-secondary">Wähle deine bevorzugte Trainingsstruktur</p>

      <div className="space-y-3">
        {splits.map((split) => (
          <button
            key={split.value}
            onClick={() => setSplitType(split.value as SplitType)}
            className={`w-full p-4 rounded-2xl text-left transition-all border-2 ${
              splitType === split.value
                ? 'bg-gradient-to-br from-primary to-accent-purple text-white border-transparent shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
            }`}
          >
            <div className="font-bold">{split.label}</div>
            <div className={`text-sm ${splitType === split.value ? 'text-indigo-100' : 'text-gray-500'}`}>
              {split.desc}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepSix({ goal, duration, setGoal, setDuration }: any) {
  const goals = [
    { value: 'strength', label: 'Kraft aufbauen', desc: 'Maximale Stärke entwickeln', icon: '💪' },
    { value: 'hypertrophy', label: 'Muskelaufbau', desc: 'Maximales Muskelwachstum', icon: '🏋️' },
    { value: 'definition', label: 'Definition', desc: 'Schneiden & Formen', icon: '🎯' },
  ];

  return (
    <div className="space-y-6 flex-1">
      <p className="text-text-secondary">Was ist dein Hauptziel?</p>

      <div className="space-y-3 mb-8">
        {goals.map((g) => (
          <button
            key={g.value}
            onClick={() => setGoal(g.value as TrainingGoal)}
            className={`w-full p-4 rounded-2xl text-left transition-all border-2 ${
              goal === g.value
                ? 'bg-gradient-to-br from-primary to-accent-purple text-white border-transparent shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
            }`}
          >
            <span className="text-xl mr-2">{g.icon}</span>
            <span className="font-bold">{g.label}</span>
            <span className={`text-sm ml-2 ${goal === g.value ? 'text-indigo-100' : 'text-gray-500'}`}>
              - {g.desc}
            </span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-ios border border-gray-100">
        <h3 className="text-lg font-bold mb-4 text-gray-900">Trainingsdauer</h3>
        <div className="flex gap-2 flex-wrap">
          {[45, 60, 75, 90, 120, 150, 180].map(min => (
            <button
              key={min}
              onClick={() => setDuration(min as TrainingDuration)}
              className={`px-4 py-2 rounded-full font-semibold text-sm transition-all ${
                duration === min
                  ? 'bg-gradient-to-r from-primary to-accent-purple text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {min} Min
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepSeven({ profile }: any) {
  const expLabels: Record<string, string> = {
    beginner: 'Anfänger',
    intermediate: 'Fortgeschritten',
    advanced: 'Profi',
  };

  const goalLabels: Record<string, string> = {
    strength: 'Kraft',
    hypertrophy: 'Muskelaufbau',
    definition: 'Definition',
  };

  return (
    <div className="space-y-5 flex-1">
      <p className="text-text-secondary">Hier ist deine Profilübersicht</p>

      <div className="bg-white rounded-2xl p-6 space-y-4 shadow-ios border border-gray-100">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-500 text-sm">Alter</p>
            <p className="font-bold text-xl text-gray-900">{profile.age} Jahre</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Größe / Gewicht</p>
            <p className="font-bold text-xl text-gray-900">{profile.height}cm / {profile.weight}kg</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Erfahrung</p>
            <p className="font-bold text-xl text-gray-900">{expLabels[profile.experience] || profile.experience}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Tage/Woche</p>
            <p className="font-bold text-xl text-gray-900">{profile.trainingDaysPerWeek}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Ziel</p>
            <p className="font-bold text-xl text-gray-900">{goalLabels[profile.goal] || profile.goal}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Dauer</p>
            <p className="font-bold text-xl text-gray-900">{profile.trainingDuration} Min</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl p-5 border-2 border-primary bg-primary-light">
        <p className="text-sm font-bold text-primary mb-3">Dein personalisierter Plan enthält:</p>
        <ul className="text-gray-600 text-sm space-y-2">
          <li className="flex items-center gap-2">
            <CheckCircle size={16} className="text-primary" />
            Optimierte Übungsauswahl für deine Ziele
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle size={16} className="text-primary" />
            Passende Pausenzeiten je nach Übungstyp
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle size={16} className="text-primary" />
            Anpassungen für deine Verletzungen
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle size={16} className="text-primary" />
            Fokus auf deine bevorzugten Muskelgruppen
          </li>
        </ul>
      </div>
    </div>
  );
}

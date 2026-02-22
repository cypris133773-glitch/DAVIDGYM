'use client';

import { useState } from 'react';
import { UserProfile, TrainingExperience, SplitType, TrainingGoal, TrainingDuration } from '../lib/types';
import { generateWorkoutPlan } from '../lib/planGenerator';
import { WorkoutPlan } from '../lib/types';

interface OnboardingScreenProps {
  onComplete: (plan: WorkoutPlan) => void;
  onBack: () => void;
}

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
    'Shoulder',
    'Knee',
    'Lower Back',
    'Wrist',
    'Elbow',
    'Hip',
    'Ankle',
  ];

  const muscleGroupOptions = [
    'chest',
    'back',
    'shoulders',
    'biceps',
    'triceps',
    'quadriceps',
    'hamstrings',
    'glutes',
    'calves',
    'abs',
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
      focusMuscleGroups: selectedFocus.length > 0 ? selectedFocus : muscleGroupOptions,
    };

    const plan = generateWorkoutPlan(fullProfile);
    onComplete(plan);
  };

  return (
    <div className="min-h-screen p-6 flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="text-primary text-lg font-semibold"
        >
          ← Back
        </button>
        <span className="text-text-secondary">Step {step} of 7</span>
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-2xl mx-auto w-full">
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <StepOne
            profile={profile}
            setProfile={setProfile}
          />
        )}

        {/* Step 2: Injuries */}
        {step === 2 && (
          <StepTwo
            selectedInjuries={selectedInjuries}
            injuryOptions={injuryOptions}
            onToggle={handleInjuryToggle}
          />
        )}

        {/* Step 3: Focus Muscles */}
        {step === 3 && (
          <StepThree
            selectedFocus={selectedFocus}
            muscleGroupOptions={muscleGroupOptions}
            onToggle={handleFocusToggle}
          />
        )}

        {/* Step 4: Experience Level */}
        {step === 4 && (
          <StepFour
            experience={profile.experience}
            setExperience={(exp: TrainingExperience) => setProfile({...profile, experience: exp})}
          />
        )}

        {/* Step 5: Split Type */}
        {step === 5 && (
          <StepFive
            splitType={profile.splitType}
            trainingDaysPerWeek={profile.trainingDaysPerWeek}
            setSplitType={(split: SplitType) => setProfile({...profile, splitType: split})}
            setTrainingDaysPerWeek={(days: number) => setProfile({...profile, trainingDaysPerWeek: days})}
          />
        )}

        {/* Step 6: Goal & Duration */}
        {step === 6 && (
          <StepSix
            goal={profile.goal}
            duration={profile.trainingDuration}
            setGoal={(goal: TrainingGoal) => setProfile({...profile, goal})}
            setDuration={(duration: TrainingDuration) => setProfile({...profile, trainingDuration: duration})}
          />
        )}

        {/* Step 7: Review */}
        {step === 7 && (
          <StepSeven profile={profile as UserProfile} />
        )}

        {/* Navigation */}
        <div className="flex gap-4 mt-12">
          <button
            onClick={handlePrevious}
            disabled={step === 1}
            className="ios-button-secondary flex-1 disabled:opacity-50"
          >
            Previous
          </button>
          {step < 7 ? (
            <button
              onClick={handleNext}
              className="ios-button flex-1"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleComplete}
              className="ios-button flex-1"
            >
              Create Plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepOne({ profile, setProfile }: any) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Personal Info</h2>
        <p className="text-text-secondary">Tell us about yourself</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-text-primary mb-3">
            Age: {profile.age}
          </label>
          <input
            type="range"
            min="15"
            max="80"
            value={profile.age}
            onChange={(e) => setProfile({...profile, age: parseInt(e.target.value)})}
            className="w-full h-2 bg-primary-light rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-3">
            Height: {profile.height} cm
          </label>
          <input
            type="range"
            min="150"
            max="220"
            value={profile.height}
            onChange={(e) => setProfile({...profile, height: parseInt(e.target.value)})}
            className="w-full h-2 bg-primary-light rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-3">
            Weight: {profile.weight} kg
          </label>
          <input
            type="range"
            min="40"
            max="150"
            value={profile.weight}
            onChange={(e) => setProfile({...profile, weight: parseInt(e.target.value)})}
            className="w-full h-2 bg-primary-light rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-3">
            Training Days Per Week
          </label>
          <div className="flex gap-3">
            {[2, 3, 4, 5, 6, 7].map(days => (
              <button
                key={days}
                onClick={() => setProfile({...profile, trainingDaysPerWeek: days})}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  profile.trainingDaysPerWeek === days
                    ? 'bg-primary text-white'
                    : 'bg-bg-gray text-text-primary'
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
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Any Injuries?</h2>
        <p className="text-text-secondary">We'll adjust your plan accordingly</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {injuryOptions.map((injury: string) => (
          <button
            key={injury}
            onClick={() => onToggle(injury)}
            className={`p-4 rounded-xl font-semibold transition-all ${
              selectedInjuries.includes(injury)
                ? 'bg-primary text-white'
                : 'bg-white text-text-primary border border-border'
            }`}
          >
            {injury}
          </button>
        ))}
      </div>

      {selectedInjuries.length === 0 && (
        <p className="text-sm text-text-secondary text-center">No injuries selected</p>
      )}
    </div>
  );
}

function StepThree({ selectedFocus, muscleGroupOptions, onToggle }: any) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Focus Areas</h2>
        <p className="text-text-secondary">Which muscles do you want to emphasize?</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {muscleGroupOptions.map((muscle: string) => (
          <button
            key={muscle}
            onClick={() => onToggle(muscle)}
            className={`p-4 rounded-xl font-semibold transition-all capitalize ${
              selectedFocus.includes(muscle)
                ? 'bg-primary text-white'
                : 'bg-white text-text-primary border border-border'
            }`}
          >
            {muscle}
          </button>
        ))}
      </div>

      <p className="text-sm text-text-secondary text-center">
        {selectedFocus.length === 0 ? 'All muscle groups will be trained equally' : `${selectedFocus.length} areas selected`}
      </p>
    </div>
  );
}

function StepFour({ experience, setExperience }: any) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Experience Level</h2>
        <p className="text-text-secondary">This helps us recommend the right intensity</p>
      </div>

      <div className="space-y-4">
        {(['beginner', 'intermediate', 'advanced'] as TrainingExperience[]).map(level => (
          <button
            key={level}
            onClick={() => setExperience(level)}
            className={`w-full p-6 rounded-2xl font-semibold text-left transition-all ${
              experience === level
                ? 'bg-primary text-white'
                : 'bg-white text-text-primary border border-border'
            }`}
          >
            <div className="capitalize text-lg">{level}</div>
            <div className={`text-sm ${experience === level ? 'text-blue-100' : 'text-text-secondary'}`}>
              {level === 'beginner' && 'Less than 1 year of training'}
              {level === 'intermediate' && '1-3 years of consistent training'}
              {level === 'advanced' && '3+ years of advanced training'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepFive({ splitType, trainingDaysPerWeek, setSplitType, setTrainingDaysPerWeek }: any) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Training Split</h2>
        <p className="text-text-secondary">Choose your preferred workout structure</p>
      </div>

      <div className="space-y-3">
        {[
          { value: '2-body', label: '2-Body Split', desc: 'Upper/Lower (2 days)' },
          { value: '3-ppl', label: 'Push/Pull/Legs', desc: 'PPL (3 days)' },
          { value: '4-upper-lower', label: 'Upper/Lower', desc: 'Upper/Lower (4 days)' },
          { value: 'bro-split', label: 'Bro Split', desc: 'Individual muscle days (4-7 days)' },
        ].map((split) => (
          <button
            key={split.value}
            onClick={() => setSplitType(split.value as SplitType)}
            className={`w-full p-4 rounded-xl text-left transition-all ${
              splitType === split.value
                ? 'bg-primary text-white'
                : 'bg-white text-text-primary border border-border'
            }`}
          >
            <div className="font-semibold">{split.label}</div>
            <div className={`text-sm ${splitType === split.value ? 'text-blue-100' : 'text-text-secondary'}`}>
              {split.desc}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepSix({ goal, duration, setGoal, setDuration }: any) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Training Goal</h2>
        <p className="text-text-secondary">What's your primary focus?</p>
      </div>

      <div className="space-y-3 mb-12">
        {(['strength', 'hypertrophy', 'definition'] as TrainingGoal[]).map((g) => (
          <button
            key={g}
            onClick={() => setGoal(g)}
            className={`w-full p-4 rounded-xl font-semibold text-left transition-all capitalize ${
              goal === g
                ? 'bg-primary text-white'
                : 'bg-white text-text-primary border border-border'
            }`}
          >
            {g === 'strength' && '💪 Strength - Build raw power'}
            {g === 'hypertrophy' && '🏋️ Muscle Growth - Maximum size'}
            {g === 'definition' && '🎯 Definition - Cut & tone'}
          </button>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Session Duration</h3>
        <div className="flex gap-2 flex-wrap">
          {[45, 60, 75, 90, 120, 150, 180].map(min => (
            <button
              key={min}
              onClick={() => setDuration(min as TrainingDuration)}
              className={`px-4 py-2 rounded-full font-semibold text-sm transition-all ${
                duration === min
                  ? 'bg-primary text-white'
                  : 'bg-white text-text-primary border border-border'
              }`}
            >
              {min}m
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepSeven({ profile }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Ready to Start?</h2>
        <p className="text-text-secondary">Here's your profile summary</p>
      </div>

      <div className="bg-white rounded-2xl p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-text-secondary text-sm">Age</p>
            <p className="font-semibold text-lg">{profile.age}</p>
          </div>
          <div>
            <p className="text-text-secondary text-sm">Height/Weight</p>
            <p className="font-semibold text-lg">{profile.height}cm / {profile.weight}kg</p>
          </div>
          <div>
            <p className="text-text-secondary text-sm">Experience</p>
            <p className="font-semibold text-lg capitalize">{profile.experience}</p>
          </div>
          <div>
            <p className="text-text-secondary text-sm">Days/Week</p>
            <p className="font-semibold text-lg">{profile.trainingDaysPerWeek}</p>
          </div>
        </div>
      </div>

      <div className="bg-primary-light rounded-2xl p-6">
        <p className="text-sm font-semibold text-primary">Your personalized plan will include:</p>
        <ul className="text-text-secondary text-sm mt-3 space-y-2">
          <li>✓ Optimized exercise selection for your goals</li>
          <li>✓ Proper rest periods based on exercise type</li>
          <li>✓ Adjustments for any injuries</li>
          <li>✓ Muscle group focus on your preferences</li>
        </ul>
      </div>
    </div>
  );
}

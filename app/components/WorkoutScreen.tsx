'use client';

import { useState } from 'react';
import { ArrowLeft, Play, SkipForward, CheckCircle, Trophy, ChevronRight, Dumbbell, Clock, Zap } from 'lucide-react';
import { WorkoutPlan } from '../lib/types';
import RestTimer from './RestTimer';

interface WorkoutScreenProps {
  plan: WorkoutPlan;
  dayIndex: number;
  onBack: () => void;
}

export default function WorkoutScreen({ plan, dayIndex, onBack }: WorkoutScreenProps) {
  const [currentDayIndex, setCurrentDayIndex] = useState(dayIndex);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [workoutStarted, setWorkoutStarted] = useState(false);
  const [resting, setResting] = useState(false);
  const [completedSets, setCompletedSets] = useState<{[key: string]: number}>({});

  const currentDay = plan.days[currentDayIndex];
  const currentExercise = currentDay.exercises[currentExerciseIndex];
  const completedSetsForExercise = completedSets[currentExercise?.id] || 0;

  const allExercisesCompleted = currentExerciseIndex >= currentDay.exercises.length;
  const isLastDay = currentDayIndex === plan.days.length - 1;

  const handleStartWorkout = () => {
    setWorkoutStarted(true);
  };

  const handleCompleteSet = () => {
    const newCompletedSets = completedSetsForExercise + 1;
    setCompletedSets({
      ...completedSets,
      [currentExercise.id]: newCompletedSets,
    });

    if (newCompletedSets < currentExercise.sets) {
      setCurrentSet(newCompletedSets + 1);
      setResting(true);
    } else {
      if (currentExerciseIndex < currentDay.exercises.length - 1) {
        setCurrentExerciseIndex(currentExerciseIndex + 1);
        setCurrentSet(1);
        setCompletedSets({
          ...completedSets,
          [currentExercise.id]: newCompletedSets,
        });
      }
    }
  };

  const handleRestComplete = () => {
    setResting(false);
  };

  const handleSkipExercise = () => {
    if (currentExerciseIndex < currentDay.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentSet(1);
    }
  };

  const handleNextDay = () => {
    if (currentDayIndex < plan.days.length - 1) {
      setCurrentDayIndex(currentDayIndex + 1);
      setCurrentExerciseIndex(0);
      setCurrentSet(1);
      setWorkoutStarted(false);
      setCompletedSets({});
    }
  };

  const handleFinishWorkout = () => {
    onBack();
  };

  if (!workoutStarted) {
    return (
      <DayOverviewScreen
        day={currentDay}
        dayNumber={currentDayIndex + 1}
        totalDays={plan.days.length}
        onStart={handleStartWorkout}
        onBack={onBack}
      />
    );
  }

  if (resting && currentExercise) {
    return (
      <RestTimer
        restTime={currentExercise.restTime}
        exerciseName={currentExercise.exerciseName}
        currentSet={currentSet}
        totalSets={currentExercise.sets}
        onComplete={handleRestComplete}
        onBack={onBack}
      />
    );
  }

  if (allExercisesCompleted) {
    return (
      <WorkoutCompleteScreen
        dayName={currentDay.name}
        dayNumber={currentDayIndex + 1}
        totalDays={plan.days.length}
        isLastDay={isLastDay}
        onNextDay={handleNextDay}
        onFinish={handleFinishWorkout}
        onBack={onBack}
      />
    );
  }

  return (
    <ExerciseScreen
      exercise={currentExercise}
      currentSet={currentSet}
      totalSets={currentExercise.sets}
      exerciseNumber={currentExerciseIndex + 1}
      totalExercises={currentDay.exercises.length}
      dayNumber={currentDayIndex + 1}
      dayName={currentDay.name}
      onCompleteSet={handleCompleteSet}
      onSkip={handleSkipExercise}
      onBack={onBack}
    />
  );
}

interface DayOverviewScreenProps {
  day: any;
  dayNumber: number;
  totalDays: number;
  onStart: () => void;
  onBack: () => void;
}

function DayOverviewScreen({
  day,
  dayNumber,
  totalDays,
  onStart,
  onBack,
}: DayOverviewScreenProps) {
  const totalVolume = day.exercises.reduce((sum: number, ex: any) => sum + ex.sets * ex.reps, 0);

  return (
    <div className="min-h-screen p-6 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-primary font-semibold"
        >
          <ArrowLeft size={20} />
          Zurück
        </button>
        <span className="text-text-secondary font-medium">Tag {dayNumber} von {totalDays}</span>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-1 text-gray-900">{day.name}</h1>
          <p className="text-text-secondary text-lg mb-6">{day.focus}</p>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-gradient-to-br from-primary to-accent-purple rounded-2xl p-4 text-white">
              <Dumbbell size={20} className="mb-2 opacity-80" />
              <p className="text-2xl font-bold">{day.exercises.length}</p>
              <p className="text-sm opacity-80">Übungen</p>
            </div>
            <div className="bg-gradient-to-br from-accent-orange to-secondary rounded-2xl p-4 text-white">
              <Zap size={20} className="mb-2 opacity-80" />
              <p className="text-2xl font-bold">{totalVolume}</p>
              <p className="text-sm opacity-80">Gesamt-Volumen</p>
            </div>
          </div>

          <div className="space-y-2">
            {day.exercises.map((ex: any, idx: number) => (
              <div
                key={ex.id}
                className="bg-white rounded-2xl p-4 shadow-ios border border-gray-100"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-xs text-primary font-semibold mb-1">Übung {idx + 1}</p>
                    <h3 className="font-bold text-base text-gray-900">{ex.exerciseName}</h3>
                    <p className="text-sm text-text-secondary mt-1">
                      {ex.sets} x {ex.reps} Wdh.
                    </p>
                  </div>
                  <div className="text-right flex items-center gap-1 text-text-secondary">
                    <Clock size={14} />
                    <p className="font-semibold text-sm">{ex.restTime}s</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onStart}
          className="ios-button w-full text-lg py-4 mt-8 flex items-center justify-center gap-2 font-bold"
        >
          <Play size={20} />
          Workout starten
        </button>
      </div>
    </div>
  );
}

interface ExerciseScreenProps {
  exercise: any;
  currentSet: number;
  totalSets: number;
  exerciseNumber: number;
  totalExercises: number;
  dayNumber: number;
  dayName: string;
  onCompleteSet: () => void;
  onSkip: () => void;
  onBack: () => void;
}

function ExerciseScreen({
  exercise,
  currentSet,
  totalSets,
  exerciseNumber,
  totalExercises,
  dayNumber,
  dayName,
  onCompleteSet,
  onSkip,
  onBack,
}: ExerciseScreenProps) {
  const progress = (exerciseNumber / totalExercises) * 100;

  return (
    <div className="min-h-screen p-6 flex flex-col bg-gradient-to-br from-primary-light to-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-primary font-semibold"
        >
          <ArrowLeft size={20} />
          Beenden
        </button>
        <span className="text-text-secondary font-bold">
          {exerciseNumber}/{totalExercises}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-gray-200 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)',
          }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div className="text-center">
          <p className="text-sm text-text-secondary mb-1">{dayName}</p>
          <h2 className="text-4xl font-bold mb-6 text-gray-900">{exercise.exerciseName}</h2>

          <div className="bg-white rounded-3xl p-8 shadow-ios-lg border border-gray-100 mb-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-text-secondary text-sm mb-2 uppercase tracking-wide">Satz</p>
                <p className="text-5xl font-bold text-primary">{currentSet}/{totalSets}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-2 uppercase tracking-wide">Wdh.</p>
                <p className="text-5xl font-bold text-gray-900">{exercise.reps}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-text-secondary">
            <Clock size={16} />
            <p className="text-sm">Pause nach diesem Satz: <span className="font-bold text-primary">{exercise.restTime}s</span></p>
          </div>
        </div>

        <div className="space-y-3 mt-8">
          <button
            onClick={onCompleteSet}
            className="ios-button w-full text-xl py-4 font-bold flex items-center justify-center gap-2"
          >
            <CheckCircle size={22} />
            Satz fertig
          </button>

          <button
            onClick={onSkip}
            className="ios-button-secondary w-full text-base py-3 flex items-center justify-center gap-2"
          >
            <SkipForward size={18} />
            Übung überspringen
          </button>

          <button
            onClick={onBack}
            className="w-full py-3 text-text-secondary font-semibold text-sm"
          >
            Workout beenden
          </button>
        </div>
      </div>
    </div>
  );
}

interface WorkoutCompleteScreenProps {
  dayName: string;
  dayNumber: number;
  totalDays: number;
  isLastDay: boolean;
  onNextDay: () => void;
  onFinish: () => void;
  onBack: () => void;
}

function WorkoutCompleteScreen({
  dayName,
  dayNumber,
  totalDays,
  isLastDay,
  onNextDay,
  onFinish,
  onBack,
}: WorkoutCompleteScreenProps) {
  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center bg-gradient-to-br from-primary-light to-white">
      <div className="text-center">
        <div className="text-8xl mb-6 animate-bounce">🎉</div>
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Stark!</h1>
        <p className="text-xl text-text-secondary mb-8">{dayName} abgeschlossen</p>

        <div className="bg-white rounded-3xl p-8 shadow-ios-lg border border-gray-100 mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-text-secondary text-sm mb-2">Heutiges Workout</p>
              <p className="text-4xl font-bold text-primary">Tag {dayNumber}</p>
            </div>
            <div>
              <p className="text-text-secondary text-sm mb-2">Plan-Fortschritt</p>
              <p className="text-4xl font-bold text-gray-900">{dayNumber}/{totalDays}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md space-y-3 mt-8">
        {!isLastDay ? (
          <>
            <button
              onClick={onNextDay}
              className="ios-button w-full text-lg py-4 flex items-center justify-center gap-2 font-bold"
            >
              Nächster Tag
              <ChevronRight size={20} />
            </button>
            <button
              onClick={onBack}
              className="ios-button-secondary w-full text-lg py-4"
            >
              Zurück zu Plänen
            </button>
          </>
        ) : (
          <>
            <div className="text-center mb-4">
              <Trophy size={32} className="text-accent-orange mx-auto mb-2" />
              <p className="text-primary font-bold text-lg">Plan abgeschlossen!</p>
            </div>
            <button
              onClick={onFinish}
              className="ios-button w-full text-lg py-4 font-bold"
            >
              Fertig
            </button>
          </>
        )}
      </div>
    </div>
  );
}

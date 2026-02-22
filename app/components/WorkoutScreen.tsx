'use client';

import { useState, useEffect } from 'react';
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
  const completedSetsForExercise = completedSets[currentExercise.id] || 0;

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
      // Move to next exercise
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
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="text-primary text-lg font-semibold"
        >
          ← Back
        </button>
        <span className="text-text-secondary">Day {dayNumber} of {totalDays}</span>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">{day.name}</h1>
          <p className="text-text-secondary text-lg mb-8">{day.focus}</p>

          <div className="space-y-3">
            {day.exercises.map((ex: any, idx: number) => (
              <div
                key={ex.id}
                className="bg-white rounded-2xl p-4 shadow-ios"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-text-secondary">Exercise {idx + 1}</p>
                    <h3 className="font-bold text-lg">{ex.exerciseName}</h3>
                    <p className="text-sm text-text-secondary mt-1">
                      {ex.sets} × {ex.reps} reps
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-text-secondary">Rest</p>
                    <p className="font-semibold">{ex.restTime}s</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary-light rounded-2xl p-6 mt-8">
            <p className="text-sm font-semibold text-primary mb-2">Workout Summary</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-text-secondary text-sm">Exercises</p>
                <p className="font-bold text-2xl">{day.exercises.length}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm">Total Volume</p>
                <p className="font-bold text-2xl">{totalVolume}</p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          className="ios-button w-full text-lg py-4"
        >
          Start Workout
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
  return (
    <div className="min-h-screen p-6 flex flex-col bg-gradient-to-br from-primary-light to-bg-light">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="text-primary text-lg font-semibold"
        >
          ← Exit
        </button>
        <span className="text-text-secondary font-semibold">
          {exerciseNumber}/{totalExercises}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div className="text-center">
          <p className="text-sm text-text-secondary mb-2">{dayName}</p>
          <h2 className="text-5xl font-bold mb-4">{exercise.exerciseName}</h2>

          <div className="bg-white rounded-3xl p-8 shadow-ios-lg mb-8">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-text-secondary text-sm mb-2">SET</p>
                <p className="text-6xl font-bold text-primary">{currentSet}/{totalSets}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-2">REPS</p>
                <p className="text-6xl font-bold">{exercise.reps}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-center">
              <p className="text-text-secondary text-sm mb-2">Rest after this set</p>
              <p className="text-3xl font-bold text-primary">{exercise.restTime}s</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onCompleteSet}
            className="ios-button w-full text-xl py-4 font-bold"
          >
            Set Complete ✓
          </button>

          <button
            onClick={onSkip}
            className="ios-button-secondary w-full text-lg py-3"
          >
            Skip Exercise
          </button>

          <button
            onClick={onBack}
            className="w-full py-3 text-text-secondary font-semibold"
          >
            Exit Workout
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
    <div className="min-h-screen p-6 flex flex-col items-center justify-center bg-gradient-to-br from-primary-light to-bg-light">
      <div className="text-center">
        <div className="text-8xl mb-6 animate-bounce">🎉</div>
        <h1 className="text-4xl font-bold mb-2">Awesome!</h1>
        <p className="text-xl text-text-secondary mb-8">{dayName} completed</p>

        <div className="bg-white rounded-3xl p-8 shadow-ios-lg mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-text-secondary text-sm mb-2">Today's Workout</p>
              <p className="text-4xl font-bold text-primary">Day {dayNumber}</p>
            </div>
            <div>
              <p className="text-text-secondary text-sm mb-2">Plan Progress</p>
              <p className="text-4xl font-bold">{dayNumber}/{totalDays}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md space-y-3 mt-12">
        {!isLastDay ? (
          <>
            <button
              onClick={onNextDay}
              className="ios-button w-full text-lg py-4"
            >
              Next Day
            </button>
            <button
              onClick={onBack}
              className="ios-button-secondary w-full text-lg py-4"
            >
              Back to Plans
            </button>
          </>
        ) : (
          <>
            <p className="text-center text-primary font-semibold">
              🏆 Plan Complete!
            </p>
            <button
              onClick={onFinish}
              className="ios-button w-full text-lg py-4"
            >
              Finish
            </button>
          </>
        )}
      </div>
    </div>
  );
}

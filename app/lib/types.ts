export type TrainingExperience = 'beginner' | 'intermediate' | 'advanced';
export type SplitType = '2-body' | '3-ppl' | '4-upper-lower' | 'bro-split';
export type TrainingGoal = 'strength' | 'hypertrophy' | 'definition';
export type TrainingDuration = 45 | 60 | 75 | 90 | 120 | 150 | 180;

export interface UserProfile {
  age: number;
  height: number; // cm
  weight: number; // kg
  injuries: string[];
  focusMuscleGroups: string[];
  trainingDaysPerWeek: number;
  experience: TrainingExperience;
  splitType: SplitType;
  goal: TrainingGoal;
  trainingDuration: TrainingDuration;
  createdAt: Date;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  userProfile: UserProfile;
  days: WorkoutDay[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkoutDay {
  id: string;
  name: string;
  focus: string; // 'Chest & Triceps', 'Back & Biceps', etc.
  exercises: WorkoutExercise[];
  estimatedDuration: number; // minutes
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  exerciseName: string;
  sets: number;
  reps: number;
  weight?: number; // kg
  restTime: number; // seconds
  notes?: string;
  alternatives?: string[];
}

export interface OngoingWorkout {
  planId: string;
  dayIndex: number;
  exerciseIndex: number;
  currentSet: number;
  isActive: boolean;
  startTime?: Date;
  completedExercises: number;
  totalExercises: number;
}

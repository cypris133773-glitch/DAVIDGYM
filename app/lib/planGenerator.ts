import { UserProfile, WorkoutPlan, WorkoutDay, WorkoutExercise } from './types';
import { EXERCISES } from './exercises';

export function generateWorkoutPlan(profile: UserProfile): WorkoutPlan {
  const days = generateWorkoutDays(profile);

  return {
    id: `plan_${Date.now()}`,
    name: `${profile.splitType.toUpperCase()} Plan - ${new Date().toLocaleDateString()}`,
    userProfile: profile,
    days,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

function generateWorkoutDays(profile: UserProfile): WorkoutDay[] {
  const days: WorkoutDay[] = [];

  switch (profile.splitType) {
    case '2-body':
      days.push(createUpperBodyDay(profile, 'Upper Body - Push Focus'));
      days.push(createLowerBodyDay(profile, 'Lower Body'));
      break;

    case '3-ppl':
      days.push(createPushDay(profile));
      days.push(createPullDay(profile));
      days.push(createLegsDay(profile));
      break;

    case '4-upper-lower':
      days.push(createUpperBodyDay(profile, 'Upper Body - Strength'));
      days.push(createLowerBodyDay(profile, 'Lower Body - Strength'));
      days.push(createUpperBodyDay(profile, 'Upper Body - Hypertrophy'));
      days.push(createLowerBodyDay(profile, 'Lower Body - Hypertrophy'));
      break;

    case 'bro-split':
      days.push(createChestDay(profile));
      days.push(createBackDay(profile));
      days.push(createShoulderDay(profile));
      days.push(createArmDay(profile));
      days.push(createLegDay(profile));
      break;
  }

  return days;
}

function createUpperBodyDay(profile: UserProfile, name: string): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  // Primary compound movements
  if (profile.goal === 'strength') {
    exercises.push(createWorkoutExercise(profile, 'chest_001', 4, 5, 240)); // Bench Press
    exercises.push(createWorkoutExercise(profile, 'back_002', 4, 5, 240)); // Barbell Row
  } else {
    exercises.push(createWorkoutExercise(profile, 'chest_004', 4, 8, 120)); // Dumbbell Bench
    exercises.push(createWorkoutExercise(profile, 'back_006', 4, 8, 120)); // Dumbbell Row
  }

  // Secondary exercises
  exercises.push(createWorkoutExercise(profile, 'shoulders_002', 3, 8, 120));
  exercises.push(createWorkoutExercise(profile, 'chest_008', 3, 10, 90));
  exercises.push(createWorkoutExercise(profile, 'biceps_001', 3, 8, 90));
  exercises.push(createWorkoutExercise(profile, 'triceps_002', 3, 10, 60));

  return {
    id: `day_${Date.now()}_1`,
    name,
    focus: 'Upper Body',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createLowerBodyDay(profile: UserProfile, name: string): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  // Primary compound
  if (profile.goal === 'strength') {
    exercises.push(createWorkoutExercise(profile, 'quads_001', 4, 5, 240)); // Squat
    exercises.push(createWorkoutExercise(profile, 'hamstrings_001', 3, 6, 180)); // RDL
  } else {
    exercises.push(createWorkoutExercise(profile, 'quads_004', 4, 8, 120)); // Goblet Squat
    exercises.push(createWorkoutExercise(profile, 'hamstrings_002', 3, 10, 90)); // Leg Curl
  }

  // Secondary
  exercises.push(createWorkoutExercise(profile, 'quads_006', 3, 12, 90)); // Leg Extension
  exercises.push(createWorkoutExercise(profile, 'glutes_001', 3, 8, 120)); // Hip Thrust
  exercises.push(createWorkoutExercise(profile, 'calves_001', 3, 12, 60)); // Calf Raise

  return {
    id: `day_${Date.now()}_2`,
    name,
    focus: 'Lower Body',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createPushDay(profile: UserProfile): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  exercises.push(createWorkoutExercise(profile, 'chest_001', 4, 6, 180));
  exercises.push(createWorkoutExercise(profile, 'shoulders_001', 4, 6, 180));
  exercises.push(createWorkoutExercise(profile, 'triceps_001', 3, 8, 120));
  exercises.push(createWorkoutExercise(profile, 'chest_008', 3, 10, 90));
  exercises.push(createWorkoutExercise(profile, 'shoulders_004', 3, 12, 60));
  exercises.push(createWorkoutExercise(profile, 'triceps_002', 3, 12, 60));

  return {
    id: `day_${Date.now()}_push`,
    name: 'Push Day',
    focus: 'Chest, Shoulders, Triceps',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createPullDay(profile: UserProfile): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  exercises.push(createWorkoutExercise(profile, 'back_003', 4, 6, 180)); // Pull-ups
  exercises.push(createWorkoutExercise(profile, 'back_002', 4, 6, 180)); // Row
  exercises.push(createWorkoutExercise(profile, 'biceps_001', 3, 8, 120));
  exercises.push(createWorkoutExercise(profile, 'back_007', 3, 12, 60)); // Face Pulls
  exercises.push(createWorkoutExercise(profile, 'biceps_006', 3, 10, 90)); // Hammer Curl

  return {
    id: `day_${Date.now()}_pull`,
    name: 'Pull Day',
    focus: 'Back, Biceps',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createLegsDay(profile: UserProfile): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  exercises.push(createWorkoutExercise(profile, 'quads_001', 4, 6, 240)); // Squat
  exercises.push(createWorkoutExercise(profile, 'hamstrings_001', 3, 6, 180)); // RDL
  exercises.push(createWorkoutExercise(profile, 'quads_006', 3, 12, 90)); // Leg Extension
  exercises.push(createWorkoutExercise(profile, 'hamstrings_002', 3, 12, 90)); // Leg Curl
  exercises.push(createWorkoutExercise(profile, 'glutes_001', 3, 8, 120)); // Hip Thrust
  exercises.push(createWorkoutExercise(profile, 'calves_001', 3, 15, 60)); // Calf Raise

  return {
    id: `day_${Date.now()}_legs`,
    name: 'Legs Day',
    focus: 'Quads, Hamstrings, Glutes, Calves',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createChestDay(profile: UserProfile): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  exercises.push(createWorkoutExercise(profile, 'chest_001', 4, 6, 180));
  exercises.push(createWorkoutExercise(profile, 'chest_004', 3, 8, 120));
  exercises.push(createWorkoutExercise(profile, 'chest_008', 3, 10, 90));
  exercises.push(createWorkoutExercise(profile, 'chest_009', 3, 12, 60));

  return {
    id: `day_${Date.now()}_chest`,
    name: 'Chest Day',
    focus: 'Chest',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createBackDay(profile: UserProfile): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  exercises.push(createWorkoutExercise(profile, 'back_003', 4, 6, 180));
  exercises.push(createWorkoutExercise(profile, 'back_002', 3, 8, 180));
  exercises.push(createWorkoutExercise(profile, 'back_007', 3, 12, 60));
  exercises.push(createWorkoutExercise(profile, 'biceps_001', 3, 8, 120));

  return {
    id: `day_${Date.now()}_back`,
    name: 'Back Day',
    focus: 'Back, Biceps',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createShoulderDay(profile: UserProfile): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  exercises.push(createWorkoutExercise(profile, 'shoulders_001', 4, 6, 180));
  exercises.push(createWorkoutExercise(profile, 'shoulders_002', 3, 8, 120));
  exercises.push(createWorkoutExercise(profile, 'shoulders_004', 3, 12, 60));
  exercises.push(createWorkoutExercise(profile, 'shoulders_006', 3, 10, 90));

  return {
    id: `day_${Date.now()}_shoulders`,
    name: 'Shoulders Day',
    focus: 'Shoulders',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createArmDay(profile: UserProfile): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  exercises.push(createWorkoutExercise(profile, 'biceps_001', 4, 8, 120));
  exercises.push(createWorkoutExercise(profile, 'triceps_001', 4, 8, 120));
  exercises.push(createWorkoutExercise(profile, 'biceps_006', 3, 10, 90));
  exercises.push(createWorkoutExercise(profile, 'triceps_002', 3, 12, 60));

  return {
    id: `day_${Date.now()}_arms`,
    name: 'Arms Day',
    focus: 'Biceps, Triceps',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createLegDay(profile: UserProfile): WorkoutDay {
  const exercises: WorkoutExercise[] = [];

  exercises.push(createWorkoutExercise(profile, 'quads_001', 4, 6, 240));
  exercises.push(createWorkoutExercise(profile, 'hamstrings_001', 3, 6, 180));
  exercises.push(createWorkoutExercise(profile, 'quads_006', 3, 12, 90));
  exercises.push(createWorkoutExercise(profile, 'hamstrings_002', 3, 12, 90));
  exercises.push(createWorkoutExercise(profile, 'glutes_001', 3, 8, 120));
  exercises.push(createWorkoutExercise(profile, 'calves_001', 3, 15, 60));

  return {
    id: `day_${Date.now()}_legs`,
    name: 'Leg Day',
    focus: 'Legs',
    exercises,
    estimatedDuration: profile.trainingDuration || 60,
  };
}

function createWorkoutExercise(
  profile: UserProfile,
  exerciseId: string,
  sets: number,
  reps: number,
  restTime: number
): WorkoutExercise {
  const exercise = EXERCISES.find(ex => ex.id === exerciseId);

  if (!exercise) {
    throw new Error(`Exercise ${exerciseId} not found`);
  }

  return {
    id: `${exerciseId}_${Date.now()}`,
    exerciseId,
    exerciseName: exercise.name,
    sets,
    reps,
    restTime: exercise.restTime || restTime,
    notes: '',
  };
}

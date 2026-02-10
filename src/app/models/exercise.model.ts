export interface Exercise {
  id: string;
  name: string;
  type: ExerciseType;
  primaryAttribute: 'strength' | 'stamina' | 'agility';
  secondaryAttribute?: 'strength' | 'stamina' | 'agility';
}

export enum ExerciseType {
  STRENGTH = 'STRENGTH',
  CARDIO = 'CARDIO',
  FLEXIBILITY = 'FLEXIBILITY',
  MIXED = 'MIXED'
}

export interface ExerciseSet {
  reps: number;
  weight: number;
  completedAt: Date;
}

export interface WorkoutExercise {
  exercise: Exercise;
  sets: ExerciseSet[];
}

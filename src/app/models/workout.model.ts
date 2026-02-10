import { WorkoutExercise } from './exercise.model';
import { RpgAttributes } from './rpg-attributes.model';

export interface Workout {
  id: string;
  name: string;
  exercises: WorkoutExercise[];
  startedAt: Date;
  completedAt?: Date;
  xpGained: number;
  attributesGained: RpgAttributes;
}

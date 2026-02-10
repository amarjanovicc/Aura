import { Injectable, signal, inject } from '@angular/core';
import { Workout } from '../models/workout.model';
import { WorkoutExercise, Exercise, ExerciseSet, ExerciseType } from '../models/exercise.model';
import { RpgAttributes } from '../models/rpg-attributes.model';
import { AvatarService } from './avatar.service';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  private readonly STORAGE_KEY = 'aura_workouts';
  private readonly EXERCISES_KEY = 'aura_exercises';
  private avatarService = inject(AvatarService);

  currentWorkout = signal<Workout | null>(null);
  workoutHistory = signal<Workout[]>([]);
  availableExercises = signal<Exercise[]>([]);

  constructor() {
    this.loadWorkoutHistory();
    this.initializeExercises();
  }

  startWorkout(name: string): Workout {
    const workout: Workout = {
      id: this.generateId(),
      name,
      exercises: [],
      startedAt: new Date(),
      xpGained: 0,
      attributesGained: { strength: 0, stamina: 0, agility: 0 }
    };
    
    this.currentWorkout.set(workout);
    return workout;
  }

  addExerciseToWorkout(exercise: Exercise): void {
    const workout = this.currentWorkout();
    if (!workout) return;

    const workoutExercise: WorkoutExercise = {
      exercise,
      sets: []
    };

    workout.exercises.push(workoutExercise);
    this.currentWorkout.set({ ...workout });
  }

  addSetToExercise(exerciseIndex: number, reps: number, weight: number): void {
    const workout = this.currentWorkout();
    if (!workout || !workout.exercises[exerciseIndex]) return;

    const set: ExerciseSet = {
      reps,
      weight,
      completedAt: new Date()
    };

    workout.exercises[exerciseIndex].sets.push(set);
    
    // Calculate XP for this set
    const exercise = workout.exercises[exerciseIndex].exercise;
    const xpGained = this.calculateSetXp(reps, weight, exercise);
    
    // Distribute XP to attributes
    const attributeXp = this.distributeXp(xpGained, exercise);
    workout.xpGained += xpGained;
    workout.attributesGained.strength += attributeXp.strength;
    workout.attributesGained.stamina += attributeXp.stamina;
    workout.attributesGained.agility += attributeXp.agility;

    this.currentWorkout.set({ ...workout });
  }

  completeWorkout(): Workout | null {
    const workout = this.currentWorkout();
    if (!workout) return null;

    workout.completedAt = new Date();
    
    // Apply XP gains to avatar
    this.avatarService.addMultipleAttributeXp(workout.attributesGained);

    // Save to history
    const history = this.workoutHistory();
    history.unshift(workout);
    this.saveWorkoutHistory(history);
    this.workoutHistory.set([...history]);

    this.currentWorkout.set(null);
    return workout;
  }

  cancelWorkout(): void {
    this.currentWorkout.set(null);
  }

  private calculateSetXp(reps: number, weight: number, exercise: Exercise): number {
    // Base XP calculation: (reps * weight) with exercise type multiplier
    let baseXp = reps * weight;
    
    switch (exercise.type) {
      case ExerciseType.STRENGTH:
        baseXp *= 1.2;
        break;
      case ExerciseType.CARDIO:
        baseXp *= 1.0;
        break;
      case ExerciseType.FLEXIBILITY:
        baseXp *= 0.8;
        break;
      case ExerciseType.MIXED:
        baseXp *= 1.1;
        break;
    }

    return Math.floor(baseXp);
  }

  private distributeXp(totalXp: number, exercise: Exercise): RpgAttributes {
    const distribution: RpgAttributes = { strength: 0, stamina: 0, agility: 0 };
    
    // Primary attribute gets 60% of XP
    distribution[exercise.primaryAttribute] = Math.floor(totalXp * 0.6);
    
    // Secondary attribute gets 30% if exists
    if (exercise.secondaryAttribute) {
      distribution[exercise.secondaryAttribute] = Math.floor(totalXp * 0.3);
    }
    
    // Remaining 10% (or 40% if no secondary) distributed evenly
    const remaining = totalXp - distribution.strength - distribution.stamina - distribution.agility;
    const perAttribute = Math.floor(remaining / 3);
    distribution.strength += perAttribute;
    distribution.stamina += perAttribute;
    distribution.agility += perAttribute;

    return distribution;
  }

  private initializeExercises(): void {
    const stored = localStorage.getItem(this.EXERCISES_KEY);
    if (stored) {
      this.availableExercises.set(JSON.parse(stored));
    } else {
      const defaultExercises: Exercise[] = [
        { id: '1', name: 'Bench Press', type: ExerciseType.STRENGTH, primaryAttribute: 'strength', secondaryAttribute: 'stamina' },
        { id: '2', name: 'Squat', type: ExerciseType.STRENGTH, primaryAttribute: 'strength', secondaryAttribute: 'stamina' },
        { id: '3', name: 'Deadlift', type: ExerciseType.STRENGTH, primaryAttribute: 'strength', secondaryAttribute: 'stamina' },
        { id: '4', name: 'Pull-ups', type: ExerciseType.STRENGTH, primaryAttribute: 'strength', secondaryAttribute: 'agility' },
        { id: '5', name: 'Running', type: ExerciseType.CARDIO, primaryAttribute: 'stamina', secondaryAttribute: 'agility' },
        { id: '6', name: 'Cycling', type: ExerciseType.CARDIO, primaryAttribute: 'stamina', secondaryAttribute: 'agility' },
        { id: '7', name: 'Burpees', type: ExerciseType.MIXED, primaryAttribute: 'stamina', secondaryAttribute: 'agility' },
        { id: '8', name: 'Box Jumps', type: ExerciseType.MIXED, primaryAttribute: 'agility', secondaryAttribute: 'strength' },
        { id: '9', name: 'Yoga', type: ExerciseType.FLEXIBILITY, primaryAttribute: 'agility', secondaryAttribute: 'stamina' },
        { id: '10', name: 'Plank', type: ExerciseType.MIXED, primaryAttribute: 'stamina', secondaryAttribute: 'strength' }
      ];
      this.availableExercises.set(defaultExercises);
      localStorage.setItem(this.EXERCISES_KEY, JSON.stringify(defaultExercises));
    }
  }

  private loadWorkoutHistory(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      const workouts = JSON.parse(stored) as Workout[];
      // Convert date strings back to Date objects
      workouts.forEach(w => {
        w.startedAt = new Date(w.startedAt);
        if (w.completedAt) w.completedAt = new Date(w.completedAt);
        w.exercises.forEach(e => {
          e.sets.forEach(s => s.completedAt = new Date(s.completedAt));
        });
      });
      this.workoutHistory.set(workouts);
    }
  }

  private saveWorkoutHistory(workouts: Workout[]): void {
    // Keep only last 50 workouts
    const toSave = workouts.slice(0, 50);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(toSave));
  }

  private generateId(): string {
    return `workout_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  }
}

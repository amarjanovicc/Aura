import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkoutService } from '../../services/workout.service';
import { Exercise } from '../../models/exercise.model';

@Component({
  selector: 'app-workout-tracker',
  imports: [CommonModule, FormsModule],
  templateUrl: './workout-tracker.component.html',
  styleUrl: './workout-tracker.component.scss'
})
export class WorkoutTrackerComponent {
  private workoutService = inject(WorkoutService);
  
  currentWorkout = this.workoutService.currentWorkout;
  availableExercises = this.workoutService.availableExercises;

  workoutName = signal('');
  selectedExercise = signal<Exercise | null>(null);
  currentReps = signal(0);
  currentWeight = signal(0);
  showExerciseSelector = signal(false);
  showXpGained = signal(false);
  lastXpGained = signal(0);

  startWorkout(): void {
    const name = this.workoutName() || 'Workout Session';
    this.workoutService.startWorkout(name);
    this.workoutName.set('');
  }

  selectExercise(exercise: Exercise): void {
    this.selectedExercise.set(exercise);
    this.workoutService.addExerciseToWorkout(exercise);
    this.showExerciseSelector.set(false);
  }

  addSet(): void {
    const workout = this.currentWorkout();
    if (!workout || !this.selectedExercise()) return;

    const exerciseIndex = workout.exercises.findIndex(
      e => e.exercise.id === this.selectedExercise()!.id
    );

    if (exerciseIndex === -1) return;

    const reps = this.currentReps();
    const weight = this.currentWeight();

    if (reps > 0) {
      this.workoutService.addSetToExercise(exerciseIndex, reps, weight);
      
      // Show XP gained animation
      this.showXpAnimation();
      
      // Reset input
      this.currentReps.set(0);
      this.currentWeight.set(0);
    }
  }

  completeWorkout(): void {
    const completed = this.workoutService.completeWorkout();
    if (completed) {
      this.lastXpGained.set(completed.xpGained);
      this.showXpGained.set(true);
      setTimeout(() => this.showXpGained.set(false), 3000);
    }
    this.selectedExercise.set(null);
  }

  cancelWorkout(): void {
    this.workoutService.cancelWorkout();
    this.selectedExercise.set(null);
  }

  private showXpAnimation(): void {
    // Simple visual feedback
    this.showXpGained.set(true);
    setTimeout(() => this.showXpGained.set(false), 1000);
  }
}

import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AvatarService } from '../../services/avatar.service';
import { WorkoutService } from '../../services/workout.service';
import { AvatarDisplayComponent } from '../avatar-display/avatar-display.component';
import { WorkoutTrackerComponent } from '../workout-tracker/workout-tracker.component';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, AvatarDisplayComponent, WorkoutTrackerComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private avatarService = inject(AvatarService);
  private workoutService = inject(WorkoutService);
  
  avatar = this.avatarService.avatar;
  workoutHistory = this.workoutService.workoutHistory;
  
  showAvatarCreation = signal(false);
  newAvatarName = signal('');

  constructor() {
    // Show avatar creation if no avatar exists
    if (!this.avatar()) {
      this.showAvatarCreation.set(true);
    }
  }

  createAvatar(): void {
    const name = this.newAvatarName() || 'Hero';
    this.avatarService.createAvatar(name);
    this.showAvatarCreation.set(false);
    this.newAvatarName.set('');
  }

  resetProgress(): void {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      this.avatarService.resetAvatar();
      this.showAvatarCreation.set(true);
    }
  }

  getTotalWorkouts(): number {
    return this.workoutHistory().length;
  }

  getTotalXpFromWorkouts(): number {
    return this.workoutHistory().reduce((sum, w) => sum + w.xpGained, 0);
  }
}

import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvatarService } from '../../services/avatar.service';

@Component({
  selector: 'app-avatar-display',
  imports: [CommonModule],
  templateUrl: './avatar-display.component.html',
  styleUrl: './avatar-display.component.scss'
})
export class AvatarDisplayComponent {
  private avatarService = inject(AvatarService);
  
  avatar = this.avatarService.avatar;

  strengthProgress = computed(() => 
    this.avatarService.getAttributeProgress('strength')
  );
  
  staminaProgress = computed(() => 
    this.avatarService.getAttributeProgress('stamina')
  );
  
  agilityProgress = computed(() => 
    this.avatarService.getAttributeProgress('agility')
  );
}

import { Injectable, signal } from '@angular/core';
import { Avatar } from '../models/avatar.model';
import { RpgAttributes, DetailedRpgAttributes, AttributeProgress } from '../models/rpg-attributes.model';

@Injectable({
  providedIn: 'root'
})
export class AvatarService {
  private readonly STORAGE_KEY = 'aura_avatar';
  private readonly BASE_XP_REQUIRED = 100;
  private readonly XP_MULTIPLIER = 1.5;

  avatar = signal<Avatar | null>(null);

  constructor() {
    this.loadAvatar();
  }

  createAvatar(name: string): Avatar {
    const avatar: Avatar = {
      id: this.generateId(),
      name,
      level: 1,
      totalXp: 0,
      attributes: {
        strength: { currentXp: 0, requiredXp: this.BASE_XP_REQUIRED, level: 1 },
        stamina: { currentXp: 0, requiredXp: this.BASE_XP_REQUIRED, level: 1 },
        agility: { currentXp: 0, requiredXp: this.BASE_XP_REQUIRED, level: 1 }
      },
      createdAt: new Date(),
      lastUpdated: new Date()
    };
    
    this.saveAvatar(avatar);
    this.avatar.set(avatar);
    return avatar;
  }

  addAttributeXp(attribute: 'strength' | 'stamina' | 'agility', xp: number): void {
    const currentAvatar = this.avatar();
    if (!currentAvatar) return;

    const attrProgress = currentAvatar.attributes[attribute];
    attrProgress.currentXp += xp;
    currentAvatar.totalXp += xp;

    // Check for level up
    while (attrProgress.currentXp >= attrProgress.requiredXp) {
      attrProgress.currentXp -= attrProgress.requiredXp;
      attrProgress.level++;
      attrProgress.requiredXp = Math.floor(this.BASE_XP_REQUIRED * Math.pow(this.XP_MULTIPLIER, attrProgress.level - 1));
    }

    // Update overall level (average of all attributes)
    currentAvatar.level = Math.floor(
      (currentAvatar.attributes.strength.level +
       currentAvatar.attributes.stamina.level +
       currentAvatar.attributes.agility.level) / 3
    );

    currentAvatar.lastUpdated = new Date();
    this.saveAvatar(currentAvatar);
    this.avatar.set({ ...currentAvatar });
  }

  addMultipleAttributeXp(xpGains: RpgAttributes): void {
    if (xpGains.strength > 0) this.addAttributeXp('strength', xpGains.strength);
    if (xpGains.stamina > 0) this.addAttributeXp('stamina', xpGains.stamina);
    if (xpGains.agility > 0) this.addAttributeXp('agility', xpGains.agility);
  }

  getAttributeProgress(attribute: 'strength' | 'stamina' | 'agility'): number {
    const currentAvatar = this.avatar();
    if (!currentAvatar) return 0;
    
    const attrProgress = currentAvatar.attributes[attribute];
    return (attrProgress.currentXp / attrProgress.requiredXp) * 100;
  }

  private loadAvatar(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      const avatar = JSON.parse(stored) as Avatar;
      // Convert date strings back to Date objects
      avatar.createdAt = new Date(avatar.createdAt);
      avatar.lastUpdated = new Date(avatar.lastUpdated);
      this.avatar.set(avatar);
    }
  }

  private saveAvatar(avatar: Avatar): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(avatar));
  }

  private generateId(): string {
    return `avatar_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  }

  resetAvatar(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.avatar.set(null);
  }
}

export interface RpgAttributes {
  strength: number;
  stamina: number;
  agility: number;
}

export interface AttributeProgress {
  currentXp: number;
  requiredXp: number;
  level: number;
}

export interface DetailedRpgAttributes {
  strength: AttributeProgress;
  stamina: AttributeProgress;
  agility: AttributeProgress;
}

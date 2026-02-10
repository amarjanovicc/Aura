import { DetailedRpgAttributes } from './rpg-attributes.model';

export interface Avatar {
  id: string;
  name: string;
  level: number;
  totalXp: number;
  attributes: DetailedRpgAttributes;
  createdAt: Date;
  lastUpdated: Date;
}

export type Rarity = 'normal' | 'magic' | 'rare';

export type ElementType =
  | '草木系'
  | '露水系'
  | '螢火系'
  | '雷風系'
  | '岩土系'
  | '霧影系';

export interface SpriteStats {
  str: number; // 力
  int: number; // 智
  agi: number; // 敏
  hp: number;  // 命
  mp: number;  // 魔
  luk: number; // 運
}

export type ArtArchetype =
  | 'sprout'
  | 'mossling'
  | 'acorn'
  | 'petal'
  | 'droplet'
  | 'otter'
  | 'lotus'
  | 'lantern'
  | 'moth'
  | 'ember'
  | 'breeze'
  | 'owl'
  | 'spark'
  | 'pebble'
  | 'turtle'
  | 'crystal'
  | 'wisp'
  | 'cat'
  | 'cloak'
  | 'stag-legend'
  | 'tortoise-legend'
  | 'phoenix-legend'
  | 'thunder-legend'
  | 'fox-legend';

export interface Sprite {
  id: string;
  name: string;
  title: string;
  rarity: Rarity;
  element: ElementType;
  stats: SpriteStats;
  growthStars: string;
  growthRateText: string;
  skillName: string;
  skillDesc: string;
  lore: string;
  archetype: ArtArchetype;
  accentHue: number;
}

export interface StudentBinding {
  studentCode: string;
  spriteId: string;
  boundAt: string;
}

export interface ForestWorldState {
  availableIds: string[];
  bindings: StudentBinding[];
  worldStarted: boolean;
  worldActivatedAt: string | null;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'warning';
}

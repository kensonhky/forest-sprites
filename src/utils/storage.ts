import { SPRITES_POOL, SPRITE_BY_ID } from '../data/spritesData';
import type { ForestWorldState, Rarity, Sprite, StudentBinding } from '../types';

const STORAGE_KEY = 'forest-sprites-world-v1';

export function createInitialState(): ForestWorldState {
  return {
    availableIds: SPRITES_POOL.map((s) => s.id),
    bindings: [],
    worldStarted: false,
    worldActivatedAt: null,
  };
}

export function normalizeStudentCode(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .toUpperCase();
}

export function loadForestState(): ForestWorldState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<ForestWorldState>;
    const validAvailable = Array.isArray(parsed.availableIds)
      ? parsed.availableIds.filter((id) => typeof id === 'string' && id in SPRITE_BY_ID)
      : SPRITES_POOL.map((s) => s.id);
    const validBindings: StudentBinding[] = Array.isArray(parsed.bindings)
      ? parsed.bindings.filter(
          (b): b is StudentBinding =>
            Boolean(b) &&
            typeof b.studentCode === 'string' &&
            typeof b.spriteId === 'string' &&
            b.spriteId in SPRITE_BY_ID
        )
      : [];
    // Ensure bound sprite IDs are not duplicated in availableIds
    const boundSet = new Set(validBindings.map((b) => b.spriteId));
    const dedupedAvailable = validAvailable.filter((id) => !boundSet.has(id));
    return {
      availableIds: dedupedAvailable,
      bindings: validBindings,
      worldStarted: Boolean(parsed.worldStarted),
      worldActivatedAt: typeof parsed.worldActivatedAt === 'string' ? parsed.worldActivatedAt : null,
    };
  } catch {
    return createInitialState();
  }
}

export function saveForestState(state: ForestWorldState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/private-mode storage failures gracefully
  }
}

export function clearForestState(): ForestWorldState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures
  }
  return createInitialState();
}

/** Unbiased cryptographic random integer in [0, max) */
function secureRandomInt(max: number): number {
  if (max <= 1) return 0;
  const array = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  let value = 0;
  do {
    crypto.getRandomValues(array);
    value = array[0];
  } while (value >= limit);
  return value % max;
}

export function drawRandomSpriteFromPool(availableIds: string[]): Sprite | null {
  if (availableIds.length === 0) return null;
  const idx = secureRandomInt(availableIds.length);
  const pickedId = availableIds[idx];
  return SPRITE_BY_ID[pickedId] ?? null;
}

export function getRemainingCounts(availableIds: string[]): Record<Rarity, number> {
  const counts: Record<Rarity, number> = { rare: 0, magic: 0, normal: 0 };
  for (const id of availableIds) {
    const sprite = SPRITE_BY_ID[id];
    if (sprite) counts[sprite.rarity] += 1;
  }
  return counts;
}

const DEMO_CLASSES = ['3A', '3B', '4A'];

export function generateNextDemoCode(existingBindings: StudentBinding[]): string {
  const used = new Set(existingBindings.map((b) => b.studentCode));
  for (const cls of DEMO_CLASSES) {
    for (let seat = 1; seat <= 35; seat += 1) {
      const code = `${cls} ${String(seat).padStart(2, '0')}`;
      if (!used.has(code)) return code;
    }
  }
  return `測試 ${existingBindings.length + 1}`;
}

export function simulatePulls(
  state: ForestWorldState,
  count: number
): { nextState: ForestWorldState; drawnCount: number } {
  const nextAvailable = [...state.availableIds];
  const nextBindings = [...state.bindings];
  let drawnCount = 0;

  for (let i = 0; i < count; i += 1) {
    if (nextAvailable.length === 0) break;
    const idx = secureRandomInt(nextAvailable.length);
    const [spriteId] = nextAvailable.splice(idx, 1);
    const studentCode = generateNextDemoCode(nextBindings);
    nextBindings.unshift({
      studentCode,
      spriteId,
      boundAt: new Date().toISOString(),
    });
    drawnCount += 1;
  }

  return {
    nextState: {
      ...state,
      availableIds: nextAvailable,
      bindings: nextBindings,
    },
    drawnCount,
  };
}

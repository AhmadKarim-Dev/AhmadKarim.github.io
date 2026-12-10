/**
 * Shared vocabulary for systems and articles.
 * A tag used in a content file must exist here, or the build stops and names the file.
 * Add a tag = add one line.
 */

export const TAGS = {
  gas: 'GAS',
  cmc: 'CMC',
  networking: 'Networking',
  lyra: 'Lyra',
  ui: 'UI',
  animation: 'Animation',
  ai: 'AI',
  tools: 'Tools',
} as const;

export type TagId = keyof typeof TAGS;
export const TAG_IDS = Object.keys(TAGS) as [TagId, ...TagId[]];

/** Article types. `color`: 'accent', 'highlight', or any CSS color. */
export const KINDS = {
  'deep-dive': { label: 'Deep dive', color: 'accent' },
  research: { label: 'Research', color: 'highlight' },
  tutorial: { label: 'Tutorial', color: '#B9A2FF' },
} as const;

export type KindId = keyof typeof KINDS;
export const KIND_IDS = Object.keys(KINDS) as [KindId, ...KindId[]];

/** How a system's code can be seen. */
export const SOURCE = {
  public: { label: 'Public source', solid: true },
  private: { label: 'Private', solid: false },
  'video-only': { label: 'Video only', solid: false },
} as const;

export type SourceId = keyof typeof SOURCE;
export const SOURCE_IDS = Object.keys(SOURCE) as [SourceId, ...SourceId[]];

export function colorVar(c: string): string {
  if (c === 'accent') return 'var(--accent)';
  if (c === 'highlight') return 'var(--highlight)';
  return c;
}

/** Game status badge. `color`: 'accent', 'highlight', or any CSS color; `solid: false` = outlined badge. */
export const STATUS = {
  released: { label: 'Released', color: '#7CF29A', solid: true },
  'early-access': { label: 'Early access', color: 'accent', solid: true },
  'in-development': { label: 'In development', color: '#B9A2FF', solid: true },
  canceled: { label: 'Canceled', color: '#A3AABB', solid: false },
  unannounced: { label: 'Unannounced', color: '#A3AABB', solid: false },
} as const;

export type StatusId = keyof typeof STATUS;
export const STATUS_IDS = Object.keys(STATUS) as [StatusId, ...StatusId[]];

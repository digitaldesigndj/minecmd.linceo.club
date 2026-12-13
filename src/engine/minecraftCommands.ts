export type MinecraftEdition = 'java' | 'bedrock';
export type CoordinateMode = 'relative' | 'absolute';
export type PlacementAnchor = 'center' | 'ahead';

export interface OriginCoords {
  x: number;
  y: number;
  z: number;
}

export interface VoxelBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export type FillMode = 'replace' | 'hollow' | 'outline' | 'keep' | 'destroy';

export interface CommandExecutionResult {
  ok: boolean;
  error?: string;
  bounds?: VoxelBounds;
  blocksChanged: number;
  volume: number;
}

// Grid boundaries centered around (0, 0, 0) in local castle space
export const GRID_MIN_X = -32;
export const GRID_MAX_X = 32;
export const GRID_MIN_Y = -6;
export const GRID_MAX_Y = 52;
export const GRID_MIN_Z = -32;
export const GRID_MAX_Z = 32;

const SIZE_X = GRID_MAX_X - GRID_MIN_X + 1; // 65
const SIZE_Y = GRID_MAX_Y - GRID_MIN_Y + 1; // 59
const SIZE_Z = GRID_MAX_Z - GRID_MIN_Z + 1; // 65
const TOTAL_CELLS = SIZE_X * SIZE_Y * SIZE_Z;

/**
 * Canonical block types supported by the voxel renderer and command parser.
 * ID 0 is always 'air'.
 */
export const BLOCK_IDS = [
  'air',
  'stone_bricks',
  'mossy_stone_bricks',
  'cracked_stone_bricks',
  'cobblestone',
  'stone',
  'grass_block',
  'dirt',
  'water',
  'lava',
  'oak_planks',
  'spruce_planks',
  'dark_oak_planks',
  'oak_log',
  'oak_leaves',
  'oak_fence',
  'spruce_fence',
  'iron_bars',
  'glass_pane',
  'torch',
  'lantern',
  'soul_lantern',
  'gold_block',
  'red_carpet',
  'red_banner',
  'bookshelf',
  'polished_blackstone_bricks',
  'cracked_polished_blackstone_bricks',
  'gilded_blackstone',
  'basalt',
  'crimson_planks',
  'crimson_stem',
  'nether_wart_block',
  'nether_brick_fence',
  'smooth_sandstone',
  'cut_sandstone',
  'chiseled_sandstone',
  'terracotta',
  'acacia_planks',
  'deepslate_bricks',
  'cobbled_deepslate',
  'polished_deepslate',
  'dark_prismarine',
  'blue_ice',
  'stone_brick_stairs',
  'dark_oak_stairs',
  'campfire',
  'obsidian',
  'crying_obsidian',
  'magma_block',
  'redstone_block',
  'tuff_bricks',
  'anvil',
  'tinted_glass',
  'lime_glazed_terracotta',
  'bricks',
  'lime_carpet',
  'quartz_block',
  'quartz_pillar',
  'white_concrete',
  'copper_block',
] as const;

export type CanonicalBlock = (typeof BLOCK_IDS)[number];

const BLOCK_INDEX_MAP = new Map<string, number>();
BLOCK_IDS.forEach((name, idx) => {
  BLOCK_INDEX_MAP.set(name, idx);
});

const TRANSPARENT_OR_NON_OCCLUDING = new Set<number>([
  BLOCK_INDEX_MAP.get('air')!,
  BLOCK_INDEX_MAP.get('water')!,
  BLOCK_INDEX_MAP.get('oak_leaves')!,
  BLOCK_INDEX_MAP.get('oak_fence')!,
  BLOCK_INDEX_MAP.get('spruce_fence')!,
  BLOCK_INDEX_MAP.get('nether_brick_fence')!,
  BLOCK_INDEX_MAP.get('iron_bars')!,
  BLOCK_INDEX_MAP.get('glass_pane')!,
  BLOCK_INDEX_MAP.get('torch')!,
  BLOCK_INDEX_MAP.get('lantern')!,
  BLOCK_INDEX_MAP.get('soul_lantern')!,
  BLOCK_INDEX_MAP.get('red_carpet')!,
  BLOCK_INDEX_MAP.get('red_banner')!,
  BLOCK_INDEX_MAP.get('campfire')!,
  BLOCK_INDEX_MAP.get('anvil')!,
  BLOCK_INDEX_MAP.get('tinted_glass')!,
  BLOCK_INDEX_MAP.get('lime_carpet')!,
]);

export function normalizeBlockName(rawBlock: string): CanonicalBlock {
  // Strip namespace and block states: minecraft:stone_bricks[facing=north] -> stone_bricks
  const clean = rawBlock
    .trim()
    .toLowerCase()
    .replace(/^minecraft:/, '')
    .replace(/\[.*\]$/, '');

  if (BLOCK_INDEX_MAP.has(clean)) {
    return clean as CanonicalBlock;
  }

  // Common Minecraft aliases mapped to canonical textures
  if (clean.includes('wall_torch')) return 'torch';
  if (clean.includes('soul_torch')) return 'torch';
  if (clean.includes('soul_lantern')) return 'soul_lantern';
  if (clean.includes('lantern')) return 'lantern';
  if (clean.includes('tinted_glass')) return 'tinted_glass';
  if (clean.includes('stained_glass_pane') || clean.includes('glass_pane') || clean === 'glass') {
    return 'glass_pane';
  }
  if (clean.includes('crying_obsidian')) return 'crying_obsidian';
  if (clean.includes('obsidian')) return 'obsidian';
  if (clean.includes('magma')) return 'magma_block';
  if (clean.includes('redstone')) return 'redstone_block';
  if (clean.includes('tuff')) return 'tuff_bricks';
  if (clean.includes('anvil')) return 'anvil';
  if (clean.includes('lime_glazed_terracotta')) return 'lime_glazed_terracotta';
  if (clean.includes('lime_carpet')) return 'lime_carpet';
  if (clean.includes('quartz_pillar')) return 'quartz_pillar';
  if (clean.includes('quartz')) return 'quartz_block';
  if (clean.includes('white_concrete') || clean.includes('calcite')) return 'white_concrete';
  if (clean.includes('copper')) return 'copper_block';
  if (clean === 'bricks' || clean === 'brick_stairs' || clean === 'brick_slab') return 'bricks';
  if (clean.includes('banner')) return 'red_banner';
  if (clean.includes('carpet')) return 'red_carpet';
  if (clean.includes('blackstone_brick')) return 'polished_blackstone_bricks';
  if (clean.includes('blackstone')) return 'gilded_blackstone';
  if (clean.includes('deepslate_brick') || clean.includes('deepslate_tile')) return 'deepslate_bricks';
  if (clean.includes('deepslate')) return 'polished_deepslate';
  if (clean.includes('sandstone_stairs') || clean.includes('cut_sandstone')) return 'cut_sandstone';
  if (clean.includes('sandstone')) return 'smooth_sandstone';
  if (clean.includes('dark_oak')) return 'dark_oak_planks';
  if (clean.includes('spruce_fence')) return 'spruce_fence';
  if (clean.includes('spruce')) return 'spruce_planks';
  if (clean.includes('crimson')) return 'crimson_planks';
  if (clean.includes('acacia')) return 'acacia_planks';
  if (clean.includes('prismarine')) return 'dark_prismarine';
  if (clean.includes('nether_brick')) return 'nether_brick_fence';
  if (clean.includes('fence')) return 'oak_fence';
  if (clean.includes('stairs') || clean.includes('slab')) return 'stone_bricks';
  if (clean.includes('leaves')) return 'oak_leaves';
  if (clean.includes('log') || clean.includes('wood')) return 'oak_log';
  if (clean.includes('planks')) return 'oak_planks';
  if (clean.includes('brick')) return 'stone_bricks';
  if (clean.includes('cobble')) return 'cobblestone';
  if (clean.includes('gold')) return 'gold_block';
  if (clean.includes('iron')) return 'iron_bars';
  if (clean.includes('ice')) return 'blue_ice';
  if (clean.includes('glazed_terracotta')) return 'lime_glazed_terracotta';
  if (clean.includes('terracotta')) return 'terracotta';
  if (clean.includes('water')) return 'water';
  if (clean.includes('lava')) return 'lava';
  if (clean.includes('grass')) return 'grass_block';
  if (clean.includes('dirt')) return 'dirt';
  if (clean === 'stone' || clean.includes('andesite') || clean.includes('granite')) return 'stone';

  return 'stone_bricks';
}

export function isNonOccludingBlock(blockIndex: number): boolean {
  return TRANSPARENT_OR_NON_OCCLUDING.has(blockIndex);
}

export class VoxelWorld {
  public readonly blocks: Uint8Array;
  public readonly placedByStep: Int16Array;

  constructor() {
    this.blocks = new Uint8Array(TOTAL_CELLS);
    this.placedByStep = new Int16Array(TOTAL_CELLS);
    this.placedByStep.fill(-1);
  }

  public clear(): void {
    this.blocks.fill(0);
    this.placedByStep.fill(-1);
  }

  private indexOf(x: number, y: number, z: number): number {
    if (
      x < GRID_MIN_X ||
      x > GRID_MAX_X ||
      y < GRID_MIN_Y ||
      y > GRID_MAX_Y ||
      z < GRID_MIN_Z ||
      z > GRID_MAX_Z
    ) {
      return -1;
    }
    const ix = x - GRID_MIN_X;
    const iy = y - GRID_MIN_Y;
    const iz = z - GRID_MIN_Z;
    return (iy * SIZE_Z + iz) * SIZE_X + ix;
  }

  public getBlockIndex(x: number, y: number, z: number): number {
    const idx = this.indexOf(x, y, z);
    return idx === -1 ? 0 : this.blocks[idx];
  }

  public getBlockName(x: number, y: number, z: number): CanonicalBlock {
    const idx = this.getBlockIndex(x, y, z);
    return BLOCK_IDS[idx] ?? 'air';
  }

  public getStepIndex(x: number, y: number, z: number): number {
    const idx = this.indexOf(x, y, z);
    return idx === -1 ? -1 : this.placedByStep[idx];
  }

  public setBlock(x: number, y: number, z: number, block: CanonicalBlock, stepIndex: number): boolean {
    const idx = this.indexOf(x, y, z);
    if (idx === -1) return false;
    const blockIdx = BLOCK_INDEX_MAP.get(block) ?? 0;
    this.blocks[idx] = blockIdx;
    this.placedByStep[idx] = blockIdx === 0 ? -1 : stepIndex;
    return true;
  }

  public countSolidBlocks(): number {
    let count = 0;
    for (let i = 0; i < this.blocks.length; i++) {
      if (this.blocks[i] !== 0) count++;
    }
    return count;
  }

  /**
   * Checks whether a block is visible (adjacent to at least one non-occluding block or grid edge).
   */
  public isExposed(x: number, y: number, z: number, maxLayerY?: number): boolean {
    const self = this.getBlockIndex(x, y, z);
    if (self === 0) return false;
    if (maxLayerY !== undefined && y > maxLayerY) return false;

    // Non-occluding blocks are always rendered when present
    if (TRANSPARENT_OR_NON_OCCLUDING.has(self)) return true;

    // If clipped at maxLayerY, top face is exposed
    if (maxLayerY !== undefined && y === maxLayerY) return true;

    const neighbors = [
      this.getBlockIndex(x + 1, y, z),
      this.getBlockIndex(x - 1, y, z),
      this.getBlockIndex(x, y + 1, z),
      this.getBlockIndex(x, y - 1, z),
      this.getBlockIndex(x, y, z + 1),
      this.getBlockIndex(x, y, z - 1),
    ];

    for (let i = 0; i < 6; i++) {
      if (TRANSPARENT_OR_NON_OCCLUDING.has(neighbors[i])) {
        return true;
      }
    }
    return false;
  }
}

function parseCoordToken(token: string, originCoord: number): number | null {
  const trimmed = token.trim();
  if (trimmed.startsWith('~')) {
    const offsetStr = trimmed.slice(1);
    if (offsetStr === '') return originCoord;
    const offset = Number(offsetStr);
    return Number.isFinite(offset) ? Math.round(originCoord + offset) : null;
  }
  const abs = Number(trimmed);
  return Number.isFinite(abs) ? Math.round(abs) : null;
}

/**
 * Parses and executes a canonical or user-entered Minecraft command (/fill, /setblock, /clone)
 * in local castle coordinates (where relative origin defaults to 0,0,0).
 */
export function executeMinecraftCommand(
  rawCommand: string,
  world: VoxelWorld,
  stepIndex: number,
  localOrigin: OriginCoords = { x: 0, y: 0, z: 0 },
): CommandExecutionResult {
  const trimmed = rawCommand.trim();
  if (!trimmed || trimmed.startsWith('#')) {
    return { ok: true, blocksChanged: 0, volume: 0 };
  }

  const withoutSlash = trimmed.startsWith('/') ? trimmed.slice(1).trim() : trimmed;
  // Tokenize respecting bracketed block states like [facing=north]
  const tokens = withoutSlash.match(/\S+/g);
  if (!tokens || tokens.length === 0) {
    return { ok: false, error: 'Empty command.', blocksChanged: 0, volume: 0 };
  }

  const verb = tokens[0].toLowerCase();

  if (verb === 'setblock') {
    if (tokens.length < 5) {
      return {
        ok: false,
        error: 'Syntax: /setblock <x> <y> <z> <block> [replace|keep|destroy]',
        blocksChanged: 0,
        volume: 0,
      };
    }
    const x = parseCoordToken(tokens[1], localOrigin.x);
    const y = parseCoordToken(tokens[2], localOrigin.y);
    const z = parseCoordToken(tokens[3], localOrigin.z);
    if (x === null || y === null || z === null) {
      return { ok: false, error: 'Invalid coordinates in /setblock.', blocksChanged: 0, volume: 0 };
    }
    const block = normalizeBlockName(tokens[4]);
    const mode = (tokens[5]?.toLowerCase() ?? 'replace') as 'replace' | 'keep' | 'destroy';

    if (mode === 'keep' && world.getBlockIndex(x, y, z) !== 0) {
      return {
        ok: true,
        bounds: { minX: x, maxX: x, minY: y, maxY: y, minZ: z, maxZ: z },
        blocksChanged: 0,
        volume: 1,
      };
    }

    world.setBlock(x, y, z, block, stepIndex);
    return {
      ok: true,
      bounds: { minX: x, maxX: x, minY: y, maxY: y, minZ: z, maxZ: z },
      blocksChanged: 1,
      volume: 1,
    };
  }

  if (verb === 'fill') {
    if (tokens.length < 8) {
      return {
        ok: false,
        error: 'Syntax: /fill <x1> <y1> <z1> <x2> <y2> <z2> <block> [replace|hollow|outline|keep]',
        blocksChanged: 0,
        volume: 0,
      };
    }

    const x1 = parseCoordToken(tokens[1], localOrigin.x);
    const y1 = parseCoordToken(tokens[2], localOrigin.y);
    const z1 = parseCoordToken(tokens[3], localOrigin.z);
    const x2 = parseCoordToken(tokens[4], localOrigin.x);
    const y2 = parseCoordToken(tokens[5], localOrigin.y);
    const z2 = parseCoordToken(tokens[6], localOrigin.z);

    if ([x1, y1, z1, x2, y2, z2].some((v) => v === null)) {
      return { ok: false, error: 'Invalid coordinates in /fill.', blocksChanged: 0, volume: 0 };
    }

    const minX = Math.min(x1!, x2!);
    const maxX = Math.max(x1!, x2!);
    const minY = Math.min(y1!, y2!);
    const maxY = Math.max(y1!, y2!);
    const minZ = Math.min(z1!, z2!);
    const maxZ = Math.max(z1!, z2!);

    const volume = (maxX - minX + 1) * (maxY - minY + 1) * (maxZ - minZ + 1);
    if (volume > 32768) {
      return {
        ok: false,
        error: `Volume ${volume.toLocaleString()} exceeds Minecraft's 32,768 block /fill limit.`,
        blocksChanged: 0,
        volume,
      };
    }

    const block = normalizeBlockName(tokens[7]);
    const mode = (tokens[8]?.toLowerCase() ?? 'replace') as FillMode;
    const filterBlock = tokens[9] ? normalizeBlockName(tokens[9]) : null;
    const filterIdx = filterBlock ? (BLOCK_INDEX_MAP.get(filterBlock) ?? -1) : -1;

    let changed = 0;

    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          const isShell =
            x === minX || x === maxX || y === minY || y === maxY || z === minZ || z === maxZ;

          if (mode === 'hollow') {
            if (isShell) {
              world.setBlock(x, y, z, block, stepIndex);
            } else {
              world.setBlock(x, y, z, 'air', stepIndex);
            }
            changed++;
          } else if (mode === 'outline') {
            if (isShell) {
              world.setBlock(x, y, z, block, stepIndex);
              changed++;
            }
          } else if (mode === 'keep') {
            if (world.getBlockIndex(x, y, z) === 0) {
              world.setBlock(x, y, z, block, stepIndex);
              changed++;
            }
          } else if (mode === 'replace' && filterIdx !== -1) {
            if (world.getBlockIndex(x, y, z) === filterIdx) {
              world.setBlock(x, y, z, block, stepIndex);
              changed++;
            }
          } else {
            world.setBlock(x, y, z, block, stepIndex);
            changed++;
          }
        }
      }
    }

    return {
      ok: true,
      bounds: { minX, maxX, minY, maxY, minZ, maxZ },
      blocksChanged: changed,
      volume,
    };
  }

  if (verb === 'clone') {
    if (tokens.length < 10) {
      return {
        ok: false,
        error: 'Syntax: /clone <x1> <y1> <z1> <x2> <y2> <z2> <dx> <dy> <dz>',
        blocksChanged: 0,
        volume: 0,
      };
    }

    const x1 = parseCoordToken(tokens[1], localOrigin.x);
    const y1 = parseCoordToken(tokens[2], localOrigin.y);
    const z1 = parseCoordToken(tokens[3], localOrigin.z);
    const x2 = parseCoordToken(tokens[4], localOrigin.x);
    const y2 = parseCoordToken(tokens[5], localOrigin.y);
    const z2 = parseCoordToken(tokens[6], localOrigin.z);
    const dx = parseCoordToken(tokens[7], localOrigin.x);
    const dy = parseCoordToken(tokens[8], localOrigin.y);
    const dz = parseCoordToken(tokens[9], localOrigin.z);

    if ([x1, y1, z1, x2, y2, z2, dx, dy, dz].some((v) => v === null)) {
      return { ok: false, error: 'Invalid coordinates in /clone.', blocksChanged: 0, volume: 0 };
    }

    const minX = Math.min(x1!, x2!);
    const maxX = Math.max(x1!, x2!);
    const minY = Math.min(y1!, y2!);
    const maxY = Math.max(y1!, y2!);
    const minZ = Math.min(z1!, z2!);
    const maxZ = Math.max(z1!, z2!);

    const sizeX = maxX - minX + 1;
    const sizeY = maxY - minY + 1;
    const sizeZ = maxZ - minZ + 1;
    const volume = sizeX * sizeY * sizeZ;
    if (volume > 32768) {
      return {
        ok: false,
        error: `Clone volume ${volume.toLocaleString()} exceeds 32,768 limit.`,
        blocksChanged: 0,
        volume,
      };
    }

    const snapshot: CanonicalBlock[] = [];
    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          snapshot.push(world.getBlockName(x, y, z));
        }
      }
    }

    let i = 0;
    for (let y = 0; y < sizeY; y++) {
      for (let z = 0; z < sizeZ; z++) {
        for (let x = 0; x < sizeX; x++) {
          world.setBlock(dx! + x, dy! + y, dz! + z, snapshot[i++], stepIndex);
        }
      }
    }

    return {
      ok: true,
      bounds: {
        minX: dx!,
        maxX: dx! + sizeX - 1,
        minY: dy!,
        maxY: dy! + sizeY - 1,
        minZ: dz!,
        maxZ: dz! + sizeZ - 1,
      },
      blocksChanged: volume,
      volume,
    };
  }

  return {
    ok: false,
    error: `Unsupported command "/${verb}". Supported: /fill, /setblock, /clone.`,
    blocksChanged: 0,
    volume: 0,
  };
}

/**
 * Formats a canonical relative-coordinate command (around local 0,0,0) into
 * user-ready Java or Bedrock Edition command syntax with chosen coordinate mode,
 * origin offset, and placement anchor (centered vs ahead +Z).
 */
export function formatCommandForExport(
  canonicalCommand: string,
  options: {
    edition: MinecraftEdition;
    coordMode: CoordinateMode;
    origin: OriginCoords;
    anchor: PlacementAnchor;
    aheadOffsetZ: number;
    includeSlash?: boolean;
  },
): string {
  const { edition, coordMode, origin, anchor, aheadOffsetZ, includeSlash = true } = options;
  const trimmed = canonicalCommand.trim();
  if (!trimmed || trimmed.startsWith('#')) return trimmed;

  const withoutSlash = trimmed.startsWith('/') ? trimmed.slice(1).trim() : trimmed;
  const tokens = withoutSlash.match(/\S+/g);
  if (!tokens || tokens.length === 0) return trimmed;

  const verb = tokens[0].toLowerCase();
  const zShift = anchor === 'ahead' ? aheadOffsetZ : 0;

  const fmtCoord = (token: string, axis: 'x' | 'y' | 'z'): string => {
    const rawOffset = parseCoordToken(token, 0);
    if (rawOffset === null) return token;
    const adjusted = axis === 'z' ? rawOffset + zShift : rawOffset;
    if (coordMode === 'relative') {
      return adjusted === 0 ? '~' : `~${adjusted}`;
    }
    const base = axis === 'x' ? origin.x : axis === 'y' ? origin.y : origin.z;
    return String(base + adjusted);
  };

  const fmtBlock = (blockToken: string): string => {
    let block = blockToken;
    if (edition === 'bedrock') {
      // Remove minecraft: prefix and Java-style [state=val] brackets for clean Bedrock compatibility
      block = block.replace(/^minecraft:/, '');
      // Convert common Java states to Bedrock equivalents or strip directional metadata
      if (block.includes('wall_torch')) {
        block = 'torch';
      } else {
        block = block.replace(/\[.*\]$/, '');
      }
      if (block === 'grass_block') block = 'grass_block';
    } else {
      if (!block.startsWith('minecraft:')) {
        block = `minecraft:${block}`;
      }
    }
    return block;
  };

  const out = [...tokens];
  if (verb === 'setblock' && out.length >= 5) {
    out[1] = fmtCoord(out[1], 'x');
    out[2] = fmtCoord(out[2], 'y');
    out[3] = fmtCoord(out[3], 'z');
    out[4] = fmtBlock(out[4]);
  } else if (verb === 'fill' && out.length >= 8) {
    out[1] = fmtCoord(out[1], 'x');
    out[2] = fmtCoord(out[2], 'y');
    out[3] = fmtCoord(out[3], 'z');
    out[4] = fmtCoord(out[4], 'x');
    out[5] = fmtCoord(out[5], 'y');
    out[6] = fmtCoord(out[6], 'z');
    out[7] = fmtBlock(out[7]);
    if (out[9]) {
      out[9] = fmtBlock(out[9]);
    }
  } else if (verb === 'clone' && out.length >= 10) {
    out[1] = fmtCoord(out[1], 'x');
    out[2] = fmtCoord(out[2], 'y');
    out[3] = fmtCoord(out[3], 'z');
    out[4] = fmtCoord(out[4], 'x');
    out[5] = fmtCoord(out[5], 'y');
    out[6] = fmtCoord(out[6], 'z');
    out[7] = fmtCoord(out[7], 'x');
    out[8] = fmtCoord(out[8], 'y');
    out[9] = fmtCoord(out[9], 'z');
  }

  return `${includeSlash ? '/' : ''}${out.join(' ')}`;
}

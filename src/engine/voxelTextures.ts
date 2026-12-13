import * as THREE from 'three';
import { CanonicalBlock } from './minecraftCommands';

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makePixelCanvas(draw: (ctx: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;
  draw(ctx);
  return canvas;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function fillNoisy(
  ctx: CanvasRenderingContext2D,
  baseHex: string,
  variance: number,
  seed: number,
) {
  const [r, g, b] = hexToRgb(baseHex);
  const rand = seededRand(seed);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const delta = Math.round((rand() - 0.5) * 2 * variance);
      const rr = Math.max(0, Math.min(255, r + delta));
      const gg = Math.max(0, Math.min(255, g + delta));
      const bb = Math.max(0, Math.min(255, b + delta));
      ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

function drawBrickMortar(
  ctx: CanvasRenderingContext2D,
  mortarHex: string,
  highlightHex: string,
) {
  ctx.fillStyle = mortarHex;
  // Horizontal mortar lines
  ctx.fillRect(0, 0, 16, 1);
  ctx.fillRect(0, 8, 16, 1);
  // Vertical staggered mortar lines
  ctx.fillRect(7, 0, 1, 8);
  ctx.fillRect(15, 8, 1, 8);
  ctx.fillRect(0, 8, 1, 8);

  ctx.fillStyle = highlightHex;
  ctx.fillRect(1, 1, 6, 1);
  ctx.fillRect(8, 1, 8, 1);
  ctx.fillRect(1, 9, 14, 1);
}

function drawPlanks(ctx: CanvasRenderingContext2D, baseHex: string, seamHex: string, seed: number) {
  fillNoisy(ctx, baseHex, 12, seed);
  ctx.fillStyle = seamHex;
  for (const row of [0, 4, 8, 12]) {
    ctx.fillRect(0, row, 16, 1);
  }
  ctx.fillRect(5, 1, 1, 3);
  ctx.fillRect(11, 5, 1, 3);
  ctx.fillRect(3, 9, 1, 3);
  ctx.fillRect(13, 13, 1, 3);
}

export interface VoxelMaterialSpec {
  material: THREE.MeshStandardMaterial;
  shape: 'cube' | 'liquid' | 'fence' | 'lantern' | 'carpet' | 'banner' | 'torch' | 'pane';
}

export function createVoxelMaterialLibrary(
  maxAnisotropy: number,
): Record<CanonicalBlock, VoxelMaterialSpec> {
  const makeTex = (draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture => {
    const canvas = makePixelCanvas(draw);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestMipmapLinearFilter;
    tex.anisotropy = maxAnisotropy;
    tex.needsUpdate = true;
    return tex;
  };

  const std = (
    tex: THREE.CanvasTexture,
    opts: Partial<THREE.MeshStandardMaterialParameters> = {},
  ) =>
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: opts.roughness ?? 0.84,
      metalness: opts.metalness ?? 0.04,
      ...opts,
    });

  const stoneBrickTex = makeTex((ctx) => {
    fillNoisy(ctx, '#7e8287', 12, 101);
    drawBrickMortar(ctx, '#52555a', '#969aa0');
  });

  const crackedStoneBrickTex = makeTex((ctx) => {
    fillNoisy(ctx, '#75797e', 14, 102);
    drawBrickMortar(ctx, '#4b4e53', '#8c9096');
    ctx.fillStyle = '#3f4246';
    ctx.fillRect(3, 3, 2, 1);
    ctx.fillRect(4, 4, 2, 1);
    ctx.fillRect(5, 5, 1, 2);
    ctx.fillRect(10, 11, 3, 1);
    ctx.fillRect(12, 12, 1, 2);
  });

  const mossyStoneBrickTex = makeTex((ctx) => {
    fillNoisy(ctx, '#797d82', 12, 103);
    drawBrickMortar(ctx, '#505458', '#90949a');
    ctx.fillStyle = '#4e7741';
    ctx.fillRect(2, 6, 4, 2);
    ctx.fillRect(9, 12, 5, 3);
    ctx.fillRect(1, 1, 2, 2);
  });

  const cobbleTex = makeTex((ctx) => {
    fillNoisy(ctx, '#6e7277', 22, 104);
    ctx.fillStyle = '#4b4e52';
    ctx.fillRect(0, 5, 16, 1);
    ctx.fillRect(0, 11, 16, 1);
    ctx.fillRect(6, 0, 1, 6);
    ctx.fillRect(11, 6, 1, 6);
    ctx.fillRect(4, 11, 1, 5);
  });

  const stoneTex = makeTex((ctx) => fillNoisy(ctx, '#888c91', 10, 105));

  const grassTex = makeTex((ctx) => {
    fillNoisy(ctx, '#5f9442', 14, 106);
    ctx.fillStyle = '#73ab50';
    ctx.fillRect(2, 3, 2, 2);
    ctx.fillRect(10, 8, 2, 2);
    ctx.fillRect(6, 12, 2, 1);
  });

  const dirtTex = makeTex((ctx) => fillNoisy(ctx, '#7c583c', 14, 107));

  const waterTex = makeTex((ctx) => {
    fillNoisy(ctx, '#2b6cb8', 10, 108);
    ctx.fillStyle = '#4c8fd9';
    ctx.fillRect(2, 4, 5, 1);
    ctx.fillRect(9, 11, 5, 1);
  });

  const lavaTex = makeTex((ctx) => {
    fillNoisy(ctx, '#d9531e', 24, 109);
    ctx.fillStyle = '#ffaa2b';
    ctx.fillRect(2, 3, 4, 2);
    ctx.fillRect(9, 9, 5, 2);
  });

  const oakPlankTex = makeTex((ctx) => drawPlanks(ctx, '#a67b4d', '#745230', 110));
  const sprucePlankTex = makeTex((ctx) => drawPlanks(ctx, '#735133', '#4d3520', 111));
  const darkOakPlankTex = makeTex((ctx) => drawPlanks(ctx, '#47301c', '#2c1c0f', 112));
  const crimsonPlankTex = makeTex((ctx) => drawPlanks(ctx, '#6e3148', '#471b2d', 113));
  const acaciaPlankTex = makeTex((ctx) => drawPlanks(ctx, '#ad5f36', '#7a3f20', 114));

  const oakLogTex = makeTex((ctx) => {
    fillNoisy(ctx, '#664f36', 12, 115);
    ctx.fillStyle = '#473523';
    for (let x = 2; x < 16; x += 4) {
      ctx.fillRect(x, 0, 1, 16);
    }
  });

  const leavesTex = makeTex((ctx) => {
    fillNoisy(ctx, '#447632', 18, 116);
    ctx.fillStyle = '#2e5421';
    ctx.fillRect(2, 2, 2, 2);
    ctx.fillRect(9, 6, 2, 2);
    ctx.fillRect(5, 12, 2, 2);
  });

  const ironTex = makeTex((ctx) => {
    fillNoisy(ctx, '#8e969e', 10, 117);
    ctx.fillStyle = '#cad2da';
    ctx.fillRect(3, 0, 2, 16);
    ctx.fillRect(11, 0, 2, 16);
    ctx.fillRect(0, 7, 16, 2);
  });

  const glassTex = makeTex((ctx) => {
    fillNoisy(ctx, '#a9d6e5', 6, 118);
    ctx.fillStyle = '#e0f4fc';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 0, 1, 16);
    ctx.fillRect(3, 3, 2, 5);
  });

  const lanternTex = makeTex((ctx) => {
    fillNoisy(ctx, '#383d42', 8, 119);
    ctx.fillStyle = '#ffbe47';
    ctx.fillRect(3, 4, 10, 9);
    ctx.fillStyle = '#fff0b3';
    ctx.fillRect(5, 6, 6, 5);
  });

  const soulLanternTex = makeTex((ctx) => {
    fillNoisy(ctx, '#2b3138', 8, 120);
    ctx.fillStyle = '#38d3e8';
    ctx.fillRect(3, 4, 10, 9);
    ctx.fillStyle = '#b5f6ff';
    ctx.fillRect(5, 6, 6, 5);
  });

  const torchTex = makeTex((ctx) => {
    fillNoisy(ctx, '#6e4e31', 10, 121);
    ctx.fillStyle = '#ffb838';
    ctx.fillRect(3, 0, 10, 5);
    ctx.fillStyle = '#fff1a8';
    ctx.fillRect(5, 1, 6, 3);
  });

  const goldTex = makeTex((ctx) => {
    fillNoisy(ctx, '#f2c138', 12, 122);
    ctx.fillStyle = '#ffe582';
    ctx.fillRect(1, 1, 14, 2);
    ctx.fillRect(1, 1, 2, 14);
  });

  const redCarpetTex = makeTex((ctx) => fillNoisy(ctx, '#9e2626', 10, 123));

  const redBannerTex = makeTex((ctx) => {
    fillNoisy(ctx, '#9c2222', 8, 124);
    ctx.fillStyle = '#e5b23b';
    ctx.fillRect(6, 3, 4, 10);
    ctx.fillRect(4, 6, 8, 3);
  });

  const bookshelfTex = makeTex((ctx) => {
    drawPlanks(ctx, '#a67b4d', '#745230', 125);
    ctx.fillStyle = '#25211e';
    ctx.fillRect(1, 2, 14, 5);
    ctx.fillRect(1, 9, 14, 5);
    const colors = ['#a83232', '#326ba8', '#3c8549', '#b88f2d', '#7c3f8a'];
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(2 + i * 2, 2, 2, 5);
      ctx.fillStyle = colors[(i + 2) % colors.length];
      ctx.fillRect(2 + i * 2, 9, 2, 5);
    }
  });

  const blackstoneTex = makeTex((ctx) => {
    fillNoisy(ctx, '#312c36', 8, 126);
    drawBrickMortar(ctx, '#1e1a22', '#443e4a');
  });

  const gildedBlackstoneTex = makeTex((ctx) => {
    fillNoisy(ctx, '#2f2a33', 8, 127);
    ctx.fillStyle = '#d9a429';
    ctx.fillRect(2, 2, 3, 2);
    ctx.fillRect(10, 5, 4, 2);
    ctx.fillRect(4, 10, 5, 3);
  });

  const basaltTex = makeTex((ctx) => {
    fillNoisy(ctx, '#47474d', 10, 128);
    ctx.fillStyle = '#2f2f34';
    ctx.fillRect(3, 0, 1, 16);
    ctx.fillRect(10, 0, 1, 16);
  });

  const netherWartTex = makeTex((ctx) => fillNoisy(ctx, '#73181e', 16, 129));
  const netherFenceTex = makeTex((ctx) => fillNoisy(ctx, '#361a20', 8, 130));

  const smoothSandstoneTex = makeTex((ctx) => fillNoisy(ctx, '#dec995', 8, 131));
  const cutSandstoneTex = makeTex((ctx) => {
    fillNoisy(ctx, '#d9c28b', 8, 132);
    drawBrickMortar(ctx, '#b39a62', '#ede0b5');
  });
  const chiseledSandstoneTex = makeTex((ctx) => {
    fillNoisy(ctx, '#d4bc84', 8, 133);
    ctx.fillStyle = '#a88f58';
    ctx.fillRect(2, 2, 12, 12);
    ctx.fillStyle = '#e5d19e';
    ctx.fillRect(4, 4, 8, 8);
  });
  const terracottaTex = makeTex((ctx) => fillNoisy(ctx, '#995843', 10, 134));

  const deepslateBrickTex = makeTex((ctx) => {
    fillNoisy(ctx, '#47494f', 10, 135);
    drawBrickMortar(ctx, '#2b2d33', '#5c5f66');
  });
  const cobbledDeepslateTex = makeTex((ctx) => fillNoisy(ctx, '#4d4f54', 16, 136));
  const polishedDeepslateTex = makeTex((ctx) => fillNoisy(ctx, '#43454a', 8, 137));
  const darkPrismarineTex = makeTex((ctx) => {
    fillNoisy(ctx, '#335c55', 10, 138);
    drawBrickMortar(ctx, '#203d38', '#467a70');
  });
  const blueIceTex = makeTex((ctx) => fillNoisy(ctx, '#76aef5', 10, 139));

  const obsidianTex = makeTex((ctx) => {
    fillNoisy(ctx, '#1b1429', 8, 140);
    ctx.fillStyle = '#362752';
    ctx.fillRect(2, 3, 4, 2);
    ctx.fillRect(9, 10, 3, 2);
    ctx.fillRect(11, 2, 2, 3);
  });

  const cryingObsidianTex = makeTex((ctx) => {
    fillNoisy(ctx, '#1c142b', 8, 141);
    ctx.fillStyle = '#8e3bf7';
    ctx.fillRect(2, 2, 2, 5);
    ctx.fillRect(10, 5, 3, 4);
    ctx.fillRect(5, 11, 4, 2);
    ctx.fillStyle = '#d1a3ff';
    ctx.fillRect(3, 4, 1, 2);
    ctx.fillRect(11, 6, 1, 2);
  });

  const magmaTex = makeTex((ctx) => {
    fillNoisy(ctx, '#421a16', 12, 142);
    ctx.fillStyle = '#e05b16';
    ctx.fillRect(1, 3, 5, 2);
    ctx.fillRect(8, 2, 3, 4);
    ctx.fillRect(4, 9, 6, 2);
    ctx.fillRect(11, 11, 3, 3);
    ctx.fillStyle = '#ffbf38';
    ctx.fillRect(2, 3, 2, 1);
    ctx.fillRect(9, 4, 1, 2);
    ctx.fillRect(6, 9, 2, 1);
  });

  const redstoneTex = makeTex((ctx) => {
    fillNoisy(ctx, '#a61c1c', 14, 143);
    ctx.fillStyle = '#ff4033';
    ctx.fillRect(3, 3, 4, 4);
    ctx.fillRect(9, 9, 4, 4);
    ctx.fillStyle = '#6e1010';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 15, 16, 1);
  });

  const tuffBrickTex = makeTex((ctx) => {
    fillNoisy(ctx, '#5a5c57', 10, 144);
    drawBrickMortar(ctx, '#3b3d39', '#70736d');
  });

  const anvilTex = makeTex((ctx) => {
    fillNoisy(ctx, '#41444a', 8, 145);
    ctx.fillStyle = '#61656e';
    ctx.fillRect(2, 1, 12, 3);
    ctx.fillRect(5, 4, 6, 8);
    ctx.fillRect(3, 12, 10, 3);
  });

  const tintedGlassTex = makeTex((ctx) => {
    fillNoisy(ctx, '#2b2438', 5, 146);
    ctx.fillStyle = '#4f4363';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 0, 1, 16);
    ctx.fillRect(3, 3, 2, 4);
  });

  const limeGlazedTex = makeTex((ctx) => {
    fillNoisy(ctx, '#68b827', 8, 147);
    // Deep forest-lime outer border & glazed geometric bands
    ctx.fillStyle = '#3f7d14';
    ctx.fillRect(0, 0, 16, 2);
    ctx.fillRect(0, 0, 2, 16);
    // Bright chartreuse swirl arc
    ctx.fillStyle = '#a8e84a';
    ctx.fillRect(3, 3, 9, 2);
    ctx.fillRect(3, 3, 2, 9);
    ctx.fillRect(10, 5, 3, 3);
    ctx.fillRect(5, 10, 3, 3);
    // Crisp porcelain-cream ceramic inlay
    ctx.fillStyle = '#e5f5c6';
    ctx.fillRect(5, 5, 5, 2);
    ctx.fillRect(5, 5, 2, 5);
    ctx.fillRect(8, 8, 4, 2);
    ctx.fillRect(8, 8, 2, 4);
    // Deep teal-lime eye accent
    ctx.fillStyle = '#2d5c1e';
    ctx.fillRect(11, 11, 4, 4);
    ctx.fillStyle = '#c4f26b';
    ctx.fillRect(12, 12, 2, 2);
  });

  const bricksTex = makeTex((ctx) => {
    fillNoisy(ctx, '#994c3b', 12, 148);
    drawBrickMortar(ctx, '#c7bfb5', '#b5614e');
    ctx.fillStyle = '#c7bfb5';
    ctx.fillRect(0, 4, 16, 1);
    ctx.fillRect(0, 12, 16, 1);
    ctx.fillRect(3, 4, 1, 4);
    ctx.fillRect(11, 4, 1, 4);
    ctx.fillRect(6, 12, 1, 4);
  });

  const limeCarpetTex = makeTex((ctx) => fillNoisy(ctx, '#70b919', 10, 149));

  const quartzBlockTex = makeTex((ctx) => {
    fillNoisy(ctx, '#ebe6dd', 5, 150);
    ctx.fillStyle = '#d7d0c4';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 15, 16, 1);
    ctx.fillRect(0, 0, 1, 16);
    ctx.fillRect(15, 0, 1, 16);
    ctx.fillStyle = '#f7f4ee';
    ctx.fillRect(1, 1, 14, 1);
    ctx.fillRect(1, 1, 1, 14);
  });

  const quartzPillarTex = makeTex((ctx) => {
    fillNoisy(ctx, '#eae5dc', 4, 151);
    for (const x of [1, 5, 9, 13]) {
      ctx.fillStyle = '#cfc7ba';
      ctx.fillRect(x, 0, 1, 16);
      ctx.fillStyle = '#f8f5ef';
      ctx.fillRect(x + 1, 0, 1, 16);
    }
    ctx.fillStyle = '#d7d0c4';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 15, 16, 1);
  });

  const whiteConcreteTex = makeTex((ctx) => {
    fillNoisy(ctx, '#d4d9db', 4, 152);
  });

  const copperBlockTex = makeTex((ctx) => {
    fillNoisy(ctx, '#c16c4d', 10, 153);
    ctx.fillStyle = '#9b5037';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 8, 16, 1);
    ctx.fillRect(7, 0, 1, 8);
    ctx.fillRect(15, 8, 1, 8);
    ctx.fillStyle = '#df8d6b';
    ctx.fillRect(1, 1, 6, 1);
    ctx.fillRect(8, 1, 7, 1);
    ctx.fillRect(1, 9, 14, 1);
    ctx.fillStyle = '#6ba68e';
    ctx.fillRect(2, 5, 2, 2);
    ctx.fillRect(11, 12, 2, 2);
  });

  const stoneMat = std(stoneBrickTex);

  return {
    air: { material: stoneMat, shape: 'cube' },
    stone_bricks: { material: stoneMat, shape: 'cube' },
    mossy_stone_bricks: { material: std(mossyStoneBrickTex), shape: 'cube' },
    cracked_stone_bricks: { material: std(crackedStoneBrickTex), shape: 'cube' },
    cobblestone: { material: std(cobbleTex, { roughness: 0.92 }), shape: 'cube' },
    stone: { material: std(stoneTex, { roughness: 0.88 }), shape: 'cube' },
    grass_block: { material: std(grassTex, { roughness: 0.94 }), shape: 'cube' },
    dirt: { material: std(dirtTex, { roughness: 0.96 }), shape: 'cube' },
    water: {
      material: std(waterTex, {
        roughness: 0.14,
        metalness: 0.1,
        transparent: true,
        opacity: 0.82,
      }),
      shape: 'liquid',
    },
    lava: {
      material: std(lavaTex, {
        roughness: 0.5,
        emissive: new THREE.Color('#ff5511'),
        emissiveIntensity: 1.15,
      }),
      shape: 'liquid',
    },
    oak_planks: { material: std(oakPlankTex, { roughness: 0.82 }), shape: 'cube' },
    spruce_planks: { material: std(sprucePlankTex, { roughness: 0.82 }), shape: 'cube' },
    dark_oak_planks: { material: std(darkOakPlankTex, { roughness: 0.8 }), shape: 'cube' },
    oak_log: { material: std(oakLogTex, { roughness: 0.9 }), shape: 'cube' },
    oak_leaves: { material: std(leavesTex, { roughness: 0.92 }), shape: 'cube' },
    oak_fence: { material: std(oakPlankTex, { roughness: 0.84 }), shape: 'fence' },
    spruce_fence: { material: std(sprucePlankTex, { roughness: 0.84 }), shape: 'fence' },
    iron_bars: {
      material: std(ironTex, { roughness: 0.3, metalness: 0.85 }),
      shape: 'fence',
    },
    glass_pane: {
      material: std(glassTex, {
        roughness: 0.12,
        metalness: 0.1,
        transparent: true,
        opacity: 0.72,
      }),
      shape: 'pane',
    },
    torch: {
      material: std(torchTex, {
        roughness: 0.6,
        emissive: new THREE.Color('#ff9d2e'),
        emissiveIntensity: 1.3,
      }),
      shape: 'torch',
    },
    lantern: {
      material: std(lanternTex, {
        roughness: 0.35,
        metalness: 0.55,
        emissive: new THREE.Color('#ffa73b'),
        emissiveIntensity: 1.35,
      }),
      shape: 'lantern',
    },
    soul_lantern: {
      material: std(soulLanternTex, {
        roughness: 0.35,
        metalness: 0.55,
        emissive: new THREE.Color('#2ad4eb'),
        emissiveIntensity: 1.4,
      }),
      shape: 'lantern',
    },
    gold_block: {
      material: std(goldTex, { roughness: 0.22, metalness: 0.88 }),
      shape: 'cube',
    },
    red_carpet: { material: std(redCarpetTex, { roughness: 0.95 }), shape: 'carpet' },
    red_banner: { material: std(redBannerTex, { roughness: 0.85 }), shape: 'banner' },
    bookshelf: { material: std(bookshelfTex, { roughness: 0.82 }), shape: 'cube' },
    polished_blackstone_bricks: {
      material: std(blackstoneTex, { roughness: 0.62, metalness: 0.08 }),
      shape: 'cube',
    },
    cracked_polished_blackstone_bricks: {
      material: std(blackstoneTex, { roughness: 0.7, metalness: 0.06 }),
      shape: 'cube',
    },
    gilded_blackstone: {
      material: std(gildedBlackstoneTex, { roughness: 0.45, metalness: 0.35 }),
      shape: 'cube',
    },
    basalt: { material: std(basaltTex, { roughness: 0.85 }), shape: 'cube' },
    crimson_planks: { material: std(crimsonPlankTex, { roughness: 0.78 }), shape: 'cube' },
    crimson_stem: { material: std(crimsonPlankTex, { roughness: 0.86 }), shape: 'cube' },
    nether_wart_block: { material: std(netherWartTex, { roughness: 0.9 }), shape: 'cube' },
    nether_brick_fence: {
      material: std(netherFenceTex, { roughness: 0.78 }),
      shape: 'fence',
    },
    smooth_sandstone: { material: std(smoothSandstoneTex, { roughness: 0.88 }), shape: 'cube' },
    cut_sandstone: { material: std(cutSandstoneTex, { roughness: 0.84 }), shape: 'cube' },
    chiseled_sandstone: { material: std(chiseledSandstoneTex, { roughness: 0.8 }), shape: 'cube' },
    terracotta: { material: std(terracottaTex, { roughness: 0.88 }), shape: 'cube' },
    acacia_planks: { material: std(acaciaPlankTex, { roughness: 0.82 }), shape: 'cube' },
    deepslate_bricks: {
      material: std(deepslateBrickTex, { roughness: 0.74, metalness: 0.06 }),
      shape: 'cube',
    },
    cobbled_deepslate: { material: std(cobbledDeepslateTex, { roughness: 0.86 }), shape: 'cube' },
    polished_deepslate: {
      material: std(polishedDeepslateTex, { roughness: 0.65, metalness: 0.08 }),
      shape: 'cube',
    },
    dark_prismarine: {
      material: std(darkPrismarineTex, { roughness: 0.68, metalness: 0.12 }),
      shape: 'cube',
    },
    blue_ice: {
      material: std(blueIceTex, {
        roughness: 0.18,
        metalness: 0.12,
        emissive: new THREE.Color('#1c4d80'),
        emissiveIntensity: 0.25,
      }),
      shape: 'cube',
    },
    stone_brick_stairs: { material: stoneMat, shape: 'cube' },
    dark_oak_stairs: { material: std(darkOakPlankTex, { roughness: 0.8 }), shape: 'cube' },
    campfire: {
      material: std(lavaTex, {
        roughness: 0.5,
        emissive: new THREE.Color('#ff7b1c'),
        emissiveIntensity: 1.2,
      }),
      shape: 'carpet',
    },
    obsidian: {
      material: std(obsidianTex, { roughness: 0.35, metalness: 0.18 }),
      shape: 'cube',
    },
    crying_obsidian: {
      material: std(cryingObsidianTex, {
        roughness: 0.35,
        metalness: 0.15,
        emissive: new THREE.Color('#7c2ae8'),
        emissiveIntensity: 0.75,
      }),
      shape: 'cube',
    },
    magma_block: {
      material: std(magmaTex, {
        roughness: 0.72,
        emissive: new THREE.Color('#ff5100'),
        emissiveIntensity: 0.85,
      }),
      shape: 'cube',
    },
    redstone_block: {
      material: std(redstoneTex, {
        roughness: 0.35,
        metalness: 0.25,
        emissive: new THREE.Color('#b81414'),
        emissiveIntensity: 0.45,
      }),
      shape: 'cube',
    },
    tuff_bricks: {
      material: std(tuffBrickTex, { roughness: 0.86 }),
      shape: 'cube',
    },
    anvil: {
      material: std(anvilTex, { roughness: 0.38, metalness: 0.82 }),
      shape: 'fence',
    },
    tinted_glass: {
      material: std(tintedGlassTex, {
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.68,
      }),
      shape: 'cube',
    },
    lime_glazed_terracotta: {
      material: std(limeGlazedTex, { roughness: 0.24, metalness: 0.08 }),
      shape: 'cube',
    },
    bricks: {
      material: std(bricksTex, { roughness: 0.88 }),
      shape: 'cube',
    },
    lime_carpet: {
      material: std(limeCarpetTex, { roughness: 0.95 }),
      shape: 'carpet',
    },
    quartz_block: {
      material: std(quartzBlockTex, { roughness: 0.34, metalness: 0.06 }),
      shape: 'cube',
    },
    quartz_pillar: {
      material: std(quartzPillarTex, { roughness: 0.36, metalness: 0.06 }),
      shape: 'cube',
    },
    white_concrete: {
      material: std(whiteConcreteTex, { roughness: 0.78 }),
      shape: 'cube',
    },
    copper_block: {
      material: std(copperBlockTex, { roughness: 0.32, metalness: 0.72 }),
      shape: 'cube',
    },
  };
}

import {
  CanonicalBlock,
  CoordinateMode,
  MinecraftEdition,
  OriginCoords,
  PlacementAnchor,
  formatCommandForExport,
} from './minecraftCommands';

export type CastleThemeId =
  | 'medieval'
  | 'blackstone'
  | 'desert'
  | 'deepslate'
  | 'volcano'
  | 'mansion';
export type CastleSizeId = 'outpost' | 'keep' | 'citadel';

export interface CastleTheme {
  id: CastleThemeId;
  name: string;
  subtitle: string;
  primaryWall: string;
  accentWall: string;
  plinth: string;
  courtyardFloor: string;
  groundApron: string;
  moatLiquid: string;
  timber: string;
  darkTimber: string;
  fence: string;
  treeLog: string;
  treeLeaves: string;
  roof: string;
  window: string;
  lantern: string;
  carpet: string;
  banner: string;
  wallBanner: string;
  finial: string;
  swatchHex: string;
}

export const CASTLE_THEMES: Record<CastleThemeId, CastleTheme> = {
  medieval: {
    id: 'medieval',
    name: 'Royal Stone Keep',
    subtitle: 'Stone bricks, dark oak timber & water moat',
    primaryWall: 'minecraft:stone_bricks',
    accentWall: 'minecraft:cracked_stone_bricks',
    plinth: 'minecraft:cobblestone',
    courtyardFloor: 'minecraft:stone',
    groundApron: 'minecraft:grass_block',
    moatLiquid: 'minecraft:water',
    timber: 'minecraft:spruce_planks',
    darkTimber: 'minecraft:dark_oak_planks',
    fence: 'minecraft:oak_fence',
    treeLog: 'minecraft:oak_log',
    treeLeaves: 'minecraft:oak_leaves[persistent=true]',
    roof: 'minecraft:dark_oak_planks',
    window: 'minecraft:glass_pane',
    lantern: 'minecraft:lantern',
    carpet: 'minecraft:red_carpet',
    banner: 'minecraft:red_banner',
    wallBanner: 'minecraft:red_wall_banner[facing=south]',
    finial: 'minecraft:gold_block',
    swatchHex: '#7D848D',
  },
  blackstone: {
    id: 'blackstone',
    name: 'Nether Blackstone Bastion',
    subtitle: 'Polished blackstone, gilded trim & lava moat',
    primaryWall: 'minecraft:polished_blackstone_bricks',
    accentWall: 'minecraft:gilded_blackstone',
    plinth: 'minecraft:basalt',
    courtyardFloor: 'minecraft:polished_blackstone_bricks',
    groundApron: 'minecraft:basalt',
    moatLiquid: 'minecraft:lava',
    timber: 'minecraft:crimson_planks',
    darkTimber: 'minecraft:crimson_planks',
    fence: 'minecraft:nether_brick_fence',
    treeLog: 'minecraft:crimson_stem',
    treeLeaves: 'minecraft:nether_wart_block',
    roof: 'minecraft:crimson_planks',
    window: 'minecraft:glass_pane',
    lantern: 'minecraft:soul_lantern',
    carpet: 'minecraft:red_carpet',
    banner: 'minecraft:gold_block',
    wallBanner: 'minecraft:gold_block',
    finial: 'minecraft:gold_block',
    swatchHex: '#3A353F',
  },
  desert: {
    id: 'desert',
    name: 'Sandstone Sun Citadel',
    subtitle: 'Cut sandstone, terracotta spires & oasis moat',
    primaryWall: 'minecraft:smooth_sandstone',
    accentWall: 'minecraft:chiseled_sandstone',
    plinth: 'minecraft:cut_sandstone',
    courtyardFloor: 'minecraft:cut_sandstone',
    groundApron: 'minecraft:smooth_sandstone',
    moatLiquid: 'minecraft:water',
    timber: 'minecraft:acacia_planks',
    darkTimber: 'minecraft:terracotta',
    fence: 'minecraft:oak_fence',
    treeLog: 'minecraft:oak_log',
    treeLeaves: 'minecraft:oak_leaves[persistent=true]',
    roof: 'minecraft:terracotta',
    window: 'minecraft:glass_pane',
    lantern: 'minecraft:lantern',
    carpet: 'minecraft:red_carpet',
    banner: 'minecraft:red_banner',
    wallBanner: 'minecraft:red_wall_banner[facing=south]',
    finial: 'minecraft:gold_block',
    swatchHex: '#D8BD8A',
  },
  deepslate: {
    id: 'deepslate',
    name: 'Deepslate Frost Keep',
    subtitle: 'Deepslate masonry, prismarine spires & soul lanterns',
    primaryWall: 'minecraft:deepslate_bricks',
    accentWall: 'minecraft:polished_deepslate',
    plinth: 'minecraft:cobbled_deepslate',
    courtyardFloor: 'minecraft:polished_deepslate',
    groundApron: 'minecraft:grass_block',
    moatLiquid: 'minecraft:water',
    timber: 'minecraft:spruce_planks',
    darkTimber: 'minecraft:dark_prismarine',
    fence: 'minecraft:spruce_fence',
    treeLog: 'minecraft:oak_log',
    treeLeaves: 'minecraft:oak_leaves[persistent=true]',
    roof: 'minecraft:dark_prismarine',
    window: 'minecraft:blue_ice',
    lantern: 'minecraft:soul_lantern',
    carpet: 'minecraft:red_carpet',
    banner: 'minecraft:blue_ice',
    wallBanner: 'minecraft:blue_ice',
    finial: 'minecraft:gold_block',
    swatchHex: '#3B5C5A',
  },
  volcano: {
    id: 'volcano',
    name: 'Volcano Lair',
    subtitle: 'Obsidian caldera, lava falls & secret war room',
    primaryWall: 'minecraft:cobbled_deepslate',
    accentWall: 'minecraft:obsidian',
    plinth: 'minecraft:basalt',
    courtyardFloor: 'minecraft:polished_blackstone_bricks',
    groundApron: 'minecraft:basalt',
    moatLiquid: 'minecraft:lava',
    timber: 'minecraft:polished_blackstone_bricks',
    darkTimber: 'minecraft:obsidian',
    fence: 'minecraft:nether_brick_fence',
    treeLog: 'minecraft:crimson_stem',
    treeLeaves: 'minecraft:nether_wart_block',
    roof: 'minecraft:obsidian',
    window: 'minecraft:tinted_glass',
    lantern: 'minecraft:soul_lantern',
    carpet: 'minecraft:red_carpet',
    banner: 'minecraft:red_banner',
    wallBanner: 'minecraft:red_wall_banner[facing=south]',
    finial: 'minecraft:magma_block',
    swatchHex: '#D9481E',
  },
  mansion: {
    id: 'mansion',
    name: 'Lime Accent Mansion',
    subtitle: 'Quartz & deepslate contrast, lime glazed accents & copper gables',
    primaryWall: 'minecraft:white_concrete',
    accentWall: 'minecraft:lime_glazed_terracotta',
    plinth: 'minecraft:deepslate_bricks',
    courtyardFloor: 'minecraft:quartz_block',
    groundApron: 'minecraft:grass_block',
    moatLiquid: 'minecraft:water',
    timber: 'minecraft:oak_planks',
    darkTimber: 'minecraft:dark_oak_planks',
    fence: 'minecraft:iron_bars',
    treeLog: 'minecraft:oak_log',
    treeLeaves: 'minecraft:oak_leaves[persistent=true]',
    roof: 'minecraft:dark_prismarine',
    window: 'minecraft:tinted_glass',
    lantern: 'minecraft:lantern',
    carpet: 'minecraft:lime_carpet',
    banner: 'minecraft:red_banner',
    wallBanner: 'minecraft:red_wall_banner[facing=south]',
    finial: 'minecraft:gold_block',
    swatchHex: '#70B919',
  },
};

export interface CastleSizeSpec {
  id: CastleSizeId;
  label: string;
  halfWidth: number; // Castle outer wall radius R
  wallHeight: number;
  towerHalf: number; // Half-size of corner towers
  towerExtraH: number;
  keepHalfW: number;
  keepHalfD: number;
  keepCenterZ: number;
  keepExtraH: number;
}

export const CASTLE_SIZES: Record<CastleSizeId, CastleSizeSpec> = {
  outpost: {
    id: 'outpost',
    label: 'Outpost (23×23)',
    halfWidth: 11,
    wallHeight: 6,
    towerHalf: 2,
    towerExtraH: 4,
    keepHalfW: 4,
    keepHalfD: 4,
    keepCenterZ: -2,
    keepExtraH: 8,
  },
  keep: {
    id: 'keep',
    label: 'Royal Keep (31×31)',
    halfWidth: 15,
    wallHeight: 8,
    towerHalf: 2,
    towerExtraH: 5,
    keepHalfW: 5,
    keepHalfD: 5,
    keepCenterZ: -2,
    keepExtraH: 10,
  },
  citadel: {
    id: 'citadel',
    label: 'Grand Citadel (39×39)',
    halfWidth: 19,
    wallHeight: 9,
    towerHalf: 3,
    towerExtraH: 6,
    keepHalfW: 6,
    keepHalfD: 6,
    keepCenterZ: -3,
    keepExtraH: 12,
  },
};

export interface CastleCommandStep {
  index: number;
  phaseId: string;
  phaseTitle: string;
  title: string;
  description: string;
  canonicalCommand: string;
  volume: number;
  blockPreview: CanonicalBlock;
}

export interface CastleBlueprint {
  theme: CastleTheme;
  size: CastleSizeSpec;
  steps: CastleCommandStep[];
  aheadOffsetZ: number;
  totalVolumeOps: number;
}

function c(n: number): string {
  return n === 0 ? '~' : `~${n}`;
}

function calcVolume(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number): number {
  return (Math.abs(x2 - x1) + 1) * (Math.abs(y2 - y1) + 1) * (Math.abs(z2 - z1) + 1);
}

export function generateCastleBlueprint(
  themeId: CastleThemeId,
  sizeId: CastleSizeId,
): CastleBlueprint {
  if (themeId === 'volcano') {
    return generateVolcanoLairBlueprint(sizeId);
  }
  if (themeId === 'mansion') {
    return generateMansionBlueprint(sizeId);
  }

  const theme = CASTLE_THEMES[themeId];
  const size = CASTLE_SIZES[sizeId];

  const R = size.halfWidth;
  const WH = size.wallHeight;
  const TR = size.towerHalf;
  const TH = WH + size.towerExtraH;
  const KH = WH + size.keepExtraH;
  const KW = size.keepHalfW;
  const KD = size.keepHalfD;
  const KZ = size.keepCenterZ;

  const moatOuter = R + 4;
  const moatInner = R + 1;
  const lawnR = R + 6;

  const steps: CastleCommandStep[] = [];
  let idx = 0;

  const pushFill = (
    phaseId: string,
    phaseTitle: string,
    title: string,
    description: string,
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    block: string,
    mode?: string,
  ) => {
    const vol = calcVolume(x1, y1, z1, x2, y2, z2);
    // Automatically chunk oversized fills along Y so every command obeys Minecraft's 32,768 limit
    if (vol > 32000 && Math.abs(y2 - y1) >= 1) {
      const minY = Math.min(y1, y2);
      const maxY = Math.max(y1, y2);
      const sliceArea = (Math.abs(x2 - x1) + 1) * (Math.abs(z2 - z1) + 1);
      const maxSliceH = Math.max(1, Math.floor(32000 / sliceArea));
      let curY = minY;
      let part = 1;
      while (curY <= maxY) {
        const endY = Math.min(maxY, curY + maxSliceH - 1);
        const modePart = mode ? ` ${mode}` : '';
        const cmd = `/fill ${c(x1)} ${c(curY)} ${c(z1)} ${c(x2)} ${c(endY)} ${c(z2)} ${block}${modePart}`;
        steps.push({
          index: idx++,
          phaseId,
          phaseTitle,
          title: `${title} (Layer ${part})`,
          description,
          canonicalCommand: cmd,
          volume: calcVolume(x1, curY, z1, x2, endY, z2),
          blockPreview: (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) || 'stone_bricks',
        });
        curY = endY + 1;
        part++;
      }
      return;
    }

    const modePart = mode ? ` ${mode}` : '';
    const cmd = `/fill ${c(x1)} ${c(y1)} ${c(z1)} ${c(x2)} ${c(y2)} ${c(z2)} ${block}${modePart}`;
    steps.push({
      index: idx++,
      phaseId,
      phaseTitle,
      title,
      description,
      canonicalCommand: cmd,
      volume: vol,
      blockPreview: (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) || 'stone_bricks',
    });
  };

  const pushSet = (
    phaseId: string,
    phaseTitle: string,
    title: string,
    description: string,
    x: number,
    y: number,
    z: number,
    block: string,
  ) => {
    const cmd = `/setblock ${c(x)} ${c(y)} ${c(z)} ${block}`;
    steps.push({
      index: idx++,
      phaseId,
      phaseTitle,
      title,
      description,
      canonicalCommand: cmd,
      volume: 1,
      blockPreview: (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) || 'stone_bricks',
    });
  };

  // ============================================================================
  // PHASE 1: Site Clearing, Foundation & Moat
  // ============================================================================
  const p1 = 'foundation';
  const p1Title = '01. Foundation & Moat';

  pushFill(
    p1,
    p1Title,
    'Clear Build Envelope',
    'Clear air space above the build footprint so terrain never collides with walls.',
    -lawnR,
    1,
    -lawnR,
    lawnR,
    KH + 10,
    lawnR,
    'minecraft:air',
  );
  pushFill(
    p1,
    p1Title,
    'Outer Terrain Apron',
    'Lay level outer turf and earth embankment surrounding the castle moat.',
    -lawnR,
    -3,
    -lawnR,
    lawnR,
    -1,
    lawnR,
    'minecraft:dirt',
  );
  pushFill(
    p1,
    p1Title,
    'Surface Ground Lawn',
    'Cap the outer terrain perimeter at Y=0.',
    -lawnR,
    0,
    -lawnR,
    lawnR,
    0,
    lawnR,
    theme.groundApron,
  );
  pushFill(
    p1,
    p1Title,
    'Carve & Fill Moat',
    'Excavate the perimeter trench around the curtain walls and fill with liquid.',
    -moatOuter,
    -2,
    -moatOuter,
    moatOuter,
    0,
    moatOuter,
    theme.moatLiquid,
  );
  pushFill(
    p1,
    p1Title,
    'Stone Moat Revetment',
    'Line the inner moat bank with solid stone plinth masonry.',
    -moatInner,
    -3,
    -moatInner,
    moatInner,
    0,
    moatInner,
    theme.plinth,
  );
  pushFill(
    p1,
    p1Title,
    'Courtyard Stone Deck',
    'Pave the inner bailey floor inside the castle perimeter.',
    -(R - 1),
    0,
    -(R - 1),
    R - 1,
    0,
    R - 1,
    theme.courtyardFloor,
  );

  // ============================================================================
  // PHASE 2: Curtain Walls & Battlements
  // ============================================================================
  const p2 = 'walls';
  const p2Title = '02. Curtain Walls & Battlements';

  // 2-block thick curtain walls
  pushFill(
    p2,
    p2Title,
    'North Curtain Wall',
    'Erect the fortified two-block-thick northern stone wall.',
    -R,
    1,
    -R,
    R,
    WH,
    -(R - 1),
    theme.primaryWall,
  );
  pushFill(
    p2,
    p2Title,
    'South Curtain Wall',
    'Erect the fortified southern facade wall.',
    -R,
    1,
    R - 1,
    R,
    WH,
    R,
    theme.primaryWall,
  );
  pushFill(
    p2,
    p2Title,
    'West Curtain Wall',
    'Erect the western defensive rampart.',
    -R,
    1,
    -(R - 2),
    -(R - 1),
    WH,
    R - 2,
    theme.primaryWall,
  );
  pushFill(
    p2,
    p2Title,
    'East Curtain Wall',
    'Erect the eastern defensive rampart.',
    R - 1,
    1,
    -(R - 2),
    R,
    WH,
    R - 2,
    theme.primaryWall,
  );

  // Inner timber parapet walkway
  pushFill(
    p2,
    p2Title,
    'Timber Parapet Catwalk',
    'Install interior wooden sentry walkways along the top of all curtain walls.',
    -(R - 2),
    WH,
    -(R - 2),
    R - 2,
    WH,
    -(R - 2),
    theme.timber,
  );
  pushFill(
    p2,
    p2Title,
    'South Parapet Catwalk',
    'Extend sentry walkway along the southern wall.',
    -(R - 2),
    WH,
    R - 2,
    R - 2,
    WH,
    R - 2,
    theme.timber,
  );
  pushFill(
    p2,
    p2Title,
    'West & East Catwalks',
    'Complete west and east perimeter timber walkways.',
    -(R - 2),
    WH,
    -(R - 3),
    -(R - 2),
    WH,
    R - 3,
    theme.timber,
  );
  pushFill(
    p2,
    p2Title,
    'East Timber Catwalk',
    'Complete east perimeter timber walkway.',
    R - 2,
    WH,
    -(R - 3),
    R - 2,
    WH,
    R - 3,
    theme.timber,
  );

  // Wall-top stone crenellations (every 2 blocks using crisp outer wall top + merlons)
  pushFill(
    p2,
    p2Title,
    'North Wall Parapet Base',
    'Raise outer battlement breastwork along the north curtain wall.',
    -R,
    WH + 1,
    -R,
    R,
    WH + 1,
    -R,
    theme.accentWall,
  );
  pushFill(
    p2,
    p2Title,
    'South Wall Parapet Base',
    'Raise outer battlement breastwork along the south curtain wall.',
    -R,
    WH + 1,
    R,
    R,
    WH + 1,
    R,
    theme.accentWall,
  );
  pushFill(
    p2,
    p2Title,
    'West Wall Parapet Base',
    'Raise outer battlement breastwork along the west curtain wall.',
    -R,
    WH + 1,
    -(R - 1),
    -R,
    WH + 1,
    R - 1,
    theme.accentWall,
  );
  pushFill(
    p2,
    p2Title,
    'East Wall Parapet Base',
    'Raise outer battlement breastwork along the east curtain wall.',
    R,
    WH + 1,
    -(R - 1),
    R,
    WH + 1,
    R - 1,
    theme.accentWall,
  );

  // Carve embrasures every 2 blocks on the 4 walls so crenellations read crisply!
  for (let x = -(R - 3); x <= R - 3; x += 2) {
    if (Math.abs(x) <= 3) continue; // Keep gatehouse center clean on south
    pushSet(
      p2,
      p2Title,
      `North Embrasure (${x})`,
      'Carve alternating arrow-loop crenellations along the north battlement.',
      x,
      WH + 1,
      -R,
      'minecraft:air',
    );
    pushSet(
      p2,
      p2Title,
      `South Embrasure (${x})`,
      'Carve alternating crenellations along the south battlement.',
      x,
      WH + 1,
      R,
      'minecraft:air',
    );
  }
  for (let z = -(R - 3); z <= R - 3; z += 2) {
    pushSet(
      p2,
      p2Title,
      `West Embrasure (${z})`,
      'Carve alternating crenellations along the west battlement.',
      -R,
      WH + 1,
      z,
      'minecraft:air',
    );
    pushSet(
      p2,
      p2Title,
      `East Embrasure (${z})`,
      'Carve alternating crenellations along the east battlement.',
      R,
      WH + 1,
      z,
      'minecraft:air',
    );
  }

  // ============================================================================
  // PHASE 3: Four Corner Bastion Towers & Spires
  // ============================================================================
  const p3 = 'towers';
  const p3Title = '03. Corner Bastion Towers';

  const corners: Array<{ label: string; cx: number; cz: number }> = [
    { label: 'North-West Tower', cx: -R, cz: -R },
    { label: 'North-East Tower', cx: R, cz: -R },
    { label: 'South-West Tower', cx: -R, cz: R },
    { label: 'South-East Tower', cx: R, cz: R },
  ];

  for (const corner of corners) {
    const x1 = corner.cx - TR;
    const x2 = corner.cx + TR;
    const z1 = corner.cz - TR;
    const z2 = corner.cz + TR;

    pushFill(
      p3,
      p3Title,
      `${corner.label} Plinth`,
      'Anchor the corner bastion foundation into the moat bed.',
      x1,
      -1,
      z1,
      x2,
      0,
      z2,
      theme.plinth,
    );
    pushFill(
      p3,
      p3Title,
      `${corner.label} Shell`,
      'Build hollow corner tower masonry rising above the curtain wall.',
      x1,
      1,
      z1,
      x2,
      TH,
      z2,
      theme.primaryWall,
      'hollow',
    );
    pushFill(
      p3,
      p3Title,
      `${corner.label} Watch Deck`,
      'Place upper timber floor inside the bastion turret.',
      x1 + 1,
      TH,
      z1 + 1,
      x2 - 1,
      TH,
      z2 - 1,
      theme.timber,
    );
    pushFill(
      p3,
      p3Title,
      `${corner.label} Corbel Collar`,
      'Add overhanging stone machicolations around the turret crown.',
      x1 - 1,
      TH,
      z1 - 1,
      x2 + 1,
      TH,
      z2 + 1,
      theme.accentWall,
      'outline',
    );
    pushFill(
      p3,
      p3Title,
      `${corner.label} Parapet`,
      'Ring the tower top with protective battlements.',
      x1 - 1,
      TH + 1,
      z1 - 1,
      x2 + 1,
      TH + 1,
      z2 + 1,
      theme.primaryWall,
      'outline',
    );
    // Corner merlons & spire roof
    pushFill(
      p3,
      p3Title,
      `${corner.label} Spire Base`,
      'Construct the lower pitched spire roof.',
      x1,
      TH + 2,
      z1,
      x2,
      TH + 2,
      z2,
      theme.roof,
    );
    pushFill(
      p3,
      p3Title,
      `${corner.label} Spire Mid`,
      'Taper the spire roof inward.',
      x1 + 1,
      TH + 3,
      z1 + 1,
      x2 - 1,
      TH + 4,
      z2 - 1,
      theme.roof,
    );
    pushFill(
      p3,
      p3Title,
      `${corner.label} Spire Finial`,
      'Crown the spire with a tall central pinnacle and beacon.',
      corner.cx,
      TH + 5,
      corner.cz,
      corner.cx,
      TH + 6,
      corner.cz,
      theme.finial,
    );
    pushSet(
      p3,
      p3Title,
      `${corner.label} Lantern`,
      'Top the bastion spire with a glowing lantern.',
      corner.cx,
      TH + 7,
      corner.cz,
      theme.lantern,
    );
  }

  // ============================================================================
  // PHASE 4: Gatehouse & Drawbridge (South +Z Front)
  // ============================================================================
  const p4 = 'gatehouse';
  const p4Title = '04. Gatehouse & Drawbridge';

  const gateHalfW = sizeId === 'citadel' ? 2 : 1; // 3-wide or 5-wide arch
  const gTowerW = 3; // 3x3 flanking towers around gate

  // Flanking gatehouse towers
  pushFill(
    p4,
    p4Title,
    'West Gatehouse Tower',
    'Build the left flanking gatehouse tower guarding the drawbridge.',
    -(gateHalfW + gTowerW),
    1,
    R - 2,
    -(gateHalfW + 1),
    WH + 5,
    R + 1,
    theme.primaryWall,
    'hollow',
  );
  pushFill(
    p4,
    p4Title,
    'East Gatehouse Tower',
    'Build the right flanking gatehouse tower guarding the drawbridge.',
    gateHalfW + 1,
    1,
    R - 2,
    gateHalfW + gTowerW,
    WH + 5,
    R + 1,
    theme.primaryWall,
    'hollow',
  );
  pushFill(
    p4,
    p4Title,
    'Gatehouse Arch Bridgehead',
    'Span the upper murder-hole gallery above the main gateway.',
    -gateHalfW,
    5,
    R - 1,
    gateHalfW,
    WH + 3,
    R + 1,
    theme.primaryWall,
  );
  pushFill(
    p4,
    p4Title,
    'Gatehouse Parapet Crest',
    'Finish the gatehouse roof battlements.',
    -(gateHalfW + gTowerW),
    WH + 6,
    R - 2,
    gateHalfW + gTowerW,
    WH + 6,
    R + 1,
    theme.roof,
    'outline',
  );
  pushFill(
    p4,
    p4Title,
    'Carve Gateway Archway',
    'Open the grand entrance passage through the south curtain wall.',
    -gateHalfW,
    1,
    R - 2,
    gateHalfW,
    4,
    R + 1,
    'minecraft:air',
  );
  pushFill(
    p4,
    p4Title,
    'Lower Iron Portcullis',
    'Suspend iron gate bars across the upper threshold of the archway.',
    -gateHalfW,
    4,
    R,
    gateHalfW,
    4,
    R,
    'minecraft:iron_bars',
  );
  pushFill(
    p4,
    p4Title,
    'Timber Drawbridge Deck',
    'Extend the wooden drawbridge across the moat to the outer bank.',
    -gateHalfW,
    0,
    R + 1,
    gateHalfW,
    0,
    moatOuter + 1,
    theme.timber,
  );
  pushFill(
    p4,
    p4Title,
    'Drawbridge West Railing',
    'Install defensive fence railings along the west side of the drawbridge.',
    -(gateHalfW + 1),
    1,
    R + 2,
    -(gateHalfW + 1),
    1,
    moatOuter + 1,
    theme.fence,
  );
  pushFill(
    p4,
    p4Title,
    'Drawbridge East Railing',
    'Install defensive fence railings along the east side of the drawbridge.',
    gateHalfW + 1,
    1,
    R + 2,
    gateHalfW + 1,
    1,
    moatOuter + 1,
    theme.fence,
  );
  pushSet(
    p4,
    p4Title,
    'Gatehouse West Lantern Post',
    'Support the western gatehouse lantern with a fence bracket.',
    -(gateHalfW + 1),
    2,
    R + 2,
    theme.fence,
  );
  pushSet(
    p4,
    p4Title,
    'Gatehouse West Lantern',
    'Set a welcoming lantern beside the western gatehouse arch.',
    -(gateHalfW + 1),
    3,
    R + 2,
    theme.lantern,
  );
  pushSet(
    p4,
    p4Title,
    'Gatehouse East Lantern Post',
    'Support the eastern gatehouse lantern with a fence bracket.',
    gateHalfW + 1,
    2,
    R + 2,
    theme.fence,
  );
  pushSet(
    p4,
    p4Title,
    'Gatehouse East Lantern',
    'Set a welcoming lantern beside the eastern gatehouse arch.',
    gateHalfW + 1,
    3,
    R + 2,
    theme.lantern,
  );

  // ============================================================================
  // PHASE 5: Central Royal Keep
  // ============================================================================
  const p5 = 'keep';
  const p5Title = '05. Central Royal Keep';

  const kx1 = -KW;
  const kx2 = KW;
  const kz1 = KZ - KD;
  const kz2 = KZ + KD;

  pushFill(
    p5,
    p5Title,
    'Keep Foundation Plinth',
    'Raise the stepped stone plinth beneath the central royal keep.',
    kx1 - 1,
    1,
    kz1 - 1,
    kx2 + 1,
    1,
    kz2 + 1,
    theme.plinth,
  );
  pushFill(
    p5,
    p5Title,
    'Great Keep Hollow Shell',
    'Construct the towering multi-story central keep enclosure.',
    kx1,
    2,
    kz1,
    kx2,
    KH,
    kz2,
    theme.primaryWall,
    'hollow',
  );
  // Corner buttresses
  for (const [bx, bz] of [
    [kx1, kz1],
    [kx2, kz1],
    [kx1, kz2],
    [kx2, kz2],
  ]) {
    pushFill(
      p5,
      p5Title,
      `Keep Buttress (${bx}, ${bz})`,
      'Reinforce keep corners with heavy architectural pillar masonry.',
      bx,
      2,
      bz,
      bx,
      KH + 1,
      bz,
      theme.accentWall,
    );
  }
  // Timber second-floor deck
  const floor2Y = Math.round(KH * 0.45);
  const floor3Y = Math.round(KH * 0.78);
  pushFill(
    p5,
    p5Title,
    'Second-Story Gallery Floor',
    'Build the upper timber floor deck inside the keep.',
    kx1 + 1,
    floor2Y,
    kz1 + 1,
    kx2 - 1,
    floor2Y,
    kz2 - 1,
    theme.timber,
  );
  pushFill(
    p5,
    p5Title,
    'Royal Chamber Ceiling',
    'Cap the upper keep chamber beneath the roof battlements.',
    kx1 + 1,
    KH,
    kz1 + 1,
    kx2 - 1,
    KH,
    kz2 - 1,
    theme.darkTimber,
  );
  // Tall lancet windows on keep sides
  pushFill(
    p5,
    p5Title,
    'Keep Front Lancet Windows',
    'Inlay tall glazed windows across the keep south facade.',
    -2,
    floor2Y + 2,
    kz2,
    -2,
    floor3Y + 1,
    kz2,
    theme.window,
  );
  pushFill(
    p5,
    p5Title,
    'Keep Front East Window',
    'Mirror tall glazed window on the eastern front bay.',
    2,
    floor2Y + 2,
    kz2,
    2,
    floor3Y + 1,
    kz2,
    theme.window,
  );
  pushFill(
    p5,
    p5Title,
    'Keep Side Windows (West)',
    'Install tall windows along the western keep wall.',
    kx1,
    floor2Y + 2,
    KZ - 1,
    kx1,
    floor3Y + 1,
    KZ + 1,
    theme.window,
  );
  pushFill(
    p5,
    p5Title,
    'Keep Side Windows (East)',
    'Install tall windows along the eastern keep wall.',
    kx2,
    floor2Y + 2,
    KZ - 1,
    kx2,
    floor3Y + 1,
    KZ + 1,
    theme.window,
  );

  // Keep Battlements & Tiered Royal Roof
  pushFill(
    p5,
    p5Title,
    'Keep Crown Battlements',
    'Ring the summit of the royal keep with high battlements.',
    kx1 - 1,
    KH + 1,
    kz1 - 1,
    kx2 + 1,
    KH + 1,
    kz2 + 1,
    theme.accentWall,
    'outline',
  );
  pushFill(
    p5,
    p5Title,
    'Keep Lower Pitched Roof',
    'Build the first tier of the steep royal keep roof.',
    kx1,
    KH + 2,
    kz1,
    kx2,
    KH + 3,
    kz2,
    theme.roof,
  );
  pushFill(
    p5,
    p5Title,
    'Keep Upper Pitched Roof',
    'Taper the keep roof toward the central lantern cupola.',
    kx1 + 2,
    KH + 4,
    kz1 + 2,
    kx2 - 2,
    KH + 5,
    kz2 - 2,
    theme.roof,
  );
  pushFill(
    p5,
    p5Title,
    'Royal Cupola Spire',
    'Erect the central watch spire above the royal keep.',
    -1,
    KH + 6,
    KZ - 1,
    1,
    KH + 7,
    KZ + 1,
    theme.primaryWall,
  );
  pushFill(
    p5,
    p5Title,
    'Royal Beacon Mast',
    'Raise the golden finial mast at the highest point of the fortress.',
    0,
    KH + 8,
    KZ,
    0,
    KH + 10,
    KZ,
    theme.finial,
  );
  pushSet(
    p5,
    p5Title,
    'Royal Banner Flag',
    'Unfurl the castle standard atop the central spire.',
    0,
    KH + 11,
    KZ,
    theme.banner,
  );

  // ============================================================================
  // PHASE 6: Courtyard, Fountain & Gardens
  // ============================================================================
  const p6 = 'courtyard';
  const p6Title = '06. Courtyard & Gardens';

  // Cobblestone road from Gatehouse to Keep
  pushFill(
    p6,
    p6Title,
    'Main Courtyard Avenue',
    'Lay a stone processional road from the gatehouse to the keep steps.',
    -1,
    0,
    kz2 + 1,
    1,
    0,
    R - 1,
    theme.plinth,
  );
  // Courtyard fountain in front-west bailey
  const fx = Math.max(KW + 2, Math.round(R * 0.52));
  const fz = Math.round(R * 0.45);
  pushFill(
    p6,
    p6Title,
    'Courtyard Well Basin',
    'Build a stone fountain basin in the outer bailey.',
    -fx - 1,
    1,
    fz - 1,
    -fx + 1,
    1,
    fz + 1,
    theme.plinth,
  );
  pushSet(
    p6,
    p6Title,
    'Courtyard Well Water',
    'Fill the stone fountain basin with fresh water.',
    -fx,
    1,
    fz,
    theme.moatLiquid,
  );
  pushFill(
    p6,
    p6Title,
    'Well Canopy Posts',
    'Raise corner posts for the courtyard well roof.',
    -fx - 1,
    2,
    fz - 1,
    -fx - 1,
    3,
    fz - 1,
    theme.fence,
  );
  pushFill(
    p6,
    p6Title,
    'Well Canopy Opposite Post',
    'Raise opposite post for the courtyard well roof.',
    -fx + 1,
    2,
    fz + 1,
    -fx + 1,
    3,
    fz + 1,
    theme.fence,
  );
  pushFill(
    p6,
    p6Title,
    'Well Timber Canopy',
    'Cap the courtyard well with a shaded wooden canopy.',
    -fx - 1,
    4,
    fz - 1,
    -fx + 1,
    4,
    fz + 1,
    theme.roof,
  );

  // Courtyard Garden Tree on East Bailey
  pushFill(
    p6,
    p6Title,
    'Courtyard Tree Trunk',
    'Plant a mature timber tree in the eastern courtyard garden.',
    fx,
    1,
    fz,
    fx,
    4,
    fz,
    theme.treeLog,
  );
  pushFill(
    p6,
    p6Title,
    'Courtyard Tree Canopy',
    'Shape the lush leaf crown above the courtyard tree.',
    fx - 2,
    4,
    fz - 2,
    fx + 2,
    5,
    fz + 2,
    theme.treeLeaves,
  );
  pushFill(
    p6,
    p6Title,
    'Courtyard Tree Crown',
    'Top the courtyard tree canopy.',
    fx - 1,
    6,
    fz - 1,
    fx + 1,
    6,
    fz + 1,
    theme.treeLeaves,
  );

  // Courtyard Lamp Posts
  for (const [lx, lz] of [
    [-3, kz2 + 3],
    [3, kz2 + 3],
    [-3, R - 4],
    [3, R - 4],
  ]) {
    pushFill(
      p6,
      p6Title,
      `Courtyard Lamp Post (${lx}, ${lz})`,
      'Erect iron-and-timber lamp posts along the main bailey avenue.',
      lx,
      1,
      lz,
      lx,
      2,
      lz,
      theme.fence,
    );
    pushSet(
      p6,
      p6Title,
      `Courtyard Lantern (${lx}, ${lz})`,
      'Hang warm lanterns atop the courtyard posts.',
      lx,
      3,
      lz,
      theme.lantern,
    );
  }

  // ============================================================================
  // PHASE 7: Great Hall Interior & Throne Room
  // ============================================================================
  const p7 = 'interior';
  const p7Title = '07. Great Hall & Throne Room';

  // Keep Entrance Doorway facing +Z
  pushFill(
    p7,
    p7Title,
    'Keep Grand Entrance',
    'Carve the tall main doorway into the Great Hall.',
    -1,
    2,
    kz2 - 1,
    1,
    4,
    kz2 + 1,
    'minecraft:air',
  );
  pushFill(
    p7,
    p7Title,
    'Keep Entrance Steps',
    'Set ceremonial stone steps leading up into the Great Hall.',
    -1,
    1,
    kz2 + 1,
    1,
    1,
    kz2 + 2,
    theme.plinth,
  );
  // Royal Carpet Runner
  pushFill(
    p7,
    p7Title,
    'Royal Carpet Runner',
    'Roll out a ceremonial carpet down the center of the Great Hall.',
    -1,
    2,
    kz1 + 3,
    1,
    2,
    kz2 - 1,
    theme.carpet,
  );
  // Golden Throne Dais at North Wall of Keep
  pushFill(
    p7,
    p7Title,
    'Royal Throne Dais',
    'Construct the elevated throne platform at the head of the hall.',
    -2,
    2,
    kz1 + 1,
    2,
    2,
    kz1 + 2,
    theme.plinth,
  );
  pushSet(
    p7,
    p7Title,
    'Royal Gold Throne',
    'Place the gilded royal throne at the center of the dais.',
    0,
    3,
    kz1 + 1,
    theme.finial,
  );
  // Bookshelf Archive along West Wall
  pushFill(
    p7,
    p7Title,
    'Great Hall Library Wall',
    'Line the western Great Hall wall with royal bookshelves.',
    kx1 + 1,
    2,
    KZ - 2,
    kx1 + 1,
    4,
    KZ + 1,
    'minecraft:bookshelf',
  );
  // Great Hall Hanging Chandelier
  pushFill(
    p7,
    p7Title,
    'Chandelier Suspension Rod',
    'Hang an iron-bar chandelier chain from the Great Hall ceiling.',
    0,
    floor2Y - 2,
    KZ,
    0,
    floor2Y - 1,
    KZ,
    'minecraft:iron_bars',
  );
  pushSet(
    p7,
    p7Title,
    'Great Hall Chandelier',
    'Illuminate the Great Hall with a suspended lantern chandelier.',
    0,
    floor2Y - 3,
    KZ,
    `${theme.lantern}[hanging=true]`,
  );
  // Keep Parapet Entry Banners
  pushSet(
    p7,
    p7Title,
    'Keep West Banner',
    'Mount royal banners flanking the keep entrance.',
    -2,
    4,
    kz2 + 1,
    theme.wallBanner,
  );
  pushSet(
    p7,
    p7Title,
    'Keep East Banner',
    'Mount royal banners flanking the keep entrance.',
    2,
    4,
    kz2 + 1,
    theme.wallBanner,
  );

  const totalVolumeOps = steps.reduce((acc, s) => acc + s.volume, 0);

  return {
    theme,
    size,
    steps,
    aheadOffsetZ: moatOuter + 3,
    totalVolumeOps,
  };
}

function generateVolcanoLairBlueprint(sizeId: CastleSizeId): CastleBlueprint {
  const theme = CASTLE_THEMES.volcano;
  const size = CASTLE_SIZES[sizeId];

  const R = size.halfWidth; // 11, 15, 19
  const moatOuter = R + 4;
  const moatInner = R + 1;
  const lawnR = R + 6;
  const calderaH = sizeId === 'outpost' ? 16 : sizeId === 'keep' ? 20 : 24;

  const steps: CastleCommandStep[] = [];
  let idx = 0;

  const pushFill = (
    phaseId: string,
    phaseTitle: string,
    title: string,
    description: string,
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    block: string,
    mode?: string,
  ) => {
    const vol = calcVolume(x1, y1, z1, x2, y2, z2);
    if (vol > 32000 && Math.abs(y2 - y1) >= 1) {
      const minY = Math.min(y1, y2);
      const maxY = Math.max(y1, y2);
      const sliceArea = (Math.abs(x2 - x1) + 1) * (Math.abs(z2 - z1) + 1);
      const maxSliceH = Math.max(1, Math.floor(32000 / sliceArea));
      let curY = minY;
      let part = 1;
      while (curY <= maxY) {
        const endY = Math.min(maxY, curY + maxSliceH - 1);
        const modePart = mode ? ` ${mode}` : '';
        const cmd = `/fill ${c(x1)} ${c(curY)} ${c(z1)} ${c(x2)} ${c(endY)} ${c(z2)} ${block}${modePart}`;
        steps.push({
          index: idx++,
          phaseId,
          phaseTitle,
          title: `${title} (Layer ${part})`,
          description,
          canonicalCommand: cmd,
          volume: calcVolume(x1, curY, z1, x2, endY, z2),
          blockPreview: (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) || 'obsidian',
        });
        curY = endY + 1;
        part++;
      }
      return;
    }

    const modePart = mode ? ` ${mode}` : '';
    const cmd = `/fill ${c(x1)} ${c(y1)} ${c(z1)} ${c(x2)} ${c(y2)} ${c(z2)} ${block}${modePart}`;
    steps.push({
      index: idx++,
      phaseId,
      phaseTitle,
      title,
      description,
      canonicalCommand: cmd,
      volume: vol,
      blockPreview: (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) || 'obsidian',
    });
  };

  const pushSet = (
    phaseId: string,
    phaseTitle: string,
    title: string,
    description: string,
    x: number,
    y: number,
    z: number,
    block: string,
  ) => {
    steps.push({
      index: idx++,
      phaseId,
      phaseTitle,
      title,
      description,
      canonicalCommand: `/setblock ${c(x)} ${c(y)} ${c(z)} ${block}`,
      volume: 1,
      blockPreview: (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) || 'obsidian',
    });
  };

  // ============================================================================
  // PHASE 1: Volcanic Island, Magma Moat & Foothills
  // ============================================================================
  const p1 = 'volcano-base';
  const p1Title = '01. Magma Moat & Volcanic Base';

  pushFill(
    p1,
    p1Title,
    'Clear Volcano Build Envelope',
    'Clear the sky above the volcanic island footprint.',
    -lawnR,
    1,
    -lawnR,
    lawnR,
    calderaH + 10,
    lawnR,
    'minecraft:air',
  );
  pushFill(
    p1,
    p1Title,
    'Subterranean Basalt Bed',
    'Anchor the volcanic island foundation in deep basalt.',
    -lawnR,
    -3,
    -lawnR,
    lawnR,
    -1,
    lawnR,
    'minecraft:basalt',
  );
  pushFill(
    p1,
    p1Title,
    'Charred Volcanic Shore',
    'Cap the outer shoreline with scorched basalt at Y=0.',
    -lawnR,
    0,
    -lawnR,
    lawnR,
    0,
    lawnR,
    'minecraft:basalt',
  );
  pushFill(
    p1,
    p1Title,
    'Encircling Lava Sea',
    'Fill the perimeter trench around the volcano with glowing molten lava.',
    -moatOuter,
    -2,
    -moatOuter,
    moatOuter,
    0,
    moatOuter,
    'minecraft:lava',
  );
  pushFill(
    p1,
    p1Title,
    'Volcanic Foothill Terrace',
    'Raise the stepped cobbled-deepslate volcano plinth out of the magma moat.',
    -moatInner,
    -3,
    -moatInner,
    moatInner,
    1,
    moatInner,
    'minecraft:cobbled_deepslate',
  );
  pushFill(
    p1,
    p1Title,
    'Lair Subfloor Vault',
    'Pave the secret subterranean lair floor in polished blackstone bricks.',
    -(R - 3),
    0,
    -(R - 3),
    R - 3,
    0,
    R - 3,
    'minecraft:polished_blackstone_bricks',
  );

  // ============================================================================
  // PHASE 2: Stepped Volcanic Cone & Obsidian Rim
  // ============================================================================
  const p2 = 'volcano-cone';
  const p2Title = '02. Volcanic Cone & Crater Rim';

  const tier1Top = Math.round(calderaH * 0.25);
  const tier2Top = Math.round(calderaH * 0.5);
  const tier3Top = Math.round(calderaH * 0.75);

  const r1 = R;
  const r2 = Math.max(6, R - 2);
  const r3 = Math.max(5, R - 4);
  const r4 = Math.max(4, R - 6);

  pushFill(
    p2,
    p2Title,
    'Lower Volcanic Slope',
    'Build the wide lower mountain skirt in cobbled deepslate.',
    -r1,
    2,
    -r1,
    r1,
    tier1Top,
    r1,
    'minecraft:cobbled_deepslate',
    'hollow',
  );
  pushFill(
    p2,
    p2Title,
    'Mid-Mountain Basalt Ridge',
    'Step the volcanic cone inward with dark basalt cliffs.',
    -r2,
    tier1Top + 1,
    -r2,
    r2,
    tier2Top,
    r2,
    'minecraft:basalt',
    'hollow',
  );
  pushFill(
    p2,
    p2Title,
    'Upper Tuff & Ash Cone',
    'Raise the upper volcanic cone in scorched tuff bricks.',
    -r3,
    tier2Top + 1,
    -r3,
    r3,
    tier3Top,
    r3,
    'minecraft:tuff_bricks',
    'hollow',
  );
  pushFill(
    p2,
    p2Title,
    'Obsidian Caldera Rim',
    'Crown the volcano summit with an armored obsidian crater wall.',
    -r4,
    tier3Top + 1,
    -r4,
    r4,
    calderaH,
    r4,
    'minecraft:obsidian',
    'hollow',
  );

  // Corner jagged volcanic peaks on the crater rim
  const rimPeaks: Array<[string, number, number, number]> = [
    ['North-West Crater Peak', -r4, -r4, 3],
    ['North-East Crater Peak', r4, -r4, 4],
    ['South-West Crater Peak', -r4, r4, 2],
    ['South-East Crater Peak', r4, r4, 3],
    ['North Ridge Spire', 0, -r4, 4],
  ];
  for (const [label, px, pz, h] of rimPeaks) {
    pushFill(
      p2,
      p2Title,
      label,
      'Sculpt jagged volcanic obsidian crags along the crater rim.',
      px - 1,
      calderaH + 1,
      pz - 1,
      px + 1,
      calderaH + Math.max(1, h - 1),
      pz + 1,
      'minecraft:obsidian',
    );
    pushSet(
      p2,
      p2Title,
      `${label} Crystal Tip`,
      'Crown the obsidian crag with glowing crying obsidian.',
      px,
      calderaH + h,
      pz,
      'minecraft:crying_obsidian',
    );
  }

  // ============================================================================
  // PHASE 3: Lava Caldera & Cascading Lava Falls
  // ============================================================================
  const p3 = 'lava-caldera';
  const p3Title = '03. Lava Caldera & Cascades';

  pushFill(
    p3,
    p3Title,
    'Open Caldera Throat',
    'Excavate the summit crater opening to expose the glowing lava reservoir.',
    -(r4 - 1),
    calderaH - 4,
    -(r4 - 1),
    r4 - 1,
    calderaH + 1,
    r4 - 1,
    'minecraft:air',
  );
  pushFill(
    p3,
    p3Title,
    'Superheated Magma Bed',
    'Line the bottom of the volcano crater with glowing magma blocks.',
    -(r4 - 1),
    calderaH - 4,
    -(r4 - 1),
    r4 - 1,
    calderaH - 4,
    r4 - 1,
    'minecraft:magma_block',
  );
  pushFill(
    p3,
    p3Title,
    'Molten Caldera Lava Pool',
    'Fill the volcano crater throat with bubbling molten lava.',
    -(r4 - 1),
    calderaH - 3,
    -(r4 - 1),
    r4 - 1,
    calderaH - 1,
    r4 - 1,
    'minecraft:lava',
  );

  // East (+X) and West (-X) lava waterfall spillways stepping cleanly down the cone into the moat
  for (const [dirLabel, sign] of [
    ['West', -1],
    ['East', 1],
  ] as const) {
    pushFill(
      p3,
      p3Title,
      `${dirLabel} Crater Spillway`,
      'Notch the crater rim so molten lava overflows down the mountain flank.',
      sign * r4,
      calderaH - 1,
      -1,
      sign * r4,
      calderaH,
      1,
      'minecraft:lava',
    );
    pushFill(
      p3,
      p3Title,
      `${dirLabel} Upper Lava Fall`,
      'Channel the lava cascade down the upper tuff slope.',
      sign * r3,
      tier2Top + 1,
      -1,
      sign * r3,
      tier3Top + 1,
      1,
      'minecraft:lava',
    );
    pushFill(
      p3,
      p3Title,
      `${dirLabel} Mid Lava Fall`,
      'Continue the molten lava stream down the basalt cliff.',
      sign * r2,
      tier1Top + 1,
      -1,
      sign * r2,
      tier2Top + 1,
      1,
      'minecraft:lava',
    );
    pushFill(
      p3,
      p3Title,
      `${dirLabel} Lower Lava Fall`,
      'Pour the lava cascade down the lower deepslate skirt into the moat.',
      sign * r1,
      1,
      -1,
      sign * r1,
      tier1Top + 1,
      1,
      'minecraft:lava',
    );
  }

  // ============================================================================
  // PHASE 4: Armored Blast Gate, Causeway & Cliffside War Room
  // ============================================================================
  const p4 = 'blast-gate';
  const p4Title = '04. Blast Gate & Cliffside Deck';

  const gateHalfW = sizeId === 'citadel' ? 2 : 1;

  // Causeway bridge over the southern lava moat
  pushFill(
    p4,
    p4Title,
    'Obsidian Causeway Bridge',
    'Span the southern lava sea with a reinforced obsidian & blackstone bridge.',
    -gateHalfW,
    0,
    R + 1,
    gateHalfW,
    0,
    moatOuter + 1,
    'minecraft:polished_blackstone_bricks',
  );
  pushFill(
    p4,
    p4Title,
    'Causeway West Railings',
    'Install nether-brick guardrails along the western bridge edge.',
    -(gateHalfW + 1),
    1,
    R + 1,
    -(gateHalfW + 1),
    1,
    moatOuter + 1,
    'minecraft:nether_brick_fence',
  );
  pushFill(
    p4,
    p4Title,
    'Causeway East Railings',
    'Install nether-brick guardrails along the eastern bridge edge.',
    gateHalfW + 1,
    1,
    R + 1,
    gateHalfW + 1,
    1,
    moatOuter + 1,
    'minecraft:nether_brick_fence',
  );

  // Blast gate arch into the volcano base
  pushFill(
    p4,
    p4Title,
    'Blast Gate Obsidian Frame',
    'Frame the fortress entrance in heavy obsidian and crying obsidian.',
    -(gateHalfW + 2),
    1,
    r1 - 1,
    gateHalfW + 2,
    6,
    r1 + 1,
    'minecraft:obsidian',
  );
  pushFill(
    p4,
    p4Title,
    'Excavate Blast Tunnel',
    'Bore the entry tunnel straight through the volcano wall into the secret lair.',
    -gateHalfW,
    1,
    r2 - 2,
    gateHalfW,
    4,
    r1 + 1,
    'minecraft:air',
  );
  pushFill(
    p4,
    p4Title,
    'Retracted Blast Shutter',
    'Mount iron blast bars across the upper mouth of the volcano gate.',
    -gateHalfW,
    4,
    r1 + 1,
    gateHalfW,
    4,
    r1 + 1,
    'minecraft:iron_bars',
  );
  pushSet(
    p4,
    p4Title,
    'West Gate Soul Brazier',
    'Light the western blast gate pillar with a spectral soul lantern.',
    -(gateHalfW + 2),
    3,
    r1 + 2,
    'minecraft:crying_obsidian',
  );
  pushSet(
    p4,
    p4Title,
    'West Gate Soul Lantern',
    'Place soul lantern atop the western gate brazier.',
    -(gateHalfW + 2),
    4,
    r1 + 2,
    'minecraft:soul_lantern',
  );
  pushSet(
    p4,
    p4Title,
    'East Gate Soul Brazier',
    'Light the eastern blast gate pillar with a spectral soul lantern.',
    gateHalfW + 2,
    3,
    r1 + 2,
    'minecraft:crying_obsidian',
  );
  pushSet(
    p4,
    p4Title,
    'East Gate Soul Lantern',
    'Place soul lantern atop the eastern gate brazier.',
    gateHalfW + 2,
    4,
    r1 + 2,
    'minecraft:soul_lantern',
  );

  // Cantilevered Tinted-Glass War Room Overlook jutting out of the +Z mountain slope
  const deckY = tier1Top + 2;
  const deckW = Math.max(3, Math.floor(r2 * 0.45));
  pushFill(
    p4,
    p4Title,
    'Cliffside Overlook Deck',
    'Cantilever an armored obsidian observation deck from the front volcano slope.',
    -deckW,
    deckY,
    r2 - 1,
    deckW,
    deckY + 3,
    r1 - 1,
    'minecraft:obsidian',
    'hollow',
  );
  pushFill(
    p4,
    p4Title,
    'War Room Panoramic Window',
    'Glaze the cliffside overlook with dark volcanic tinted glass.',
    -(deckW - 1),
    deckY + 1,
    r1 - 1,
    deckW - 1,
    deckY + 2,
    r1 - 1,
    'minecraft:tinted_glass',
  );
  pushFill(
    p4,
    p4Title,
    'Clear Overlook Interior',
    'Hollow out the passage connecting the upper cliffside deck to the inner cavern.',
    -(deckW - 1),
    deckY + 1,
    r3 - 1,
    deckW - 1,
    deckY + 2,
    r1 - 2,
    'minecraft:air',
  );

  // ============================================================================
  // PHASE 5: Hollowed Secret Subterranean Lair & Reactor Core
  // ============================================================================
  const p5 = 'secret-lair';
  const p5Title = '05. Secret Cavern & Reactor Core';

  const cavR = Math.max(4, r2 - 2);
  const cavH = tier2Top;

  pushFill(
    p5,
    p5Title,
    'Excavate Secret Cavern',
    'Hollow out the vast underground operations chamber inside the volcano.',
    -cavR,
    1,
    -cavR,
    cavR,
    cavH,
    cavR,
    'minecraft:air',
  );
  pushFill(
    p5,
    p5Title,
    'Cavern Magma Perimeter',
    'Border the cavern floor with glowing magma floor grates.',
    -cavR,
    0,
    -cavR,
    cavR,
    0,
    cavR,
    'minecraft:magma_block',
    'outline',
  );
  pushFill(
    p5,
    p5Title,
    'Command Carpet Walkway',
    'Roll a crimson tactical runner from the blast tunnel to the command throne.',
    -1,
    1,
    -(cavR - 2),
    1,
    1,
    cavR,
    'minecraft:red_carpet',
  );

  // Central Magma & Redstone Power Core Column
  pushFill(
    p5,
    p5Title,
    'Power Core Containment',
    'Encase the central geothermal reactor column in tinted glass.',
    -1,
    1,
    -1,
    1,
    cavH,
    1,
    'minecraft:tinted_glass',
    'hollow',
  );
  pushFill(
    p5,
    p5Title,
    'Redstone & Lava Reactor',
    'Ignite the central power core with alternating redstone and lava.',
    0,
    1,
    0,
    0,
    cavH,
    0,
    'minecraft:redstone_block',
  );
  pushFill(
    p5,
    p5Title,
    'Core Upper Magma Conduit',
    'Connect the reactor core to the molten caldera reservoir above.',
    0,
    Math.max(3, Math.floor(cavH * 0.5)),
    0,
    0,
    cavH - 1,
    0,
    'minecraft:lava',
  );

  // Villain Command Throne Dais at North Cavern Wall (-Z)
  pushFill(
    p5,
    p5Title,
    'Obsidian Throne Dais',
    'Build the stepped command throne platform at the back of the lair.',
    -2,
    1,
    -(cavR - 1),
    2,
    1,
    -(cavR - 2),
    'minecraft:gilded_blackstone',
  );
  pushSet(
    p5,
    p5Title,
    'Overlord Gold Throne',
    'Set the gilded command throne overlooking the reactor core.',
    0,
    2,
    -(cavR - 1),
    'minecraft:gold_block',
  );

  // Foundry Anvils & Archive
  pushFill(
    p5,
    p5Title,
    'Tactical Research Archive',
    'Install obsidian-framed bookshelves along the west cavern wall.',
    -(cavR - 1),
    1,
    -2,
    -(cavR - 1),
    3,
    1,
    'minecraft:bookshelf',
  );
  pushSet(
    p5,
    p5Title,
    'Armory Forge Anvil',
    'Place a heavy foundry anvil in the eastern workshop bay.',
    cavR - 1,
    1,
    0,
    'minecraft:anvil',
  );

  // Suspended Soul Lantern Chandeliers inside cavern
  for (const [cx, cz] of [
    [-3, 3],
    [3, 3],
    [-3, -3],
    [3, -3],
  ]) {
    pushFill(
      p5,
      p5Title,
      `Cavern Chain (${cx}, ${cz})`,
      'Suspend iron hanging rods from the cavern ceiling.',
      cx,
      cavH - 1,
      cz,
      cx,
      cavH,
      cz,
      'minecraft:iron_bars',
    );
    pushSet(
      p5,
      p5Title,
      `Cavern Soul Lantern (${cx}, ${cz})`,
      'Hang a glowing soul lantern over the command floor.',
      cx,
      cavH - 2,
      cz,
      'minecraft:soul_lantern[hanging=true]',
    );
  }

  // ============================================================================
  // PHASE 6: Outer Obsidian Thermal Pylons
  // ============================================================================
  const p6 = 'thermal-pylons';
  const p6Title = '06. Outer Thermal Pylons';

  const pylonDist = R + 2;
  for (const [pLabel, px, pz] of [
    ['North-West Pylon', -pylonDist, -pylonDist],
    ['North-East Pylon', pylonDist, -pylonDist],
    ['South-West Pylon', -pylonDist, pylonDist],
    ['South-East Pylon', pylonDist, pylonDist],
  ] as const) {
    pushFill(
      p6,
      p6Title,
      pLabel,
      'Raise an obsidian defense pylon straight out of the lava sea.',
      px,
      -2,
      pz,
      px,
      5,
      pz,
      'minecraft:obsidian',
    );
    pushSet(
      p6,
      p6Title,
      `${pLabel} Magma Core`,
      'Cap the thermal pylon with glowing crying obsidian and a beacon.',
      px,
      6,
      pz,
      'minecraft:crying_obsidian',
    );
    pushSet(
      p6,
      p6Title,
      `${pLabel} Soul Beacon`,
      'Mount a spectral soul lantern atop the outer pylon.',
      px,
      7,
      pz,
      'minecraft:soul_lantern',
    );
  }

  const totalVolumeOps = steps.reduce((acc, s) => acc + s.volume, 0);

  return {
    theme,
    size,
    steps,
    aheadOffsetZ: moatOuter + 3,
    totalVolumeOps,
  };
}

export function getSizeLabelForTheme(themeId: CastleThemeId, sizeId: CastleSizeId): string {
  if (themeId === 'volcano') {
    return sizeId === 'outpost' ? 'Compact' : sizeId === 'keep' ? 'Standard' : 'Colossal';
  }
  if (themeId === 'mansion') {
    return sizeId === 'outpost' ? 'Manor' : sizeId === 'keep' ? 'Estate' : 'Grand Mansion';
  }
  return sizeId === 'outpost' ? 'Outpost' : sizeId === 'keep' ? 'Royal Keep' : 'Citadel';
}

export function getDatapackFunctionId(themeId: CastleThemeId, sizeId: CastleSizeId): string {
  const sizeSlug = getSizeLabelForTheme(themeId, sizeId)
    .toLowerCase()
    .replace(/\s+/g, '_');
  return `${themeId}/${sizeSlug}`;
}

export function generateMcfunctionScript(
  blueprint: CastleBlueprint,
  options: {
    edition: MinecraftEdition;
    coordMode: CoordinateMode;
    origin: OriginCoords;
    anchor: PlacementAnchor;
    functionId?: string;
  },
): string {
  const fnId =
    options.functionId ?? getDatapackFunctionId(blueprint.theme.id, blueprint.size.id);
  const sizeLabel = getSizeLabelForTheme(blueprint.theme.id, blueprint.size.id);
  const lines: string[] = [
    `# BastionCraft Build Script — ${blueprint.theme.name} (${sizeLabel})`,
    `# Target: ${options.edition === 'java' ? 'Minecraft Java Edition 26.3 (Data Pack Format 121.0)' : 'Bedrock Edition 26.x / 1.21+'}`,
    `# Total Commands: ${blueprint.steps.length}`,
    `# Tip: Stand at your desired origin and run /function bastion:${fnId}`,
    '',
  ];

  let lastPhase = '';
  for (const step of blueprint.steps) {
    if (step.phaseTitle !== lastPhase) {
      lines.push(`# --- ${step.phaseTitle} ---`);
      lastPhase = step.phaseTitle;
    }
    const formatted = formatCommandForExport(step.canonicalCommand, {
      ...options,
      aheadOffsetZ: blueprint.aheadOffsetZ,
      includeSlash: false,
    });
    lines.push(formatted);
  }

  return lines.join('\n');
}

export interface DatapackFunctionSpec {
  themeId: CastleThemeId;
  sizeId: CastleSizeId;
  themeName: string;
  sizeLabel: string;
  functionId: string;
  path: string;
  content: string;
}

export function generateAllDatapackFunctions(options: {
  coordMode: CoordinateMode;
  origin: OriginCoords;
  anchor: PlacementAnchor;
}): DatapackFunctionSpec[] {
  const themeIds = Object.keys(CASTLE_THEMES) as CastleThemeId[];
  const sizeIds = Object.keys(CASTLE_SIZES) as CastleSizeId[];
  const entries: DatapackFunctionSpec[] = [];

  for (const tId of themeIds) {
    for (const sId of sizeIds) {
      const bp = generateCastleBlueprint(tId, sId);
      const functionId = getDatapackFunctionId(tId, sId);
      const content = generateMcfunctionScript(bp, {
        edition: 'java',
        coordMode: options.coordMode,
        origin: options.origin,
        anchor: options.anchor,
        functionId,
      });
      entries.push({
        themeId: tId,
        sizeId: sId,
        themeName: bp.theme.name,
        sizeLabel: getSizeLabelForTheme(tId, sId),
        functionId,
        path: `data/bastion/function/${functionId}.mcfunction`,
        content,
      });
    }
  }

  return entries;
}

function generateMansionBlueprint(sizeId: CastleSizeId): CastleBlueprint {
  const theme = CASTLE_THEMES.mansion;
  const size = CASTLE_SIZES[sizeId];

  const mainHalfW = sizeId === 'outpost' ? 7 : sizeId === 'keep' ? 9 : 11;
  const wingExtra = sizeId === 'outpost' ? 3 : sizeId === 'keep' ? 4 : 5;
  const totalHalfW = mainHalfW + wingExtra;
  const zBack = sizeId === 'outpost' ? -10 : sizeId === 'keep' ? -12 : -14;
  const zFront = 2;
  const wingZ1 = zBack + 2;
  const wingZ2 = zFront - 1;
  const wingTop = 6;
  const deckY = 7;
  const upperWallTop = sizeId === 'outpost' ? 11 : sizeId === 'keep' ? 12 : 13;
  const porticoW = sizeId === 'outpost' ? 4 : sizeId === 'keep' ? 5 : 6;
  const yardR = sizeId === 'outpost' ? 17 : sizeId === 'keep' ? 21 : 25;
  const peakY = upperWallTop + 1 + mainHalfW;

  const steps: CastleCommandStep[] = [];
  let idx = 0;

  const pushFill = (
    phaseId: string,
    phaseTitle: string,
    title: string,
    description: string,
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    block: string,
    mode?: string,
  ) => {
    const vol = calcVolume(x1, y1, z1, x2, y2, z2);
    if (vol > 32000 && Math.abs(y2 - y1) >= 1) {
      const minY = Math.min(y1, y2);
      const maxY = Math.max(y1, y2);
      const sliceArea = (Math.abs(x2 - x1) + 1) * (Math.abs(z2 - z1) + 1);
      const maxSliceH = Math.max(1, Math.floor(32000 / sliceArea));
      let curY = minY;
      let part = 1;
      while (curY <= maxY) {
        const endY = Math.min(maxY, curY + maxSliceH - 1);
        const modePart = mode ? ` ${mode}` : '';
        const cmd = `/fill ${c(x1)} ${c(curY)} ${c(z1)} ${c(x2)} ${c(endY)} ${c(z2)} ${block}${modePart}`;
        steps.push({
          index: idx++,
          phaseId,
          phaseTitle,
          title: `${title} (Layer ${part})`,
          description,
          canonicalCommand: cmd,
          volume: calcVolume(x1, curY, z1, x2, endY, z2),
          blockPreview:
            (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) ||
            'lime_glazed_terracotta',
        });
        curY = endY + 1;
        part++;
      }
      return;
    }

    const modePart = mode ? ` ${mode}` : '';
    const cmd = `/fill ${c(x1)} ${c(y1)} ${c(z1)} ${c(x2)} ${c(y2)} ${c(z2)} ${block}${modePart}`;
    steps.push({
      index: idx++,
      phaseId,
      phaseTitle,
      title,
      description,
      canonicalCommand: cmd,
      volume: vol,
      blockPreview:
        (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) ||
        'lime_glazed_terracotta',
    });
  };

  const pushSet = (
    phaseId: string,
    phaseTitle: string,
    title: string,
    description: string,
    x: number,
    y: number,
    z: number,
    block: string,
  ) => {
    steps.push({
      index: idx++,
      phaseId,
      phaseTitle,
      title,
      description,
      canonicalCommand: `/setblock ${c(x)} ${c(y)} ${c(z)} ${block}`,
      volume: 1,
      blockPreview:
        (block.replace(/^minecraft:/, '').replace(/\[.*\]$/, '') as CanonicalBlock) ||
        'lime_glazed_terracotta',
    });
  };

  // ============================================================================
  // PHASE 1: Estate Grounds, Dual-Tone Plinth & Ice-Rim Reflection Pond
  // ============================================================================
  const p1 = 'mansion-site';
  const p1Title = '01. Estate Grounds & Dual-Tone Plinth';

  pushFill(
    p1,
    p1Title,
    'Clear Mansion Envelope',
    'Clear air above the estate footprint so no existing terrain blocks the build.',
    -yardR,
    1,
    -yardR,
    yardR,
    peakY + 5,
    yardR,
    'minecraft:air',
  );
  pushFill(
    p1,
    p1Title,
    'Estate Subsoil',
    'Lay deep fertile earth beneath the estate lawn.',
    -yardR,
    -2,
    -yardR,
    yardR,
    -1,
    yardR,
    'minecraft:dirt',
  );
  pushFill(
    p1,
    p1Title,
    'Manor Meadow Lawn',
    'Spread lush green grass across the estate grounds.',
    -yardR,
    0,
    -yardR,
    yardR,
    0,
    yardR,
    'minecraft:grass_block',
  );
  pushFill(
    p1,
    p1Title,
    'Main Hall Cobbled Deepslate Base',
    'Anchor the central hall with a dark cobbled deepslate sub-foundation.',
    -mainHalfW,
    0,
    zBack,
    mainHalfW,
    0,
    zFront,
    'minecraft:cobbled_deepslate',
  );
  pushFill(
    p1,
    p1Title,
    'Main Hall Deepslate Brick Plinth',
    'Raise the dark deepslate brick plinth contrasting with the white upper walls.',
    -mainHalfW,
    1,
    zBack,
    mainHalfW,
    1,
    zFront,
    'minecraft:deepslate_bricks',
  );
  pushFill(
    p1,
    p1Title,
    'West Wing Deepslate Foundation',
    'Extend a dark deepslate brick foundation under the western wing.',
    -totalHalfW,
    0,
    wingZ1,
    -(mainHalfW + 1),
    1,
    wingZ2,
    'minecraft:deepslate_bricks',
  );
  pushFill(
    p1,
    p1Title,
    'East Wing Deepslate Foundation',
    'Extend a dark deepslate brick foundation under the eastern wing.',
    mainHalfW + 1,
    0,
    wingZ1,
    totalHalfW,
    1,
    wingZ2,
    'minecraft:deepslate_bricks',
  );
  pushFill(
    p1,
    p1Title,
    'Portico Blackstone Border',
    'Frame the front portico veranda in polished blackstone bricks.',
    -porticoW,
    1,
    zFront + 1,
    porticoW,
    1,
    zFront + 4,
    'minecraft:polished_blackstone_bricks',
  );
  pushFill(
    p1,
    p1Title,
    'Portico Quartz Veranda Inlay',
    'Inlay bright white quartz inside the dark blackstone veranda border.',
    -(porticoW - 1),
    1,
    zFront + 1,
    porticoW - 1,
    1,
    zFront + 3,
    'minecraft:quartz_block',
  );
  pushFill(
    p1,
    p1Title,
    'Grand Portico Steps',
    'Set stone brick steps ascending onto the contrasting portico deck.',
    -2,
    1,
    zFront + 5,
    2,
    1,
    zFront + 5,
    'minecraft:stone_brick_stairs[facing=north]',
  );
  pushSet(
    p1,
    p1Title,
    'West Step Cheek Block',
    'Flank the portico steps with crisp white quartz cheek blocks.',
    -3,
    1,
    zFront + 5,
    'minecraft:quartz_block',
  );
  pushSet(
    p1,
    p1Title,
    'East Step Cheek Block',
    'Mirror the white quartz cheek block on the eastern side of the steps.',
    3,
    1,
    zFront + 5,
    'minecraft:quartz_block',
  );

  // West Reflection Pond: Polished Deepslate vs Water & Blue Ice + Lime Glazed Fountain
  const pondX1 = -(yardR - 4);
  const pondX2 = -5;
  const pondZ1 = zFront + 7;
  const pondZ2 = Math.min(yardR - 4, zFront + 11);
  const pondCX = Math.round((pondX1 + pondX2) / 2);
  const pondCZ = Math.round((pondZ1 + pondZ2) / 2);
  pushFill(
    p1,
    p1Title,
    'Reflection Pool Deepslate Rim',
    'Border the western reflection pond with smooth polished deepslate.',
    pondX1 - 1,
    0,
    pondZ1 - 1,
    pondX2 + 1,
    0,
    pondZ2 + 1,
    'minecraft:polished_deepslate',
  );
  pushFill(
    p1,
    p1Title,
    'Reflection Pool Blue Ice Floor',
    'Line the pond basin with luminous blue ice beneath the water.',
    pondX1,
    -1,
    pondZ1,
    pondX2,
    -1,
    pondZ2,
    'minecraft:blue_ice',
  );
  pushFill(
    p1,
    p1Title,
    'Reflection Pool Water',
    'Fill the reflection basin with clear water.',
    pondX1,
    0,
    pondZ1,
    pondX2,
    0,
    pondZ2,
    'minecraft:water',
  );
  pushSet(
    p1,
    p1Title,
    'Fountain Lime Glazed Plinth',
    'Place a patterned lime glazed terracotta pedestal in the center of the pond.',
    pondCX,
    0,
    pondCZ,
    'minecraft:lime_glazed_terracotta',
  );
  pushSet(
    p1,
    p1Title,
    'Fountain Gold Finial',
    'Top the pond centerpiece with burnished gold and a lantern.',
    pondCX,
    1,
    pondCZ,
    'minecraft:gold_block',
  );
  pushSet(
    p1,
    p1Title,
    'Fountain Center Lantern',
    'Crown the reflection pool pedestal with a warm lantern.',
    pondCX,
    2,
    pondCZ,
    'minecraft:lantern',
  );

  // ============================================================================
  // PHASE 2: Contrasting Facades, Quartz Columns & Lime Glazed Accents
  // ============================================================================
  const p2 = 'mansion-walls';
  const p2Title = '02. Contrasting Facades & Lime Accents';

  pushFill(
    p2,
    p2Title,
    'Main Hall White Concrete Shell',
    'Raise the bright white two-story central hall above the dark plinth.',
    -mainHalfW,
    2,
    zBack,
    mainHalfW,
    upperWallTop,
    zFront,
    'minecraft:white_concrete',
    'hollow',
  );
  pushFill(
    p2,
    p2Title,
    'Quartz Water-Table Collar',
    'Wrap a crisp quartz base molding around the bottom of the main hall walls.',
    -mainHalfW,
    2,
    zBack,
    mainHalfW,
    2,
    zFront,
    'minecraft:quartz_block',
    'outline',
  );
  pushFill(
    p2,
    p2Title,
    'Lime Glazed Belt Frieze',
    'Ring the central hall at balcony level with vibrant lime glazed terracotta accents.',
    -mainHalfW,
    deckY,
    zBack,
    mainHalfW,
    deckY,
    zFront,
    'minecraft:lime_glazed_terracotta[facing=south]',
    'outline',
  );
  pushFill(
    p2,
    p2Title,
    'Quartz Upper Stringcourse',
    'Highlight the lime belt frieze with a contrasting white quartz ledge.',
    -mainHalfW,
    deckY + 1,
    zBack,
    mainHalfW,
    deckY + 1,
    zFront,
    'minecraft:quartz_block',
    'outline',
  );
  pushFill(
    p2,
    p2Title,
    'Lime Glazed Eave Cornice',
    'Trace the upper roofline beneath the eaves in patterned lime glazed terracotta.',
    -mainHalfW,
    upperWallTop,
    zBack,
    mainHalfW,
    upperWallTop,
    zFront,
    'minecraft:lime_glazed_terracotta[facing=north]',
    'outline',
  );

  // Inverted Dark Wings: Polished Deepslate Walls + Quartz Quoins + Lime Accent Band
  pushFill(
    p2,
    p2Title,
    'West Wing Dark Deepslate Shell',
    'Contrast the white central hall with a dark polished deepslate west wing.',
    -totalHalfW,
    2,
    wingZ1,
    -mainHalfW,
    wingTop,
    wingZ2,
    'minecraft:polished_deepslate',
    'hollow',
  );
  pushFill(
    p2,
    p2Title,
    'East Wing Dark Deepslate Shell',
    'Mirror the dark polished deepslate contrast along the eastern wing.',
    mainHalfW,
    2,
    wingZ1,
    totalHalfW,
    wingTop,
    wingZ2,
    'minecraft:polished_deepslate',
    'hollow',
  );
  pushFill(
    p2,
    p2Title,
    'West Wing Lime Cornice Accent',
    'Highlight the dark western wing cornice with lime glazed terracotta.',
    -totalHalfW,
    wingTop,
    wingZ1,
    -mainHalfW,
    wingTop,
    wingZ2,
    'minecraft:lime_glazed_terracotta[facing=west]',
    'outline',
  );
  pushFill(
    p2,
    p2Title,
    'East Wing Lime Cornice Accent',
    'Highlight the dark eastern wing cornice with lime glazed terracotta.',
    mainHalfW,
    wingTop,
    wingZ1,
    totalHalfW,
    wingTop,
    wingZ2,
    'minecraft:lime_glazed_terracotta[facing=east]',
    'outline',
  );

  // Dark Deepslate Brick Pilasters framing the White Concrete Main Hall
  for (const [lx, lz, label] of [
    [-mainHalfW, zBack, 'North-West'],
    [mainHalfW, zBack, 'North-East'],
    [-mainHalfW, zFront, 'South-West'],
    [mainHalfW, zFront, 'South-East'],
    [-porticoW, zFront, 'West Portico'],
    [porticoW, zFront, 'East Portico'],
  ] as const) {
    pushFill(
      p2,
      p2Title,
      `${label} Deepslate Pilaster`,
      'Frame the white concrete facade with dark deepslate brick pilasters.',
      lx,
      2,
      lz,
      lx,
      upperWallTop,
      lz,
      'minecraft:deepslate_bricks',
    );
  }

  // White Quartz Corner Quoins framing the Dark Deepslate Wings
  for (const [wx, wz, wLabel] of [
    [-totalHalfW, wingZ1, 'West Wing North'],
    [-totalHalfW, wingZ2, 'West Wing South'],
    [totalHalfW, wingZ1, 'East Wing North'],
    [totalHalfW, wingZ2, 'East Wing South'],
  ] as const) {
    pushFill(
      p2,
      p2Title,
      `${wLabel} Quartz Quoin`,
      'Accent the dark wing corners with bright white quartz columns.',
      wx,
      2,
      wz,
      wx,
      wingTop,
      wz,
      'minecraft:quartz_pillar',
    );
  }

  // Contrasting Clear vs. Tinted Glass Windows & Lime Glazed Sills
  const outerWinMin = porticoW + 1;
  const outerWinMax = mainHalfW - 2;
  if (outerWinMax >= outerWinMin) {
    pushFill(
      p2,
      p2Title,
      'West Lower Bay Window',
      'Set tall clear glass panes into the western front bay.',
      -outerWinMax,
      3,
      zFront,
      -outerWinMin,
      5,
      zFront,
      'minecraft:glass_pane',
    );
    pushFill(
      p2,
      p2Title,
      'West Window Lime Sill',
      'Underline the western ground bay with lime glazed terracotta trim.',
      -outerWinMax,
      2,
      zFront,
      -outerWinMin,
      2,
      zFront,
      'minecraft:lime_glazed_terracotta[facing=south]',
    );
    pushFill(
      p2,
      p2Title,
      'East Lower Bay Window',
      'Set tall clear glass panes into the eastern front bay.',
      outerWinMin,
      3,
      zFront,
      outerWinMax,
      5,
      zFront,
      'minecraft:glass_pane',
    );
    pushFill(
      p2,
      p2Title,
      'East Window Lime Sill',
      'Underline the eastern ground bay with lime glazed terracotta trim.',
      outerWinMin,
      2,
      zFront,
      outerWinMax,
      2,
      zFront,
      'minecraft:lime_glazed_terracotta[facing=south]',
    );
    pushFill(
      p2,
      p2Title,
      'West Upper Tinted Window',
      'Contrast the white second story with dark tinted glass windows.',
      -outerWinMax,
      9,
      zFront,
      -outerWinMin,
      10,
      zFront,
      'minecraft:tinted_glass',
    );
    pushFill(
      p2,
      p2Title,
      'East Upper Tinted Window',
      'Mirror dark tinted glass windows on the eastern upper bay.',
      outerWinMin,
      9,
      zFront,
      outerWinMax,
      10,
      zFront,
      'minecraft:tinted_glass',
    );
  }

  pushFill(
    p2,
    p2Title,
    'Portico West Glass Bay',
    'Flank the grand entrance with clear glass panels.',
    -(porticoW - 1),
    3,
    zFront,
    -2,
    5,
    zFront,
    'minecraft:glass_pane',
  );
  pushFill(
    p2,
    p2Title,
    'Portico East Glass Bay',
    'Mirror clear glass panels east of the grand entrance.',
    2,
    3,
    zFront,
    porticoW - 1,
    5,
    zFront,
    'minecraft:glass_pane',
  );
  pushFill(
    p2,
    p2Title,
    'Rear Lower Garden Windows',
    'Open wide clear windows facing the rear manor garden.',
    -(mainHalfW - 3),
    3,
    zBack,
    mainHalfW - 3,
    5,
    zBack,
    'minecraft:glass_pane',
  );
  pushFill(
    p2,
    p2Title,
    'Rear Upper Tinted Windows',
    'Pair smoked tinted glass across the upper rear facade.',
    -(mainHalfW - 3),
    9,
    zBack,
    mainHalfW - 3,
    10,
    zBack,
    'minecraft:tinted_glass',
  );

  // Dark Wing Windows framed with Lime Sills
  pushFill(
    p2,
    p2Title,
    'West Wing Parlor Window',
    'Set clear parlor windows into the dark deepslate west wing.',
    -(totalHalfW - 1),
    3,
    wingZ2,
    -(mainHalfW + 1),
    4,
    wingZ2,
    'minecraft:glass_pane',
  );
  pushFill(
    p2,
    p2Title,
    'East Wing Library Window',
    'Set clear library windows into the dark deepslate east wing.',
    mainHalfW + 1,
    3,
    wingZ2,
    totalHalfW - 1,
    4,
    wingZ2,
    'minecraft:glass_pane',
  );
  pushFill(
    p2,
    p2Title,
    'East Wing Conservatory Glass',
    'Open a long side window along the eastern library wall.',
    totalHalfW,
    3,
    wingZ1 + 2,
    totalHalfW,
    5,
    wingZ2 - 2,
    'minecraft:tinted_glass',
  );

  // Grand Portico Fluted Quartz Columns, Gold Capitals & Dark Balcony Railings
  for (const px of [-porticoW, -2, 2, porticoW]) {
    pushFill(
      p2,
      p2Title,
      `Portico Quartz Column (${px})`,
      'Raise fluted white quartz columns along the front portico.',
      px,
      2,
      zFront + 4,
      px,
      wingTop - 1,
      zFront + 4,
      'minecraft:quartz_pillar',
    );
    pushSet(
      p2,
      p2Title,
      `Portico Gold Capital (${px})`,
      'Crown each quartz portico column with a gleaming gold block capital.',
      px,
      wingTop,
      zFront + 4,
      'minecraft:gold_block',
    );
  }
  pushFill(
    p2,
    p2Title,
    'Portico Balcony Quartz Coping',
    'Trim the upper front balcony edge with white quartz.',
    -porticoW,
    deckY,
    zFront + 1,
    porticoW,
    deckY,
    zFront + 4,
    'minecraft:quartz_block',
  );
  pushFill(
    p2,
    p2Title,
    'Portico Balcony Dark Oak Deck',
    'Inlay rich dark oak planks across the upper portico balcony.',
    -(porticoW - 1),
    deckY,
    zFront + 1,
    porticoW - 1,
    deckY,
    zFront + 3,
    'minecraft:dark_oak_planks',
  );
  pushFill(
    p2,
    p2Title,
    'Portico Wrought-Iron Railing',
    'Contrast the white quartz coping with a dark nether-brick balcony rail.',
    -porticoW,
    deckY + 1,
    zFront + 1,
    porticoW,
    deckY + 1,
    zFront + 4,
    'minecraft:nether_brick_fence',
    'outline',
  );
  pushFill(
    p2,
    p2Title,
    'Clear Portico Balcony Threshold',
    'Keep the upper balcony wall edge open.',
    -(porticoW - 1),
    deckY + 1,
    zFront + 1,
    porticoW - 1,
    deckY + 1,
    zFront + 1,
    'minecraft:air',
  );
  pushSet(
    p2,
    p2Title,
    'Portico West Hanging Lantern',
    'Suspend a warm lantern beneath the upper portico deck.',
    -2,
    wingTop,
    zFront + 3,
    'minecraft:lantern[hanging=true]',
  );
  pushSet(
    p2,
    p2Title,
    'Portico East Hanging Lantern',
    'Suspend a matching eastern lantern beneath the portico deck.',
    2,
    wingTop,
    zFront + 3,
    'minecraft:lantern[hanging=true]',
  );

  // ============================================================================
  // PHASE 3: Teal Prismarine Roof, Quartz Eaves & Twin Brick-Copper Chimneys
  // ============================================================================
  const p3 = 'mansion-roof';
  const p3Title = '03. Teal Roof, Quartz Eaves & Chimneys';

  for (let step = 0; step <= mainHalfW; step++) {
    const ry = upperWallTop + 1 + step;
    const rx = mainHalfW + 1 - step;
    pushFill(
      p3,
      p3Title,
      `West Dark Prismarine Roof (Tier ${step + 1})`,
      'Step the deep teal dark prismarine roof slope upward on the west side.',
      -rx,
      ry,
      zBack,
      -rx,
      ry,
      zFront,
      'minecraft:dark_prismarine',
    );
    pushFill(
      p3,
      p3Title,
      `East Dark Prismarine Roof (Tier ${step + 1})`,
      'Mirror the deep teal dark prismarine roof slope on the east side.',
      rx,
      ry,
      zBack,
      rx,
      ry,
      zFront,
      'minecraft:dark_prismarine',
    );

    // Contrasting White Quartz Bargeboards overhanging Front & Rear Gables
    pushSet(
      p3,
      p3Title,
      `Front West Quartz Eave (${step + 1})`,
      'Trim the dark prismarine roof edge in crisp white quartz.',
      -rx,
      ry,
      zFront + 1,
      'minecraft:quartz_block',
    );
    pushSet(
      p3,
      p3Title,
      `Front East Quartz Eave (${step + 1})`,
      'Trim the eastern front roof edge in crisp white quartz.',
      rx,
      ry,
      zFront + 1,
      'minecraft:quartz_block',
    );
    pushSet(
      p3,
      p3Title,
      `Rear West Quartz Eave (${step + 1})`,
      'Trim the western rear roof edge in crisp white quartz.',
      -rx,
      ry,
      zBack - 1,
      'minecraft:quartz_block',
    );
    pushSet(
      p3,
      p3Title,
      `Rear East Quartz Eave (${step + 1})`,
      'Trim the eastern rear roof edge in crisp white quartz.',
      rx,
      ry,
      zBack - 1,
      'minecraft:quartz_block',
    );

    if (step < mainHalfW) {
      const gx = mainHalfW - step;
      const bandBlock =
        step % 2 === 0 ? 'minecraft:white_concrete' : 'minecraft:deepslate_bricks';
      pushFill(
        p3,
        p3Title,
        `Front Contrast Gable (Tier ${step + 1})`,
        'Alternate white concrete and deepslate bricks across the front gable.',
        -gx,
        ry,
        zFront,
        gx,
        ry,
        zFront,
        bandBlock,
      );
      pushFill(
        p3,
        p3Title,
        `Rear Contrast Gable (Tier ${step + 1})`,
        'Alternate white concrete and deepslate bricks across the rear gable.',
        -gx,
        ry,
        zBack,
        gx,
        ry,
        zBack,
        bandBlock,
      );
      pushSet(
        p3,
        p3Title,
        `Front Lime Gable Crest (${step + 1})`,
        'Run a vertical lime glazed terracotta accent stripe up the front gable.',
        0,
        ry,
        zFront,
        'minecraft:lime_glazed_terracotta[facing=south]',
      );
      pushSet(
        p3,
        p3Title,
        `Rear Lime Gable Crest (${step + 1})`,
        'Run a vertical lime glazed terracotta accent stripe up the rear gable.',
        0,
        ry,
        zBack,
        'minecraft:lime_glazed_terracotta[facing=north]',
      );
    }
  }

  pushFill(
    p3,
    p3Title,
    'Lime Glazed Roof Ridge',
    'Crown the dark prismarine roof peak with a vibrant lime glazed ridge.',
    0,
    peakY,
    zBack - 1,
    0,
    peakY,
    zFront + 1,
    'minecraft:lime_glazed_terracotta[facing=south]',
  );
  pushSet(
    p3,
    p3Title,
    'Front Roof Gold Finial',
    'Top the front gable apex with a shining gold block finial.',
    0,
    peakY + 1,
    zFront + 1,
    'minecraft:gold_block',
  );
  pushSet(
    p3,
    p3Title,
    'Rear Roof Gold Finial',
    'Top the rear gable apex with a matching gold block finial.',
    0,
    peakY + 1,
    zBack - 1,
    'minecraft:gold_block',
  );

  // Dual-Wood Wing Rooftop Terraces with Quartz Coping & Nether-Brick Railings
  pushFill(
    p3,
    p3Title,
    'West Terrace Quartz Coping',
    'Edge the western rooftop terrace in bright white quartz.',
    -(totalHalfW + 1),
    deckY,
    wingZ1 - 1,
    -(mainHalfW + 1),
    deckY,
    wingZ2 + 1,
    'minecraft:quartz_block',
  );
  pushFill(
    p3,
    p3Title,
    'West Terrace Dark Oak Deck',
    'Contrast the white quartz coping with a rich dark oak terrace floor.',
    -totalHalfW,
    deckY,
    wingZ1,
    -(mainHalfW + 1),
    deckY,
    wingZ2,
    'minecraft:dark_oak_planks',
  );
  pushFill(
    p3,
    p3Title,
    'West Terrace Dark Balustrade',
    'Enclose the western terrace with a dark nether-brick balustrade.',
    -totalHalfW,
    deckY + 1,
    wingZ1,
    -(mainHalfW + 1),
    deckY + 1,
    wingZ2,
    'minecraft:nether_brick_fence',
    'outline',
  );
  pushFill(
    p3,
    p3Title,
    'East Terrace Quartz Coping',
    'Edge the eastern rooftop terrace in bright white quartz.',
    mainHalfW + 1,
    deckY,
    wingZ1 - 1,
    totalHalfW + 1,
    deckY,
    wingZ2 + 1,
    'minecraft:quartz_block',
  );
  pushFill(
    p3,
    p3Title,
    'East Terrace Oak Deck',
    'Pair warm honey oak planks inside the eastern quartz coping.',
    mainHalfW + 1,
    deckY,
    wingZ1,
    totalHalfW,
    deckY,
    wingZ2,
    'minecraft:oak_planks',
  );
  pushFill(
    p3,
    p3Title,
    'East Terrace Dark Balustrade',
    'Enclose the eastern terrace with a dark nether-brick balustrade.',
    mainHalfW + 1,
    deckY + 1,
    wingZ1,
    totalHalfW,
    deckY + 1,
    wingZ2,
    'minecraft:nether_brick_fence',
    'outline',
  );
  pushSet(
    p3,
    p3Title,
    'West Terrace Soul Lantern',
    'Accent the dark western terrace corner with a cyan soul lantern.',
    -totalHalfW,
    deckY + 2,
    wingZ2,
    'minecraft:soul_lantern',
  );
  pushSet(
    p3,
    p3Title,
    'East Terrace Warm Lantern',
    'Contrast the eastern terrace corner with a warm amber lantern.',
    totalHalfW,
    deckY + 2,
    wingZ2,
    'minecraft:lantern',
  );

  // Twin Brick Chimneys with Lime Glazed Collars & Copper Caps
  const chimZ = Math.round((wingZ1 + wingZ2) / 2);
  for (const [cLabel, cx1, cx2, flueX] of [
    ['West', -(totalHalfW + 1), -totalHalfW, -totalHalfW],
    ['East', totalHalfW, totalHalfW + 1, totalHalfW],
  ] as const) {
    pushFill(
      p3,
      p3Title,
      `${cLabel} Red Brick Chimney`,
      'Raise a warm red brick chimney shaft along the outer wing.',
      cx1,
      1,
      chimZ - 1,
      cx2,
      upperWallTop,
      chimZ + 1,
      'minecraft:bricks',
    );
    pushFill(
      p3,
      p3Title,
      `${cLabel} Chimney Lime Collar`,
      'Wrap the brick chimney crown in a vibrant lime glazed terracotta band.',
      cx1,
      upperWallTop + 1,
      chimZ - 1,
      cx2,
      upperWallTop + 1,
      chimZ + 1,
      'minecraft:lime_glazed_terracotta',
    );
    pushFill(
      p3,
      p3Title,
      `${cLabel} Chimney Copper Cap`,
      'Finish the chimney shaft with burnished copper blocks.',
      cx1,
      upperWallTop + 2,
      chimZ - 1,
      cx2,
      upperWallTop + 2,
      chimZ + 1,
      'minecraft:copper_block',
    );
    pushSet(
      p3,
      p3Title,
      `${cLabel} Chimney Flue Smoke`,
      'Top the copper chimney cap with a smoking hearth campfire.',
      flueX,
      upperWallTop + 3,
      chimZ,
      'minecraft:campfire',
    );
  }

  // ============================================================================
  // PHASE 4: Checkerboard Ballroom, Imperial Staircase & Contrast Rooms
  // ============================================================================
  const p4 = 'mansion-interior';
  const p4Title = '04. Checkerboard Interiors & Staircase';

  // Doorways & Wing Archways
  pushFill(
    p4,
    p4Title,
    'Grand Mansion Entrance',
    'Carve the double-height entrance doorway from the front portico.',
    -1,
    2,
    zFront,
    1,
    5,
    zFront,
    'minecraft:air',
  );
  pushFill(
    p4,
    p4Title,
    'Upper Portico Balcony Door',
    'Open the second-story doorway onto the front portico balcony.',
    -1,
    deckY + 1,
    zFront,
    1,
    deckY + 3,
    zFront,
    'minecraft:air',
  );
  pushFill(
    p4,
    p4Title,
    'West Parlor Archway',
    'Open an interior archway connecting the white hall to the dark parlor wing.',
    -mainHalfW,
    2,
    chimZ - 1,
    -mainHalfW,
    4,
    chimZ + 1,
    'minecraft:air',
  );
  pushFill(
    p4,
    p4Title,
    'East Library Archway',
    'Open an interior archway connecting the white hall to the library wing.',
    mainHalfW,
    2,
    chimZ - 1,
    mainHalfW,
    4,
    chimZ + 1,
    'minecraft:air',
  );

  // Second-Floor Hall Gallery & Wing Terrace Doors
  pushFill(
    p4,
    p4Title,
    'Second-Story Dark Oak Gallery Border',
    'Frame the upper gallery deck with dark oak planks.',
    -(mainHalfW - 1),
    deckY,
    zBack + 1,
    mainHalfW - 1,
    deckY,
    zFront - 1,
    'minecraft:dark_oak_planks',
  );
  pushFill(
    p4,
    p4Title,
    'Second-Story Oak Gallery Center',
    'Contrast the dark oak border with warm oak planks inside.',
    -(mainHalfW - 2),
    deckY,
    zBack + 2,
    mainHalfW - 2,
    deckY,
    zFront - 2,
    'minecraft:oak_planks',
  );
  pushFill(
    p4,
    p4Title,
    'West Balcony Terrace Door',
    'Open the second-floor doorway onto the western rooftop terrace.',
    -(mainHalfW + 1),
    deckY + 1,
    chimZ - 1,
    -mainHalfW,
    deckY + 3,
    chimZ + 1,
    'minecraft:air',
  );
  pushFill(
    p4,
    p4Title,
    'East Balcony Terrace Door',
    'Open the second-floor doorway onto the eastern rooftop terrace.',
    mainHalfW,
    deckY + 1,
    chimZ - 1,
    mainHalfW + 1,
    deckY + 3,
    chimZ + 1,
    'minecraft:air',
  );

  // High-Contrast Ballroom Floor: Blackstone + Quartz + Lime Glazed + Dual Carpet
  pushFill(
    p4,
    p4Title,
    'Ballroom Blackstone Border',
    'Inlay a polished blackstone frame around the ground-floor ballroom.',
    -(mainHalfW - 1),
    1,
    zBack + 1,
    mainHalfW - 1,
    1,
    zFront - 1,
    'minecraft:polished_blackstone_bricks',
    'outline',
  );
  pushFill(
    p4,
    p4Title,
    'Ballroom Quartz Floor Field',
    'Pave the grand ballroom in gleaming white quartz contrasting the border.',
    -(mainHalfW - 2),
    1,
    zBack + 2,
    mainHalfW - 2,
    1,
    zFront - 2,
    'minecraft:quartz_block',
  );
  pushFill(
    p4,
    p4Title,
    'Lime Glazed Ballroom Mosaic Ring',
    'Set a symmetrical lime glazed terracotta mosaic ring into the quartz floor.',
    -3,
    1,
    -5,
    3,
    1,
    -1,
    'minecraft:lime_glazed_terracotta[facing=east]',
    'outline',
  );
  pushFill(
    p4,
    p4Title,
    'Blackstone Center Medallion',
    'Contrast the lime glazed mosaic ring with a dark blackstone centerpiece.',
    -2,
    1,
    -4,
    2,
    1,
    -2,
    'minecraft:polished_blackstone_bricks',
  );
  pushFill(
    p4,
    p4Title,
    'Crimson & Lime Entry Runner',
    'Lay a vibrant lime carpet runner bordered by red carpet accents.',
    -1,
    2,
    zBack + 3,
    1,
    2,
    zFront - 1,
    'minecraft:lime_carpet',
  );
  pushSet(
    p4,
    p4Title,
    'Foyer Red Carpet Accent',
    'Place a contrasting crimson focal square in the center of the runner.',
    0,
    2,
    -3,
    'minecraft:red_carpet',
  );

  // Contrasting Wing Floors: Warm Acacia Parlor vs Deep Dark-Oak Library
  pushFill(
    p4,
    p4Title,
    'West Parlor Acacia Floor',
    'Finish the dark-walled western parlor in contrasting warm acacia planks.',
    -(totalHalfW - 1),
    1,
    wingZ1 + 1,
    -(mainHalfW + 1),
    1,
    wingZ2 - 1,
    'minecraft:acacia_planks',
  );
  pushFill(
    p4,
    p4Title,
    'East Library Dark Oak Floor',
    'Finish the eastern library wing in rich dark oak planks.',
    mainHalfW + 1,
    1,
    wingZ1 + 1,
    totalHalfW - 1,
    1,
    wingZ2 - 1,
    'minecraft:dark_oak_planks',
  );

  // Imperial Staircase (Dark Oak Stairs + Quartz Stringer + Iron Banister + Gold Newel)
  pushFill(
    p4,
    p4Title,
    'Open Stairwell Gallery Void',
    'Cut the stairwell opening through the second-story floor.',
    2,
    deckY,
    -6,
    3,
    deckY,
    -1,
    'minecraft:air',
  );
  for (let s = 0; s < 6; s++) {
    pushFill(
      p4,
      p4Title,
      `Imperial Staircase (Step ${s + 1})`,
      'Climb toward the gallery on dark oak stairs.',
      2,
      2 + s,
      -1 - s,
      3,
      2 + s,
      -1 - s,
      'minecraft:dark_oak_stairs[facing=north]',
    );
  }
  pushFill(
    p4,
    p4Title,
    'Stairwell Iron Banister',
    'Guard the upper stairwell edge with dark iron bars.',
    1,
    deckY + 1,
    -6,
    1,
    deckY + 1,
    -1,
    'minecraft:iron_bars',
  );
  pushSet(
    p4,
    p4Title,
    'Stairwell Gold Newel',
    'Accent the gallery stair post with a burnished gold finial.',
    1,
    deckY + 2,
    -1,
    'minecraft:gold_block',
  );

  // West Parlor Brick-and-Copper Hearth & East Library Bookshelves + Blue-Ice Planters
  pushSet(
    p4,
    p4Title,
    'Parlor Hearth Campfire',
    'Light a cozy hearth inside the western brick fireplace.',
    -(totalHalfW - 1),
    2,
    chimZ,
    'minecraft:campfire',
  );
  pushSet(
    p4,
    p4Title,
    'Parlor Iron Hearth Grate',
    'Set wrought iron bars over the crackling parlor fire.',
    -(totalHalfW - 1),
    3,
    chimZ,
    'minecraft:iron_bars',
  );
  pushSet(
    p4,
    p4Title,
    'Parlor Copper Mantel',
    'Crown the hearth with a warm metallic copper mantel.',
    -(totalHalfW - 1),
    4,
    chimZ,
    'minecraft:copper_block',
  );
  pushFill(
    p4,
    p4Title,
    'East Library Bookshelf Wall',
    'Line the eastern wing with tall manor bookshelves.',
    totalHalfW - 1,
    2,
    wingZ1 + 1,
    totalHalfW - 1,
    4,
    wingZ2 - 1,
    'minecraft:bookshelf',
  );
  pushSet(
    p4,
    p4Title,
    'Conservatory Lime Planter',
    'Accent the library hearth corner with a lime glazed terracotta pedestal.',
    totalHalfW - 1,
    2,
    chimZ,
    'minecraft:lime_glazed_terracotta',
  );
  pushSet(
    p4,
    p4Title,
    'Conservatory Blue Ice Block',
    'Pair a glowing blue ice accent atop the lime glazed pedestal.',
    totalHalfW - 1,
    3,
    chimZ,
    'minecraft:blue_ice',
  );
  pushSet(
    p4,
    p4Title,
    'Conservatory Soul Lantern',
    'Set a cyan soul lantern atop the blue ice block in the library alcove.',
    totalHalfW - 1,
    4,
    chimZ,
    'minecraft:soul_lantern',
  );

  // Vaulted Hall Chandelier (Iron Rod + Gold Ring + Dual Lanterns)
  pushFill(
    p4,
    p4Title,
    'Chandelier Iron Drop Rod',
    'Suspend a dark iron chandelier chain from the lime glazed roof ridge.',
    0,
    upperWallTop,
    -3,
    0,
    peakY - 1,
    -3,
    'minecraft:iron_bars',
  );
  pushSet(
    p4,
    p4Title,
    'Chandelier Gold Hub',
    'Anchor the vaulted chandelier with a gleaming gold hub.',
    0,
    upperWallTop - 1,
    -3,
    'minecraft:gold_block',
  );
  pushSet(
    p4,
    p4Title,
    'Upper Hall Chandelier Lantern',
    'Hang a warm brass lantern beneath the gold chandelier hub.',
    0,
    upperWallTop - 2,
    -3,
    'minecraft:lantern[hanging=true]',
  );
  pushSet(
    p4,
    p4Title,
    'Foyer Entry Lantern',
    'Hang a warm entrance lantern over the ground foyer runner.',
    0,
    deckY - 1,
    0,
    'minecraft:lantern[hanging=true]',
  );

  // ============================================================================
  // PHASE 5: Contrast Driveway, Deepslate-Iron Wall & Copper Pavilion
  // ============================================================================
  const p5 = 'mansion-grounds';
  const p5Title = '05. Contrast Courtyard, Gate & Pavilion';

  pushFill(
    p5,
    p5Title,
    'Quartz Driveway Curbs',
    'Frame the front estate driveway with crisp white quartz curbs.',
    -2,
    0,
    zFront + 6,
    2,
    0,
    yardR - 1,
    'minecraft:quartz_block',
  );
  pushFill(
    p5,
    p5Title,
    'Blackstone Driveway Center',
    'Pave the driveway center in contrasting polished blackstone bricks.',
    -1,
    0,
    zFront + 6,
    1,
    0,
    yardR - 1,
    'minecraft:polished_blackstone_bricks',
  );
  for (let dz = zFront + 7; dz <= yardR - 2; dz += 3) {
    pushSet(
      p5,
      p5Title,
      `Driveway Lime Medallion (${dz})`,
      'Inlay vibrant lime glazed stepping accents down the blackstone drive.',
      0,
      0,
      dz,
      'minecraft:lime_glazed_terracotta[facing=south]',
    );
  }

  pushFill(
    p5,
    p5Title,
    'Estate Deepslate Perimeter Wall',
    'Enclose the estate grounds with a dark deepslate brick dwarf wall.',
    -(yardR - 2),
    1,
    -(yardR - 2),
    yardR - 2,
    1,
    yardR - 2,
    'minecraft:deepslate_bricks',
    'outline',
  );
  pushFill(
    p5,
    p5Title,
    'Estate Wrought-Iron Crest',
    'Top the deepslate boundary wall with dark iron bars.',
    -(yardR - 2),
    2,
    -(yardR - 2),
    yardR - 2,
    2,
    yardR - 2,
    'minecraft:iron_bars',
    'outline',
  );
  pushFill(
    p5,
    p5Title,
    'Open Estate Carriage Gate',
    'Clear the wide front carriage entrance through the perimeter wall.',
    -2,
    1,
    yardR - 2,
    2,
    2,
    yardR - 2,
    'minecraft:air',
  );
  for (const [gx, gLabel] of [
    [-3, 'West'],
    [3, 'East'],
  ] as const) {
    pushFill(
      p5,
      p5Title,
      `${gLabel} Quartz Gate Pier`,
      'Raise white quartz gate piers contrasting against the iron perimeter.',
      gx,
      1,
      yardR - 2,
      gx,
      3,
      yardR - 2,
      'minecraft:quartz_pillar',
    );
    pushSet(
      p5,
      p5Title,
      `${gLabel} Gate Gold Cap`,
      'Crown each quartz gate pier with a gleaming gold block.',
      gx,
      4,
      yardR - 2,
      'minecraft:gold_block',
    );
    pushSet(
      p5,
      p5Title,
      `${gLabel} Gate Lantern`,
      'Light the manor entrance atop the gold-capped gate piers.',
      gx,
      5,
      yardR - 2,
      'minecraft:lantern',
    );
  }

  // East Copper-and-Prismarine Garden Pavilion over Lime & Quartz Terrace
  const gzX = Math.min(yardR - 5, totalHalfW - 1);
  const gzZ = zFront + 8;
  pushFill(
    p5,
    p5Title,
    'Pavilion Quartz Terrace',
    'Build a bright white quartz base for the eastern garden pavilion.',
    gzX - 2,
    0,
    gzZ - 2,
    gzX + 2,
    0,
    gzZ + 2,
    'minecraft:quartz_block',
  );
  pushFill(
    p5,
    p5Title,
    'Pavilion Lime Glazed Inlay',
    'Inlay a patterned lime glazed terracotta mosaic across the pavilion floor.',
    gzX - 1,
    0,
    gzZ - 1,
    gzX + 1,
    0,
    gzZ + 1,
    'minecraft:lime_glazed_terracotta[facing=north]',
  );
  for (const [px, pz, label] of [
    [gzX - 2, gzZ - 2, 'NW'],
    [gzX + 2, gzZ - 2, 'NE'],
    [gzX - 2, gzZ + 2, 'SW'],
    [gzX + 2, gzZ + 2, 'SE'],
  ] as const) {
    pushFill(
      p5,
      p5Title,
      `Pavilion ${label} Quartz Post`,
      'Raise fluted white quartz columns at the four pavilion corners.',
      px,
      1,
      pz,
      px,
      3,
      pz,
      'minecraft:quartz_pillar',
    );
  }
  pushFill(
    p5,
    p5Title,
    'Pavilion Copper Eave Frame',
    'Frame the pavilion canopy in warm metallic copper blocks.',
    gzX - 2,
    4,
    gzZ - 2,
    gzX + 2,
    4,
    gzZ + 2,
    'minecraft:copper_block',
  );
  pushFill(
    p5,
    p5Title,
    'Pavilion Prismarine Crown',
    'Contrast the copper eaves with a deep teal dark prismarine cap.',
    gzX - 1,
    5,
    gzZ - 1,
    gzX + 1,
    5,
    gzZ + 1,
    'minecraft:dark_prismarine',
  );
  pushSet(
    p5,
    p5Title,
    'Pavilion Soul Lantern',
    'Suspend a glowing cyan soul lantern beneath the copper roof.',
    gzX,
    3,
    gzZ,
    'minecraft:soul_lantern[hanging=true]',
  );

  // Rear Estate Oak Trees
  for (const [tLabel, tx, tz] of [
    ['West Estate Oak', -(yardR - 5), -(yardR - 5)],
    ['East Estate Oak', yardR - 5, -(yardR - 5)],
  ] as const) {
    pushFill(
      p5,
      p5Title,
      `${tLabel} Trunk`,
      'Grow a mature oak trunk in the rear manor gardens.',
      tx,
      1,
      tz,
      tx,
      4,
      tz,
      'minecraft:oak_log',
    );
    pushFill(
      p5,
      p5Title,
      `${tLabel} Canopy`,
      'Crown the oak tree with persistent non-decaying foliage.',
      tx - 2,
      4,
      tz - 2,
      tx + 2,
      5,
      tz + 2,
      'minecraft:oak_leaves[persistent=true]',
    );
    pushFill(
      p5,
      p5Title,
      `${tLabel} Top`,
      'Shape the rounded top of the estate oak canopy.',
      tx - 1,
      6,
      tz - 1,
      tx + 1,
      6,
      tz + 1,
      'minecraft:oak_leaves[persistent=true]',
    );
  }

  const totalVolumeOps = steps.reduce((acc, s) => acc + s.volume, 0);

  return {
    theme,
    size,
    steps,
    aheadOffsetZ: yardR + 2,
    totalVolumeOps,
  };
}

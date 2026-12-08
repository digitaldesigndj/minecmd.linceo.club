import {
  CanonicalBlock,
  CoordinateMode,
  MinecraftEdition,
  OriginCoords,
  PlacementAnchor,
  formatCommandForExport,
} from './minecraftCommands';

export type CastleThemeId = 'medieval' | 'blackstone' | 'desert' | 'deepslate';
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

export function generateMcfunctionScript(
  blueprint: CastleBlueprint,
  options: {
    edition: MinecraftEdition;
    coordMode: CoordinateMode;
    origin: OriginCoords;
    anchor: PlacementAnchor;
  },
): string {
  const lines: string[] = [
    `# BastionCraft Castle Script — ${blueprint.theme.name} (${blueprint.size.label})`,
    `# Target: ${options.edition === 'java' ? 'Minecraft Java Edition 26.3 (Data Pack Format 121.0)' : 'Bedrock Edition 26.x / 1.21+'}`,
    `# Total Commands: ${blueprint.steps.length}`,
    `# Tip: Stand at your desired origin and run /function bastion:build_castle`,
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

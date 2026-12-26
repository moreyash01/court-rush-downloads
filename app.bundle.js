(function (root, factory) {
const api = factory();
if (typeof module === 'object' && module.exports) {
module.exports = api;
}
root.TennisRace = root.TennisRace || {};
Object.assign(root.TennisRace, api);
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';
const COMPUTER_NAME_POOL = [
'AceBot',
'SpinKing',
'VolleyFox',
'SmashPro',
'TopSpin',
'DeuceRex',
'RallyJet',
'DropShot',
'LobStar',
'NetHawk',
'CourtAce',
'Baseline',
'ServeBot',
'SliceKid',
'MatchPt',
'TurfDash',
'FastBreak',
'ClayWolf',
'HardHit',
'BreakPt',
'SwiftFoot',
'CrossCrt',
'Backhand',
'Forehand',
'TieBreak',
'TurboAce',
'FuzzyBall',
'SpeedNet',
'ApexServe',
'RallyCat',
'ChipShot',
'RocketAce',
'CourtFlash',
'ZippyBot',
'SmashNova',
'NetNinja',
'ServeStorm',
'SpinHawk',
'BallBlitz',
'AceViper',
];
function createRng(seed) {
let state = (Number(seed) || 1) >>> 0;
if (state === 0) state = 0x6d2b79f5;
return function nextRandom() {
state = (state + 0x6d2b79f5) | 0;
let t = Math.imul(state ^ (state >>> 15), 1 | state);
t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
}
function randInt(rng, minInclusive, maxInclusive) {
return Math.floor(rng() * (maxInclusive - minInclusive + 1)) + minInclusive;
}
function pickOne(rng, items) {
return items[Math.floor(rng() * items.length)];
}
function shuffleCopy(rng, items) {
const arr = items.slice();
for (let i = arr.length - 1; i > 0; i--) {
const j = Math.floor(rng() * (i + 1));
const tmp = arr[i];
arr[i] = arr[j];
arr[j] = tmp;
}
return arr;
}
function assignComputerPlayers(rng) {
const shuffled = shuffleCopy(rng || Math.random, COMPUTER_NAME_POOL);
return [1, 2, 3].map((slotNumber, idx) => ({
id: slotNumber,
slotNumber,
slotLabel: `Computer ${slotNumber}`,
shortTag: `C${slotNumber}`,
name: shuffled[idx],
}));
}
return {
COMPUTER_NAME_POOL,
createRng,
randInt,
pickOne,
shuffleCopy,
assignComputerPlayers,
};
});;
(function (root, factory) {
const namesApi =
typeof require === 'function' && typeof module === 'object' && module.exports
? require('./names.js')
: root.TennisRace;
const api = factory(namesApi);
if (typeof module === 'object' && module.exports) {
module.exports = api;
}
root.TennisRace = root.TennisRace || {};
Object.assign(root.TennisRace, api);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (namesApi) {
'use strict';
const { createRng, randInt, pickOne } = namesApi;
const THEMES = ['forest', 'beach', 'desert', 'ice', 'fire'];
const ALL_THEMES = ['forest', 'beach', 'desert', 'ice', 'fire', 'underwater', 'sky', 'land', 'mountain'];
const STAGE_SHAPES = ['rect', 'octagon', 'oval', 'hourglass', 'staggered'];
const BRIDGE_STYLES = ['ladder', 'boat', 'leaves', 'brick'];
const BRIDGE_PATH_SHAPES = ['straight', 'curve', 'wave', 'zigzag'];
const THEME_LABELS = {
forest: 'Forest Woods',
beach: 'Sunny Beach',
desert: 'Golden Desert',
ice: 'Frozen Ice',
fire: 'Volcanic Fire',
underwater: 'Underwater Reef',
sky: 'Sky Clouds',
land: 'Open Land',
mountain: 'High Mountain',
};
const ROUTE_TITLES = {
forest: ['Timber Clearing', 'Pine Canopy', 'Mossy Baseline', 'Woodland Trail', 'Fern Valley', 'Oak Glade'],
beach: ['Lagoon Shore', 'Palm Boardwalk', 'Coral Cove', 'Surfside Sprint', 'Tidewater Run', 'Golden Sands'],
desert: ['Saguaro Ridge', 'Red Canyon', 'Mirage Dunes', 'Sandstone Pass', 'Sunburst Oasis', 'Mesa Alley'],
ice: ['Glacier Split', 'Frostbite Gap', 'Aurora Rink', 'Permafrost Pass', 'Crystal Ridge', 'Blizzard Curve'],
fire: ['Magma Crossing', 'Obsidian Rim', 'Ember Gorge', 'Caldera Blitz', 'Volcanic Core', 'Inferno Ridge'],
underwater: ['Sunlit Reef', 'Kelp Trench', 'Coral Garden', 'Pearl Lagoon', 'Abyssal Drift', 'Trench Finale'],
sky: ['Cloud Bank', 'Sunbeam Drift', 'Windy Spire', 'Horizon Deck', 'Storm Front', 'Thunder Peak'],
land: ['Meadow Turf', 'Prairie Run', 'Autumn Grove', 'Valley Field', 'Canyon Step', 'Royal Plains'],
mountain: ['Foothill Pass', 'Timber Ridge', 'Mist Cliff', 'Alpine Wall', 'Granite Bend', 'Summit Peak'],
};
const CHAPTER_PREFIXES = ['Turbo', 'Echo', 'Storm', 'Solar', 'Crystal', 'Crimson', 'Mystic', 'Azure', 'Grand', 'Hyper'];
const CHAPTER_NOUNS = ['Reef', 'Skyline', 'Highlands', 'Summit', 'Horizon', 'Canyon', 'Odyssey', 'Circuit', 'Gauntlet', 'Arena'];
const ROUTE_MODIFIERS = [
{ id: 'standard', label: 'Balanced Lanes' },
{ id: 'sprint', label: 'Turbo Service' },
{ id: 'gauntlet', label: 'Hazard Sweepers' },
{ id: 'goldrush', label: 'Golden Balls 2x' },
{ id: 'magnetrush', label: 'Magnet Fever' },
];
function getChapterInfo(chapterNumber, seed) {
const ch = Math.max(1, Math.floor(chapterNumber || 1));
if (ch === 1) {
return {
chapterNumber: 1,
name: 'Elemental Realms',
tagline: 'Forest → Beach → Desert → Ice → Fire',
tierThemes: ['forest', 'beach', 'desert', 'ice', 'fire'],
mirrorMap: false,
};
}
if (ch === 2) {
return {
chapterNumber: 2,
name: 'Underwater World',
tagline: 'Deep reef to abyssal vents (Tiers 1–5)',
tierThemes: ['underwater', 'underwater', 'underwater', 'underwater', 'underwater'],
mirrorMap: false,
};
}
if (ch === 3) {
return {
chapterNumber: 3,
name: 'Sky Citadel',
tagline: 'Soaring cloud courts (Tiers 1–5)',
tierThemes: ['sky', 'sky', 'sky', 'sky', 'sky'],
mirrorMap: true,
};
}
if (ch === 4) {
return {
chapterNumber: 4,
name: 'Land Frontier',
tagline: 'Meadows, groves & grand arenas (Tiers 1–5)',
tierThemes: ['land', 'land', 'land', 'land', 'land'],
mirrorMap: false,
};
}
if (ch === 5) {
return {
chapterNumber: 5,
name: 'Mountain Peaks',
tagline: 'Foothills to summit walls (Tiers 1–5)',
tierThemes: ['mountain', 'mountain', 'mountain', 'mountain', 'mountain'],
mirrorMap: true,
};
}
const rng = createRng((Number(seed) || 1) + ch * 7919);
const prefix = pickOne(rng, CHAPTER_PREFIXES);
const noun = pickOne(rng, CHAPTER_NOUNS);
const monoWorld = rng() < 0.45;
const rotatedStart = (ch - 1) % ALL_THEMES.length;
const tierThemes = monoWorld
? Array(5).fill(ALL_THEMES[rotatedStart])
: [0, 1, 2, 3, 4].map((i) => ALL_THEMES[(rotatedStart + i) % ALL_THEMES.length]);
return {
chapterNumber: ch,
name: `${prefix} ${noun}`,
tagline: `Infinite rotated chapter · ${monoWorld ? THEME_LABELS[tierThemes[0]] : 'Mixed Realms'}`,
tierThemes,
mirrorMap: rng() < 0.5,
};
}
function getTierTheme(tierIndex) {
const idx = Math.max(0, Math.floor(tierIndex || 0));
return THEMES[idx % THEMES.length];
}
function getTierChallengeLabel(tierIndex) {
if (tierIndex <= 1) return 'Easy';
if (tierIndex === 2) return 'Moderate';
if (tierIndex === 3) return 'Difficult';
if (tierIndex === 4) return 'Very Difficult';
return `Endless Lv.${tierIndex + 1}`;
}
function getZoneXBoundsAtY(zone, y) {
const spanY = Math.max(1, zone.yBottom - zone.yTop);
const t = Math.max(0, Math.min(1, (y - zone.yTop) / spanY));
const baseHalf = (zone.xMax - zone.xMin) * 0.5;
const cx = (zone.xMin + zone.xMax) * 0.5;
let shift = 0;
let half = baseHalf;
if (zone.shape === 'octagon') {
const bevel = 0.24;
if (t < bevel) {
half = baseHalf * (0.68 + 0.32 * (t / bevel));
} else if (t > 1 - bevel) {
half = baseHalf * (0.68 + 0.32 * ((1 - t) / bevel));
}
} else if (zone.shape === 'oval') {
const u = (t - 0.5) * 2;
const scale = Math.max(0.62, Math.sqrt(Math.max(0, 1 - u * u * 0.62)));
half = baseHalf * scale;
} else if (zone.shape === 'hourglass') {
const pinch = Math.abs(t - 0.5) * 2;
const scale = 0.58 + 0.42 * Math.pow(pinch, 1.35);
half = baseHalf * scale;
} else if (zone.shape === 'staggered') {
const dir = zone.staggerDir || 1;
shift = Math.sin((t - 0.5) * Math.PI) * 42 * dir;
half = baseHalf * 0.86;
}
return {
xMin: cx + shift - half,
xMax: cx + shift + half,
};
}
function getBridgeCenterXAtY(bridge, y) {
const span = Math.max(1, bridge.yBottom - bridge.yTop);
const t = Math.max(0, Math.min(1, (bridge.yBottom - y) / span));
const amp = bridge.curveAmp || 0;
if (bridge.pathShape === 'curve') {
return bridge.x + Math.sin(t * Math.PI) * amp;
}
if (bridge.pathShape === 'wave') {
return bridge.x + Math.sin(t * Math.PI * 2) * amp * 0.78;
}
if (bridge.pathShape === 'zigzag') {
const phase = t * 2;
const tri =
phase < 1
? phase < 0.5
? phase * 2
: 2 - phase * 2
: -(phase - 1 < 0.5 ? (phase - 1) * 2 : 2 - (phase - 1) * 2);
return bridge.x + tri * amp * 0.88;
}
return bridge.x;
}
function generateRouteMap(seed, startTierOffset, chapterNumber) {
const chNum = Math.max(1, Math.floor(chapterNumber || 1));
const offset = Math.max(0, Math.floor(startTierOffset || 0));
const chapterInfo = getChapterInfo(chNum, seed);
const rng = createRng((Number(seed) || 1) + chNum * 131);
const tierCounts = [1, 2, 3, 2, 1];
const tiers = [];
const entryTitle =
chNum === 1 && offset === 0
? 'Opening Court'
: `Ch.${chNum} Gate`;
const finalTitle =
chNum === 1 && offset === 0
? 'Grand Slam Final'
: `Ch.${chNum} Finale`;
const usedTitles = new Set([entryTitle, finalTitle]);
const idPrefix = chNum === 1 ? '' : `c${chNum}-`;
for (let localT = 0; localT < tierCounts.length; localT++) {
const tierIndex = offset + localT;
const theme = chapterInfo.tierThemes[localT] || getTierTheme(tierIndex);
const count = tierCounts[localT];
const nodes = [];
for (let i = 0; i < count; i++) {
let title;
if (localT === 0) {
title = entryTitle;
} else if (localT === tierCounts.length - 1) {
title = finalTitle;
} else {
const candidates = (ROUTE_TITLES[theme] || ROUTE_TITLES.forest).filter(
(name) => !usedTitles.has(name)
);
const fallback = ALL_THEMES.flatMap((th) => ROUTE_TITLES[th]).filter(
(name) => !usedTitles.has(name)
);
title = pickOne(rng, candidates.length > 0 ? candidates : fallback);
usedTitles.add(title);
}
const modPool =
localT <= 1
? ROUTE_MODIFIERS.filter((m) => m.id !== 'gauntlet')
: ROUTE_MODIFIERS;
const modifier = localT === 0 ? ROUTE_MODIFIERS[0] : pickOne(rng, modPool);
nodes.push({
id: `${idPrefix}t${tierIndex}-n${i}`,
chapterNumber: chNum,
chapterName: chapterInfo.name,
tierIndex,
localTierIndex: localT,
nodeIndex: i,
title,
theme,
themeLabel: THEME_LABELS[theme] || theme,
challengeLabel: getTierChallengeLabel(localT),
modifier: modifier.id,
modifierLabel: modifier.label,
mirrorMap: Boolean(chapterInfo.mirrorMap),
routeSeed: randInt(rng, 1000, 999999),
nextIds: [],
});
}
tiers.push(nodes);
}
for (let t = 0; t < tiers.length - 1; t++) {
const curr = tiers[t];
const next = tiers[t + 1];
const incoming = new Set();
for (let i = 0; i < curr.length; i++) {
const links = new Set();
if (curr.length === 1) {
for (const n of next) links.add(n.id);
} else if (next.length === 1) {
links.add(next[0].id);
} else {
const primaryIdx = Math.min(
next.length - 1,
Math.round((i / (curr.length - 1)) * (next.length - 1))
);
links.add(next[primaryIdx].id);
const altIdx = randInt(rng, 0, next.length - 1);
links.add(next[altIdx].id);
}
curr[i].nextIds = Array.from(links);
for (const id of curr[i].nextIds) incoming.add(id);
}
for (const nextNode of next) {
if (!incoming.has(nextNode.id)) {
const parent = curr[randInt(rng, 0, curr.length - 1)];
parent.nextIds.push(nextNode.id);
}
}
}
return {
seed,
chapterNumber: chNum,
chapterName: chapterInfo.name,
chapterTagline: chapterInfo.tagline,
mirrorMap: Boolean(chapterInfo.mirrorMap),
startTierOffset: offset,
tiers,
};
}
function generateLevel(options) {
const opts = options || {};
const seed = opts.seed !== undefined ? opts.seed : 1234;
const tierIndex = opts.tierIndex !== undefined ? opts.tierIndex : 0;
const difficulty = opts.difficulty || 'pro';
const modifier = opts.modifier || 'standard';
const rng = createRng(seed);
const theme = opts.theme || getTierTheme(tierIndex);
const arenaWidth = 940;
const courtMarginX = 64;
const courtXMin = courtMarginX;
const courtXMax = arenaWidth - courtMarginX;
const courtWidth = courtXMax - courtXMin;
const stageCount =
tierIndex === 0
? 2
: tierIndex === 1
? 2 + (rng() > 0.45 ? 1 : 0)
: tierIndex === 2
? 3
: 4;
const zoneHeight = 395;
const finishZoneHeight = 220;
const gapHeight = tierIndex <= 2 ? 230 : 255;
const totalHeight =
finishZoneHeight + stageCount * (zoneHeight + gapHeight) + 140;
const zones = [];
let cursorYBottom = totalHeight - 70;
const shapeChoices = STAGE_SHAPES.slice();
for (let i = shapeChoices.length - 1; i > 0; i--) {
const j = Math.floor(rng() * (i + 1));
const tmp = shapeChoices[i];
shapeChoices[i] = shapeChoices[j];
shapeChoices[j] = tmp;
}
for (let z = 0; z < stageCount; z++) {
const yBottom = cursorYBottom;
const yTop = yBottom - zoneHeight;
const isHubIsland = stageCount >= 3 && z > 0 && z % 2 === 1 && rng() < 0.55;
const inset = z === 0 ? 0 : isHubIsland ? randInt(rng, 42, 74) : randInt(rng, 4, 28);
const shape =
z === 0
? rng() < 0.55
? 'rect'
: 'octagon'
: shapeChoices[(z + tierIndex) % shapeChoices.length];
zones.push({
index: z,
kind: z === 0 ? 'start' : isHubIsland ? 'island' : 'stage',
shape,
staggerDir: rng() < 0.5 ? 1 : -1,
xMin: courtXMin + inset,
xMax: courtXMax - inset,
yTop,
yBottom,
width: courtWidth - inset * 2,
height: zoneHeight,
});
cursorYBottom = yTop - gapHeight;
}
const finishZone = {
index: stageCount,
kind: 'finish',
shape: tierIndex >= 3 ? 'octagon' : 'rect',
staggerDir: 1,
xMin: courtXMin + 70,
xMax: courtXMax - 70,
yTop: cursorYBottom - finishZoneHeight,
yBottom: cursorYBottom,
width: courtWidth - 140,
height: finishZoneHeight,
};
zones.push(finishZone);
const bridges = [];
let nextBridgeId = 0;
for (let g = 0; g < stageCount; g++) {
const lowerZone = zones[g];
const upperZone = zones[g + 1];
const lowerBounds = getZoneXBoundsAtY(lowerZone, lowerZone.yTop);
const upperBounds = getZoneXBoundsAtY(upperZone, upperZone.yBottom);
const overlapXMin = Math.max(lowerBounds.xMin, upperBounds.xMin) + 52;
const overlapXMax = Math.min(lowerBounds.xMax, upperBounds.xMax) - 52;
const spanX = Math.max(120, overlapXMax - overlapXMin);
const bridgeCount = rng() < 0.6 || g > 0 ? 3 : 2;
const baseSlots =
tierIndex === 0
? 4 + Math.min(1, g)
: tierIndex === 1
? 5 + Math.min(1, g)
: tierIndex === 2
? 6 + Math.min(1, g)
: tierIndex === 3
? 7 + Math.min(2, g)
: Math.min(10, 8 + Math.min(2, g));
const bridgeWidth = bridgeCount === 3 ? (tierIndex >= 3 ? 62 : 68) : 76;
const style = pickOne(rng, ['balanced', 'express-center', 'shifted']);
for (let b = 0; b < bridgeCount; b++) {
const fraction =
bridgeCount === 2
? b === 0
? 0.22 + rng() * 0.1
: 0.68 + rng() * 0.1
: b === 0
? 0.12 + rng() * 0.08
: b === 1
? 0.46 + rng() * 0.08
: 0.8 + rng() * 0.08;
const centerX = Math.round(overlapXMin + spanX * fraction);
let slotCount = baseSlots;
let routeTag = 'Standard';
if (style === 'express-center' && bridgeCount === 3 && b === 1) {
slotCount = Math.max(3, baseSlots - 2);
routeTag = 'Express';
} else if (style === 'shifted' && b === (g % bridgeCount)) {
slotCount = Math.max(4, baseSlots - 1);
routeTag = 'Shortcut';
} else if (b === 0) {
routeTag = 'Left';
} else if (b === bridgeCount - 1) {
routeTag = 'Right';
} else {
routeTag = 'Center';
}
const bridgeYBottom = lowerZone.yTop;
const bridgeYTop = upperZone.yBottom;
const slotHeight = (bridgeYBottom - bridgeYTop) / slotCount;
const bridgeVisualStyle = pickOne(rng, BRIDGE_STYLES);
const pathShape =
rng() < 0.22 ? 'straight' : pickOne(rng, BRIDGE_PATH_SHAPES);
const curveSign = (b + g) % 2 === 0 ? 1 : -1;
const maxSafeAmp = bridgeCount === 2 ? 44 : 30;
const curveAmp =
pathShape === 'straight'
? 0
: curveSign * randInt(rng, 22, maxSafeAmp);
const bridgeProto = {
id: nextBridgeId++,
gapIndex: g,
laneIndex: b,
routeTag,
style: bridgeVisualStyle,
pathShape,
curveAmp,
x: centerX,
width: bridgeWidth,
yTop: bridgeYTop,
yBottom: bridgeYBottom,
slotCount,
slots: [],
};
for (let s = 0; s < slotCount; s++) {
const slotBottom = bridgeYBottom - s * slotHeight;
const slotTop = slotBottom - slotHeight;
const slotY = (slotTop + slotBottom) * 0.5;
bridgeProto.slots.push({
index: s,
x: Math.round(getBridgeCenterXAtY(bridgeProto, slotY)),
yTop: slotTop,
yBottom: slotBottom,
y: slotY,
ownerTeam: null,
popTimer: 0,
});
}
bridges.push(bridgeProto);
}
}
const initialBalls = [];
let nextBallId = 0;
const ballsPerTeamPerZone = tierIndex <= 1 ? 6 : tierIndex === 2 ? 7 : 8;
for (let z = 0; z < stageCount; z++) {
const zone = zones[z];
const padTop = 58;
const padBottom = z === 0 ? 112 : 58;
const usableH = zone.height - padTop - padBottom;
const totalBalls = ballsPerTeamPerZone * 4;
const cols = 6;
const rows = Math.ceil(totalBalls / cols);
const cellH = usableH / rows;
const teamAssignments = [];
for (let t = 0; t < 4; t++) {
for (let k = 0; k < ballsPerTeamPerZone; k++) {
teamAssignments.push(t);
}
}
for (let i = teamAssignments.length - 1; i > 0; i--) {
const j = Math.floor(rng() * (i + 1));
const tmp = teamAssignments[i];
teamAssignments[i] = teamAssignments[j];
teamAssignments[j] = tmp;
}
for (let idx = 0; idx < totalBalls; idx++) {
const r = Math.floor(idx / cols);
const c = idx % cols;
const by = Math.round(zone.yTop + padTop + (r + 0.25 + rng() * 0.5) * cellH);
const rowBounds = getZoneXBoundsAtY(zone, by);
const padX = 44;
const rowUsableW = Math.max(80, rowBounds.xMax - rowBounds.xMin - padX * 2);
const bx = Math.round(
rowBounds.xMin + padX + ((c + 0.22 + rng() * 0.56) / cols) * rowUsableW
);
const goldChance =
modifier === 'goldrush'
? 0.26
: tierIndex <= 1
? 0.14
: 0.1;
const isGold = rng() < goldChance;
initialBalls.push({
id: nextBallId++,
zoneIndex: z,
teamIndex: teamAssignments[idx],
x: bx,
y: by,
homeX: bx,
homeY: by,
value: isGold ? 2 : 1,
isGold,
active: true,
respawnTimer: 0,
bobPhase: rng() * Math.PI * 2,
});
}
}
const boostPads = [];
if (modifier !== 'gauntlet') {
for (let z = 0; z < stageCount; z++) {
const zone = zones[z];
const padCount =
modifier === 'sprint' || tierIndex <= 1 ? 2 : 1;
for (let p = 0; p < padCount; p++) {
const py = Math.round(zone.yTop + 88 + rng() * (zone.height - 190));
const bounds = getZoneXBoundsAtY(zone, py);
const margin = 82;
const span = Math.max(40, bounds.xMax - bounds.xMin - margin * 2);
boostPads.push({
id: boostPads.length,
zoneIndex: z,
x: Math.round(bounds.xMin + margin + rng() * span),
y: py,
width: 52,
height: 74,
});
}
}
}
const magnets = [];
for (let z = 0; z < stageCount; z++) {
if (z === 0 && modifier !== 'magnetrush' && tierIndex >= 3) continue;
if (modifier !== 'magnetrush' && rng() > 0.65) continue;
const zone = zones[z];
const my = Math.round((zone.yTop + zone.yBottom) * 0.5 + (rng() - 0.5) * 80);
const bounds = getZoneXBoundsAtY(zone, my);
const span = Math.max(40, bounds.xMax - bounds.xMin - 160);
magnets.push({
id: magnets.length,
zoneIndex: z,
x: Math.round(bounds.xMin + 80 + rng() * span),
y: my,
active: true,
respawnTimer: 0,
});
}
const sweepers = [];
if (tierIndex >= 1) {
for (let z = 0; z < stageCount; z++) {
if (tierIndex === 1 && z < stageCount - 1) continue;
if (tierIndex === 2 && z === 0) continue;
if (tierIndex === 3 && z === 0 && rng() > 0.5) continue;
const zone = zones[z];
const count =
tierIndex >= 4
? z === 0
? 1
: 2
: tierIndex === 3 && z >= 2
? 2
: 1;
const baseSweeperSpeed =
tierIndex === 1
? 110
: tierIndex === 2
? 145
: tierIndex === 3
? 188
: 225;
for (let s = 0; s < count; s++) {
const yFrac =
count === 2 ? (s === 0 ? 0.34 : 0.67) : 0.44 + rng() * 0.14;
const sy = Math.round(zone.yTop + zone.height * yFrac);
const bounds = getZoneXBoundsAtY(zone, sy);
const minX = Math.round(bounds.xMin + 56);
const maxX = Math.round(bounds.xMax - 56);
const dir = (s + z) % 2 === 0 ? 1 : -1;
sweepers.push({
id: sweepers.length,
zoneIndex: z,
x: Math.round((minX + maxX) * 0.5 + (rng() - 0.5) * 120),
y: sy,
minX,
maxX,
vx: baseSweeperSpeed * dir,
width: tierIndex >= 4 ? 88 : 76,
height: 24,
});
}
}
}
const hazards = [];
const hazardTypeByTheme = {
ice: 'ice',
mountain: 'ice',
desert: 'sand',
beach: 'sand',
fire: 'lava',
forest: 'leaves',
land: 'leaves',
underwater: 'current',
sky: 'current',
};
const biomeHazardType = hazardTypeByTheme[theme] || 'leaves';
for (let z = 0; z < stageCount; z++) {
const zone = zones[z];
const hCount = tierIndex >= 3 ? 2 : 1;
for (let h = 0; h < hCount; h++) {
const hy = Math.round(zone.yTop + 88 + rng() * Math.max(20, zone.height - 176));
const bounds = getZoneXBoundsAtY(zone, hy);
const margin = 96;
const span = Math.max(24, bounds.xMax - bounds.xMin - margin * 2);
hazards.push({
id: hazards.length,
zoneIndex: z,
type: biomeHazardType,
x: Math.round(bounds.xMin + margin + rng() * span),
y: hy,
width: Math.round(88 + rng() * 24),
height: Math.round(56 + rng() * 18),
dir: rng() < 0.5 ? -1 : 1,
});
}
}
const barriers = [];
for (let z = 0; z < stageCount; z++) {
if (stageCount > 1 && z === 0) continue;
const zone = zones[z];
const by = Math.round(zone.yTop + zone.height * (0.42 + rng() * 0.2));
const bounds = getZoneXBoundsAtY(zone, by);
const center = (bounds.xMin + bounds.xMax) * 0.5;
const side = (z % 2 === 0 ? 1 : -1) * (rng() < 0.35 ? -1 : 1);
const offset = Math.min(115, Math.max(55, (bounds.xMax - bounds.xMin) * 0.22));
barriers.push({
id: barriers.length,
zoneIndex: z,
style: theme === 'ice' || theme === 'mountain' ? 'ice' : 'wood',
x: Math.round(center + side * offset),
y: by,
width: 78,
height: 20,
});
}
const jumpPads = [];
for (let z = 0; z < stageCount; z++) {
if (stageCount > 1 && z === 0 && rng() > 0.6) continue;
const zone = zones[z];
const jy = Math.round(zone.yTop + zone.height * (0.58 + rng() * 0.16));
const bounds = getZoneXBoundsAtY(zone, jy);
const margin = 100;
const span = Math.max(30, bounds.xMax - bounds.xMin - margin * 2);
jumpPads.push({
id: jumpPads.length,
zoneIndex: z,
x: Math.round(bounds.xMin + margin + rng() * span),
y: jy,
radius: 26,
cooldown: 0,
});
}
const pendulums = [];
if (tierIndex >= 2) {
for (let z = 0; z < stageCount; z++) {
if (tierIndex === 2 && z === 0) continue;
const zone = zones[z];
const py = Math.round(zone.yTop + zone.height * 0.32);
const bounds = getZoneXBoundsAtY(zone, py);
pendulums.push({
id: pendulums.length,
zoneIndex: z,
pivotX: Math.round((bounds.xMin + bounds.xMax) * 0.5),
pivotY: py,
armLen: 68,
maxAngle: 0.72,
angSpeed: tierIndex >= 4 ? 2.55 : 2.1,
phase: rng() * Math.PI * 2,
radius: 16,
tipX: Math.round((bounds.xMin + bounds.xMax) * 0.5),
tipY: py + 68,
});
}
}
const mirrorMap = Boolean(opts.mirrorMap);
const chapterNumber = Math.max(1, Math.floor(opts.chapterNumber || 1));
if (mirrorMap) {
for (const z of zones) {
if (z.shape === 'staggered') z.staggerDir = -(z.staggerDir || 1);
}
for (const b of bridges) {
b.x = Math.round(arenaWidth - b.x);
b.curveAmp = -(b.curveAmp || 0);
for (const s of b.slots) {
s.x = Math.round(getBridgeCenterXAtY(b, s.y));
}
}
for (const ball of initialBalls) {
ball.x = Math.round(arenaWidth - ball.x);
ball.homeX = ball.x;
}
for (const pad of boostPads) {
pad.x = Math.round(arenaWidth - pad.x);
}
for (const mag of magnets) {
mag.x = Math.round(arenaWidth - mag.x);
}
for (const hz of hazards) {
hz.x = Math.round(arenaWidth - hz.x);
hz.dir = -(hz.dir || 1);
}
for (const br of barriers) {
br.x = Math.round(arenaWidth - br.x);
}
for (const jp of jumpPads) {
jp.x = Math.round(arenaWidth - jp.x);
}
for (const pn of pendulums) {
pn.pivotX = Math.round(arenaWidth - pn.pivotX);
pn.tipX = pn.pivotX;
}
for (const sw of sweepers) {
const nextMin = Math.round(arenaWidth - sw.maxX);
const nextMax = Math.round(arenaWidth - sw.minX);
sw.minX = nextMin;
sw.maxX = nextMax;
sw.x = Math.round(arenaWidth - sw.x);
sw.vx = -sw.vx;
}
}
const startY = zones[0].yBottom - 44;
const finishLineY = finishZone.yBottom - 62;
const podiumX = (finishZone.xMin + finishZone.xMax) * 0.5;
const podiumY = finishZone.yTop + 78;
return {
seed,
chapterNumber,
mirrorMap,
tierIndex,
difficulty,
theme,
themeLabel: THEME_LABELS[theme] || theme,
challengeLabel: getTierChallengeLabel(tierIndex),
modifier,
arenaWidth,
totalHeight,
stageCount,
zones,
bridges,
initialBalls,
boostPads,
magnets,
hazards,
barriers,
jumpPads,
pendulums,
sweepers,
startY,
finishLineY,
podiumX,
podiumY,
};
}
function isTierCleared(routeMap, tierOffsetInMap, clearedNodeIds) {
const tier = routeMap && routeMap.tiers && routeMap.tiers[tierOffsetInMap];
if (!tier || tier.length === 0) return false;
return tier.every((node) => clearedNodeIds.has(node.id));
}
function isTierUnlocked(routeMap, tierOffsetInMap, clearedNodeIds) {
if (!routeMap || !routeMap.tiers || tierOffsetInMap < 0 || tierOffsetInMap >= routeMap.tiers.length) {
return false;
}
if (tierOffsetInMap === 0) return true;
return isTierCleared(routeMap, tierOffsetInMap - 1, clearedNodeIds);
}
function getTierProgress(routeMap, tierOffsetInMap, clearedNodeIds) {
const tier = (routeMap && routeMap.tiers && routeMap.tiers[tierOffsetInMap]) || [];
let cleared = 0;
for (let i = 0; i < tier.length; i++) {
if (clearedNodeIds.has(tier[i].id)) cleared++;
}
return {
cleared,
total: tier.length,
isCleared: tier.length > 0 && cleared === tier.length,
isUnlocked: isTierUnlocked(routeMap, tierOffsetInMap, clearedNodeIds),
};
}
function isWaveCleared(routeMap, clearedNodeIds) {
if (!routeMap || !routeMap.tiers || routeMap.tiers.length === 0) return false;
return isTierCleared(routeMap, routeMap.tiers.length - 1, clearedNodeIds) &&
routeMap.tiers.every((_, idx) => isTierCleared(routeMap, idx, clearedNodeIds));
}
function getNextPlayableNode(routeMap, clearedNodeIds) {
if (!routeMap || !routeMap.tiers) return null;
for (let t = 0; t < routeMap.tiers.length; t++) {
if (!isTierUnlocked(routeMap, t, clearedNodeIds)) return null;
const tier = routeMap.tiers[t];
for (let i = 0; i < tier.length; i++) {
if (!clearedNodeIds.has(tier[i].id)) {
return tier[i];
}
}
}
return null;
}
return {
THEMES,
ALL_THEMES,
STAGE_SHAPES,
BRIDGE_STYLES,
BRIDGE_PATH_SHAPES,
THEME_LABELS,
ROUTE_MODIFIERS,
getTierTheme,
getChapterInfo,
getTierChallengeLabel,
getZoneXBoundsAtY,
getBridgeCenterXAtY,
generateRouteMap,
generateLevel,
isTierCleared,
isTierUnlocked,
getTierProgress,
isWaveCleared,
getNextPlayableNode,
};
});;
(function (root, factory) {
const namesApi =
typeof require === 'function' && typeof module === 'object' && module.exports
? require('./names.js')
: root.TennisRace;
const levelApi =
typeof require === 'function' && typeof module === 'object' && module.exports
? require('./levelGen.js')
: root.TennisRace;
const api = factory(namesApi, levelApi);
if (typeof module === 'object' && module.exports) {
module.exports = api;
}
root.TennisRace = root.TennisRace || {};
Object.assign(root.TennisRace, api);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (namesApi, levelApi) {
'use strict';
const { createRng, assignComputerPlayers } = namesApi;
const { getZoneXBoundsAtY, getBridgeCenterXAtY } = levelApi;
const PLAYER_COLORS = ['#C8F024', '#FF5A4E', '#389BFF', '#FFA62B'];
const PLAYER_DARK_COLORS = ['#567004', '#941E16', '#114A8A', '#8F4D00'];
const SEVEN_BALL_COLORS = [
{ id: 'volt', name: 'Volt Lime', color: '#C8F024', darkColor: '#567004' },
{ id: 'pink', name: 'Hot Pink', color: '#F43F5E', darkColor: '#9F1239' },
{ id: 'cyan', name: 'Electric Cyan', color: '#06B6D4', darkColor: '#155E75' },
{ id: 'purple', name: 'Royal Purple', color: '#A855F7', darkColor: '#581C87' },
{ id: 'gold', name: 'Solar Gold', color: '#FACC15', darkColor: '#854D0E' },
{ id: 'emerald', name: 'Emerald', color: '#10B981', darkColor: '#065F46' },
{ id: 'cobalt', name: 'Deep Cobalt', color: '#3B82F6', darkColor: '#1E3A8A' },
];
const UPGRADE_DEFS = {
speed: {
key: 'speed',
name: 'Run Speed',
shortDesc: '+4% speed / lv',
maxLevel: 5,
costs: [50, 100, 175, 275, 400],
},
magnet: {
key: 'magnet',
name: 'Ball Magnet',
shortDesc: '+22px pull & +0.6s / lv',
maxLevel: 5,
costs: [50, 100, 175, 275, 400],
},
dash: {
key: 'dash',
name: 'Dash Charge',
shortDesc: 'Faster cooldown / lv',
maxLevel: 5,
costs: [60, 120, 200, 300, 425],
},
multiplier: {
key: 'multiplier',
name: 'Point Boost',
shortDesc: '+20% match pts / lv',
maxLevel: 5,
costs: [75, 150, 250, 375, 525],
},
};
function getUpgradeCost(key, currentLevel) {
const def = UPGRADE_DEFS[key];
if (!def) return null;
const lv = Math.max(0, Math.floor(Number(currentLevel) || 0));
if (lv >= def.maxLevel) return null;
return def.costs[lv];
}
function resolveTeamColors(playerColorId) {
const chosen =
SEVEN_BALL_COLORS.find((c) => c.id === playerColorId) || SEVEN_BALL_COLORS[0];
const teamColors = [chosen.color, PLAYER_COLORS[1], PLAYER_COLORS[2], PLAYER_COLORS[3]];
const teamDarkColors = [
chosen.darkColor,
PLAYER_DARK_COLORS[1],
PLAYER_DARK_COLORS[2],
PLAYER_DARK_COLORS[3],
];
if (chosen.id === 'pink') {
teamColors[1] = '#C8F024';
teamDarkColors[1] = '#567004';
} else if (chosen.id === 'cyan' || chosen.id === 'cobalt') {
teamColors[2] = '#C8F024';
teamDarkColors[2] = '#567004';
} else if (chosen.id === 'gold') {
teamColors[3] = '#EC4899';
teamDarkColors[3] = '#831843';
}
return { teamColors, teamDarkColors, chosen };
}
const RACER_RADIUS = 17;
const BALL_PICKUP_RADIUS = 28;
const MAGNET_RADIUS = 140;
const MAX_CARRY_BALLS = 26;
const BALL_RESPAWN_SECONDS = 3.2;
const SKILL_SPAWN_INTERVAL = 15;
const FREEZE_DURATION = 5;
const SKILL_TYPES = ['freeze', 'turbo', 'magnet', 'jackpot', 'shield', 'emp', 'slowtime', 'swap'];
const BALL_COMPOUNDS = {
hard: { id: 'hard', name: 'Hard Court', shortDesc: 'Balanced all-rounder', speedMult: 1.0, dashCdMult: 1.0 },
grass: { id: 'grass', name: 'Grass Court', shortDesc: '+7% top speed', speedMult: 1.07, dashCdMult: 1.05 },
clay: { id: 'clay', name: 'Clay Court', shortDesc: '-3% speed · 16% faster dash', speedMult: 0.97, dashCdMult: 0.84 },
};
const AI_ARCHETYPES = [
{ id: 'hoarder', label: 'Hoarder', tag: 'H', speedMult: 0.98, batchDelta: 2 },
{ id: 'architect', label: 'Architect', tag: 'A', speedMult: 1.0, batchDelta: -1 },
{ id: 'speedster', label: 'Speedster', tag: 'S', speedMult: 1.05, batchDelta: -1 },
{ id: 'bully', label: 'Bully', tag: 'B', speedMult: 1.01, batchDelta: 0 },
];
const TIER_BOT_SPEED_CURVES = [
[0.60, 0.64, 0.68],
[0.66, 0.70, 0.74],
[0.78, 0.82, 0.86],
[0.97, 0.99, 1.01],
[0.99, 1.01, 1.03],
];
const DIFFICULTY_PRESETS = {
casual: {
speedOffset: -0.24,
botBatchRange: [4, 6],
humanSpeed: 272,
},
pro: {
speedOffset: 0,
botBatchRange: [4, 7],
humanSpeed: 272,
},
grandslam: {
speedOffset: 0.03,
botBatchRange: [5, 8],
humanSpeed: 276,
},
};
function clamp(val, min, max) {
return val < min ? min : val > max ? max : val;
}
function createMatchState(level, options) {
const opts = options || {};
const difficultyKey = opts.difficulty || level.difficulty || 'pro';
const preset = DIFFICULTY_PRESETS[difficultyKey] || DIFFICULTY_PRESETS.pro;
const rng = createRng(opts.seed !== undefined ? opts.seed : level.seed + 7);
const cpuProfiles =
Array.isArray(opts.cpuProfiles) && opts.cpuProfiles.length === 3
? opts.cpuProfiles
: assignComputerPlayers(rng);
const startZone = level.zones[0];
const centerX = (startZone.xMin + startZone.xMax) * 0.5;
const spacing = 120;
const startOffsets = [-1.5 * spacing, -0.5 * spacing, 0.5 * spacing, 1.5 * spacing];
const bridges = level.bridges.map((b) => ({
...b,
slots: b.slots.map((s) => ({ ...s, ownerTeam: null, popTimer: 0 })),
}));
const balls = level.initialBalls.map((ball) => ({ ...ball }));
const sweepers = level.sweepers.map((sw) => ({ ...sw }));
const boostPads = level.boostPads.map((pad) => ({ ...pad }));
const magnets = (level.magnets || []).map((mag) => ({ ...mag }));
const hazards = (level.hazards || []).map((hz) => ({ ...hz }));
const barriers = (level.barriers || []).map((br) => ({ ...br, broken: false }));
const jumpPads = (level.jumpPads || []).map((jp) => ({ ...jp, cooldown: 0 }));
const pendulums = (level.pendulums || []).map((pn) => ({ ...pn }));
const isDuel = Boolean(opts.isDuel);
const cupBotMult =
typeof opts.cupBotMult === 'number' && Number.isFinite(opts.cupBotMult)
? clamp(opts.cupBotMult, 0.8, 1.4)
: 1.0;
const tierIdx = Math.max(0, level.tierIndex || 0);
const tierCurve =
tierIdx < TIER_BOT_SPEED_CURVES.length
? TIER_BOT_SPEED_CURVES[tierIdx]
: [1.0, 1.02, 1.04];
const customBotSpeed =
typeof opts.botSpeedMultiplier === 'number' && Number.isFinite(opts.botSpeedMultiplier)
? clamp(opts.botSpeedMultiplier, 0.25, 1.5)
: null;
const upgrades = opts.upgrades || {};
const speedLv = clamp(Math.floor(Number(upgrades.speed) || 0), 0, UPGRADE_DEFS.speed.maxLevel);
const magnetLv = clamp(Math.floor(Number(upgrades.magnet) || 0), 0, UPGRADE_DEFS.magnet.maxLevel);
const dashLv = clamp(Math.floor(Number(upgrades.dash) || 0), 0, UPGRADE_DEFS.dash.maxLevel);
const compound = BALL_COMPOUNDS[opts.compoundId] || BALL_COMPOUNDS.hard;
const paletteChoice = resolveTeamColors(opts.playerColorId);
const racers = [];
racers.push({
id: 0,
teamIndex: 0,
isHuman: true,
slotLabel: 'You',
shortTag: 'YOU',
name: opts.playerName || 'You',
compoundId: compound.id,
color: paletteChoice.teamColors[0],
darkColor: paletteChoice.teamDarkColors[0],
x: centerX + startOffsets[0],
y: level.startY,
vx: 0,
vy: 0,
facingAngle: -Math.PI / 2,
baseSpeed: preset.humanSpeed * (1 + speedLv * 0.04) * compound.speedMult,
magnetRadius: MAGNET_RADIUS + magnetLv * 22,
magnetDuration: 4.2 + magnetLv * 0.6,
dashBurstDuration: 0.28 + dashLv * 0.04,
dashCooldownMax: Math.max(0.8, (2.0 - dashLv * 0.18) * compound.dashCdMult),
carriedBalls: [],
dashTimer: 0,
dashCooldown: 0,
boostTimer: 0,
driftTimer: 0,
snapBoostTimer: 0,
isDrifting: false,
magnetTimer: 0,
freezeTimer: 0,
pendingFreezeCharges: 0,
bumpCooldown: 0,
stunTimer: 0,
knockVx: 0,
knockVy: 0,
drafting: false,
draftTargetId: null,
comboCount: 0,
comboTimer: 0,
feverMode: false,
isNemesis: false,
lavaTimer: 0,
onHazardType: null,
nearMissCooldowns: {},
nearMissCount: 0,
barriersBroken: 0,
bonusPoints: 0,
shieldTimer: 0,
empFlashTimer: 0,
slowTimeOthersTimer: 0,
isBounty: false,
bountyClaimed: false,
skillBallsCollected: 0,
snapBoostCount: 0,
comboMaxCount: 0,
jumpZ: 0,
jumpTimer: 0,
jumpDuration: 0,
airFlips: 0,
highestZone: 0,
progress: 0,
finished: false,
finishTime: null,
scoreBuilt: 0,
scoreCollected: 0,
stridePhase: 0,
});
const archStart = Math.floor(rng() * AI_ARCHETYPES.length);
const botCount = isDuel ? 1 : 3;
for (let i = 0; i < botCount; i++) {
const profile = cpuProfiles[i];
const teamIndex = i + 1;
const archetype = AI_ARCHETYPES[(archStart + i) % AI_ARCHETYPES.length];
const minBatch = Math.max(2, preset.botBatchRange[0] + archetype.batchDelta);
const maxBatch = Math.max(minBatch + 1, preset.botBatchRange[1] + archetype.batchDelta);
const isNemesis = isDuel ? true : Number(opts.nemesisId) === teamIndex;
const speedRatio =
customBotSpeed !== null
? clamp(customBotSpeed * cupBotMult + (i - 1) * 0.03, 0.25, 1.5)
: clamp((tierCurve[i] + preset.speedOffset) * archetype.speedMult * cupBotMult * (isNemesis ? 1.05 : 1), 0.32, 1.18);
racers.push({
id: teamIndex,
teamIndex,
isHuman: false,
slotLabel: profile.slotLabel,
shortTag: profile.shortTag,
name: profile.name,
archetypeId: archetype.id,
archetypeLabel: archetype.label,
archetypeTag: archetype.tag,
color: paletteChoice.teamColors[teamIndex],
darkColor: paletteChoice.teamDarkColors[teamIndex],
x: centerX + startOffsets[teamIndex],
y: level.startY,
vx: 0,
vy: 0,
facingAngle: -Math.PI / 2,
baseSpeed: preset.humanSpeed * speedRatio,
carriedBalls: [],
dashTimer: 0,
dashCooldown: 0,
boostTimer: 0,
driftTimer: 0,
snapBoostTimer: 0,
isDrifting: false,
magnetTimer: 0,
freezeTimer: 0,
pendingFreezeCharges: 0,
bumpCooldown: 0,
stunTimer: 0,
knockVx: 0,
knockVy: 0,
drafting: false,
draftTargetId: null,
comboCount: 0,
comboTimer: 0,
feverMode: false,
isNemesis,
jumpZ: 0,
jumpTimer: 0,
jumpDuration: 0,
airFlips: 0,
lavaTimer: 0,
onHazardType: null,
nearMissCooldowns: {},
nearMissCount: 0,
barriersBroken: 0,
bonusPoints: 0,
highestZone: 0,
progress: 0,
finished: false,
finishTime: null,
scoreBuilt: 0,
scoreCollected: 0,
stridePhase: rng() * Math.PI * 2,
aiTargetBridgeId: null,
aiBuildBatch: minBatch + Math.floor(rng() * (maxBatch - minBatch + 1)),
aiLaneBias: rng() - 0.5,
aiStuckTimer: 0,
aiLastX: centerX + startOffsets[teamIndex],
aiLastY: level.startY,
aiJiggleAngle: rng() * Math.PI * 2,
});
}
let pointMultiplier = 1;
const spinPerk = opts.spinPerk || null;
if (spinPerk === 'balls3') {
for (let c = 0; c < 3; c++) {
racers[0].carriedBalls.push({ value: 1, isGold: false });
}
racers[0].scoreCollected += 3;
} else if (spinPerk === 'turbo3') {
racers[0].boostTimer = Math.max(racers[0].boostTimer, 3.0);
} else if (spinPerk === 'magnet8') {
racers[0].magnetTimer = Math.max(racers[0].magnetTimer, 8.0);
} else if (spinPerk === 'doublePts') {
pointMultiplier = 2;
}
const bountyBotId = isDuel ? 1 : 1 + Math.floor(rng() * botCount);
if (racers[bountyBotId]) racers[bountyBotId].isBounty = true;
return {
level,
rng,
isDuel,
difficulty: difficultyKey,
compoundId: compound.id,
teamColors: paletteChoice.teamColors,
teamDarkColors: paletteChoice.teamDarkColors,
playerColorId: paletteChoice.chosen.id,
botSpeedMode: customBotSpeed !== null ? 'custom' : 'auto',
botSpeedMultiplier: customBotSpeed,
spinPerk,
pointMultiplier,
bountyBotId,
hitStopTimer: 0,
ballShowerDone: false,
ballShowerTimer: 12,
lastHumanRank: 1,
racers,
bridges,
balls,
sweepers,
boostPads,
magnets,
hazards,
barriers,
jumpPads,
pendulums,
elapsedTime: 0,
serviceCountdown: 0,
skillSpawnTimer: SKILL_SPAWN_INTERVAL,
skillSpawnCount: 0,
winnerId: null,
finishOrder: [],
events: [],
nextDroppedBallId: 100000,
};
}
function findZoneForY(zones, y) {
for (let i = 0; i < zones.length; i++) {
const z = zones[i];
if (y <= z.yBottom && y >= z.yTop) {
return i;
}
}
return -1;
}
function findBridgeUnderX(bridges, gapIndex, x, margin, y) {
const pad = margin || 0;
for (let i = 0; i < bridges.length; i++) {
const b = bridges[i];
if (b.gapIndex !== gapIndex) continue;
const cx = getBridgeCenterXAtY(b, y !== undefined ? y : b.yBottom);
if (Math.abs(x - cx) <= b.width * 0.5 - pad) {
return b;
}
}
return null;
}
function findNearestBridge(bridges, gapIndex, x, y) {
let best = null;
let bestDist = Infinity;
for (let i = 0; i < bridges.length; i++) {
const b = bridges[i];
if (b.gapIndex !== gapIndex) continue;
const cx = getBridgeCenterXAtY(b, y !== undefined ? y : b.yBottom);
const d = Math.abs(x - cx);
if (d < bestDist) {
bestDist = d;
best = b;
}
}
return { bridge: best, dist: bestDist };
}
function claimBridgeSlot(match, racer, bridge, slot) {
racer.carriedBalls.pop();
slot.ownerTeam = racer.teamIndex;
slot.popTimer = 0.32;
racer.scoreBuilt++;
match.events.push({
type: 'bridgeSlot',
racerId: racer.id,
teamIndex: racer.teamIndex,
bridgeStyle: bridge.style || 'ladder',
x: slot.x !== undefined ? slot.x : bridge.x,
y: slot.y,
});
if (bridge.slots.every((s) => s.ownerTeam === racer.teamIndex)) {
if (racer.isHuman) racer.bonusPoints = (racer.bonusPoints || 0) + 10;
match.events.push({
type: 'bridgeComplete',
racerId: racer.id,
teamIndex: racer.teamIndex,
bridgeStyle: bridge.style || 'ladder',
x: bridge.x,
y: (bridge.yTop + bridge.yBottom) * 0.5,
});
}
}
function applyFreezeTarget(match, attackerId, targetId) {
const attacker = match.racers.find((r) => r.id === attackerId);
const target = match.racers.find((r) => r.id === targetId);
if (!attacker || !target || attacker.id === target.id || target.finished) {
return false;
}
if (attacker.isHuman) {
if (attacker.pendingFreezeCharges <= 0) return false;
attacker.pendingFreezeCharges -= 1;
}
target.freezeTimer = FREEZE_DURATION;
target.vx = 0;
target.vy = 0;
target.knockVx = 0;
target.knockVy = 0;
match.events.push({
type: 'freezeApplied',
attackerId: attacker.id,
targetId: target.id,
duration: FREEZE_DURATION,
x: target.x,
y: target.y,
});
return true;
}
function spawnFeatureSkillBalls(match) {
const level = match.level;
const activeZones = new Set();
for (let i = 0; i < match.racers.length; i++) {
const r = match.racers[i];
if (!r.finished) {
activeZones.add(clamp(r.highestZone, 0, level.stageCount - 1));
}
}
if (activeZones.size === 0) activeZones.add(0);
const zoneList = Array.from(activeZones).slice(0, 2);
for (let idx = 0; idx < zoneList.length; idx++) {
const zone = level.zones[zoneList[idx]];
let skillType;
if (match.skillSpawnCount === 0 && idx === 0) {
skillType = 'freeze';
} else {
const roll = match.rng();
skillType =
roll < 0.42
? 'freeze'
: roll < 0.64
? 'turbo'
: roll < 0.84
? 'magnet'
: 'jackpot';
}
const by = Math.round(zone.yTop + 72 + match.rng() * (zone.height - 150));
const bounds = getZoneXBoundsAtY(zone, by);
const span = Math.max(40, bounds.xMax - bounds.xMin - 120);
const bx = Math.round(bounds.xMin + 60 + match.rng() * span);
match.balls.push({
id: match.nextDroppedBallId++,
zoneIndex: zone.index,
teamIndex: -1,
x: bx,
y: by,
homeX: bx,
homeY: by,
value: skillType === 'jackpot' ? 4 : 1,
isGold: false,
isSkill: true,
skillType,
isDropped: true,
active: true,
respawnTimer: 0,
bobPhase: match.rng() * Math.PI * 2,
});
match.events.push({
type: 'skillSpawn',
skillType,
zoneIndex: zone.index,
x: bx,
y: by,
});
}
match.skillSpawnCount += 1;
}
function computeBotInput(match, bot, dt) {
if (bot.finished || bot.freezeTimer > 0) {
return { moveX: 0, moveY: 0, dash: false };
}
const level = match.level;
const zones = level.zones;
const movedDist = Math.hypot(bot.x - bot.aiLastX, bot.y - bot.aiLastY);
if (movedDist < 22 * dt) {
bot.aiStuckTimer += dt;
} else {
bot.aiStuckTimer = Math.max(0, bot.aiStuckTimer - dt * 2);
}
bot.aiLastX = bot.x;
bot.aiLastY = bot.y;
if (bot.aiStuckTimer > 0.75) {
bot.aiTargetBridgeId = null;
bot.aiJiggleAngle = match.rng() * Math.PI * 2;
bot.aiStuckTimer = 0;
return {
moveX: Math.cos(bot.aiJiggleAngle),
moveY: Math.sin(bot.aiJiggleAngle),
dash: false,
};
}
let currentZone = findZoneForY(zones, bot.y);
let onBridge = null;
if (currentZone === -1) {
for (let g = 0; g < level.stageCount; g++) {
if (bot.y < zones[g].yTop && bot.y > zones[g + 1].yBottom) {
currentZone = g;
onBridge = findBridgeUnderX(match.bridges, g, bot.x, 0, bot.y);
if (!onBridge) {
onBridge = findNearestBridge(match.bridges, g, bot.x, bot.y).bridge;
}
break;
}
}
}
if (currentZone === -1) {
currentZone = bot.y < zones[level.stageCount].yTop ? level.stageCount : 0;
}
if (currentZone >= level.stageCount) {
const dx = level.podiumX - bot.x;
const dy = level.finishLineY - 28 - bot.y;
const len = Math.hypot(dx, dy) || 1;
return {
moveX: dx / len,
moveY: dy / len,
dash: bot.dashCooldown <= 0,
};
}
const gapIndex = currentZone;
const gapBridges = match.bridges.filter((b) => b.gapIndex === gapIndex);
let targetBridge = gapBridges.find((b) => b.id === bot.aiTargetBridgeId) || null;
if (!targetBridge || (onBridge && onBridge.gapIndex === gapIndex)) {
if (onBridge) {
targetBridge = onBridge;
} else {
let bestScore = -Infinity;
for (const b of gapBridges) {
let owned = 0;
let unowned = 0;
for (const s of b.slots) {
if (s.ownerTeam === bot.teamIndex) owned++;
else unowned++;
}
const distPenalty = Math.abs(b.x - bot.x) * 0.008;
const bias = (b.laneIndex - 1) * bot.aiLaneBias * 1.4;
const score = owned * 2.1 - unowned * 1.1 - distPenalty + bias;
if (score > bestScore) {
bestScore = score;
targetBridge = b;
}
}
}
bot.aiTargetBridgeId = targetBridge ? targetBridge.id : null;
}
const neededForBridge = targetBridge
? targetBridge.slots.reduce(
(acc, s) => acc + (s.ownerTeam === bot.teamIndex ? 0 : 1),
0
)
: 5;
const carried = bot.carriedBalls.length;
if (onBridge) {
const nextUnowned = onBridge.slots.find((s) => s.ownerTeam !== bot.teamIndex);
if (!nextUnowned || carried > 0) {
const lookY = Math.max(zones[gapIndex + 1].yBottom - 36, bot.y - 44);
const lookX =
lookY >= onBridge.yTop
? getBridgeCenterXAtY(onBridge, lookY)
: onBridge.x;
const dx = lookX - bot.x;
const dy = lookY - bot.y;
const len = Math.hypot(dx, dy) || 1;
return {
moveX: dx / len,
moveY: dy / len,
dash: carried >= neededForBridge && bot.dashCooldown <= 0,
};
} else {
const lookY = Math.min(zones[gapIndex].yTop + 70, bot.y + 44);
const lookX =
lookY <= onBridge.yBottom
? getBridgeCenterXAtY(onBridge, lookY)
: onBridge.x;
const dx = lookX - bot.x;
const dy = lookY - bot.y;
const len = Math.hypot(dx, dy) || 1;
return { moveX: dx / len, moveY: dy / len, dash: false };
}
}
const readyToBuild =
carried >= neededForBridge || carried >= bot.aiBuildBatch;
let goalX = bot.x;
let goalY = bot.y;
let shouldDash = false;
if (readyToBuild && targetBridge) {
const entryY = zones[gapIndex].yTop + 20;
if (Math.abs(bot.x - targetBridge.x) > 16 && bot.y > entryY + 12) {
goalX = targetBridge.x;
goalY = entryY;
} else {
goalX = targetBridge.x;
goalY = targetBridge.yTop - 30;
shouldDash = bot.dashCooldown <= 0 && carried >= neededForBridge;
}
} else {
let bestBall = null;
let bestScore = Infinity;
for (let i = 0; i < match.balls.length; i++) {
const ball = match.balls[i];
if (!ball.active || ball.zoneIndex !== currentZone) continue;
if (ball.teamIndex !== bot.teamIndex && ball.teamIndex !== -1) continue;
const dist = Math.hypot(ball.x - bot.x, ball.y - bot.y);
const weighted = ball.isSkill ? dist * 0.55 : ball.isGold ? dist * 0.65 : dist;
if (weighted < bestScore) {
bestScore = weighted;
bestBall = ball;
}
}
if (bestBall) {
goalX = bestBall.x;
goalY = bestBall.y;
} else {
if (carried > 0 && targetBridge) {
goalX = targetBridge.x;
goalY = targetBridge.yTop - 30;
} else {
goalX = (zones[currentZone].xMin + zones[currentZone].xMax) * 0.5;
goalY = (zones[currentZone].yTop + zones[currentZone].yBottom) * 0.5;
}
}
}
let dx = goalX - bot.x;
let dy = goalY - bot.y;
for (let i = 0; i < match.sweepers.length; i++) {
const sw = match.sweepers[i];
if (sw.zoneIndex !== currentZone) continue;
const distY = Math.abs(bot.y - sw.y);
const distX = Math.abs(bot.x - sw.x);
if (distY < 48 && distX < sw.width * 0.75 + 24) {
const avoidY = bot.y >= sw.y ? 1 : -1;
dy += avoidY * 140;
}
}
const len = Math.hypot(dx, dy);
if (len < 1e-4) {
return { moveX: 0, moveY: 0, dash: false };
}
return {
moveX: dx / len,
moveY: dy / len,
dash: shouldDash,
};
}
function moveRacer(match, racer, moveX, moveY, dt) {
const level = match.level;
const zones = level.zones;
const r = RACER_RADIUS;
let speed = racer.baseSpeed;
if (racer.dashTimer > 0) speed *= 1.52;
if (racer.boostTimer > 0) speed *= 1.42;
if (racer.snapBoostTimer > 0) speed *= 1.28;
if (racer.feverMode) speed *= 1.15;
if (racer.drafting) speed *= 1.15;
if (!racer.isHuman && match.botSpeedMode === 'auto' && match.difficulty !== 'casual' && match.racers[0]) {
const gap = match.racers[0].progress - racer.progress;
if (gap > 0.15) speed *= 1.06;
else if (gap < -0.15) speed *= 0.95;
}
if (racer.stunTimer > 0) speed *= 0.45;
if (!racer.isHuman && match.racers[0] && match.racers[0].slowTimeOthersTimer > 0) {
speed *= 0.5;
}
let hazardDriftX = 0;
let activeHazard = null;
const hzList = match.hazards || [];
for (let h = 0; h < hzList.length; h++) {
const hz = hzList[h];
if (
Math.abs(racer.x - hz.x) <= hz.width * 0.5 &&
Math.abs(racer.y - hz.y) <= hz.height * 0.5
) {
activeHazard = hz;
break;
}
}
if (activeHazard) {
if (racer.onHazardType !== activeHazard.type && racer.isHuman) {
match.events.push({
type: 'hazardEnter',
hazard: activeHazard.type,
racerId: racer.id,
x: racer.x,
y: racer.y,
});
}
racer.onHazardType = activeHazard.type;
if (activeHazard.type === 'ice') {
speed *= 1.18;
} else if (activeHazard.type === 'sand') {
if (racer.dashTimer <= 0 && racer.boostTimer <= 0 && racer.snapBoostTimer <= 0) {
speed *= 0.85;
}
} else if (activeHazard.type === 'leaves') {
speed *= racer.dashTimer > 0 ? 1.08 : 0.94;
} else if (activeHazard.type === 'current') {
hazardDriftX = (activeHazard.dir || 1) * 42;
} else if (activeHazard.type === 'lava' && !racer.finished && !(racer.jumpZ > 12)) {
racer.lavaTimer = (racer.lavaTimer || 0) + dt;
if (racer.lavaTimer >= 0.9) {
racer.lavaTimer = 0;
if (racer.shieldTimer > 0) {
racer.shieldTimer = 0;
match.events.push({ type: 'shieldPop', racerId: racer.id, x: racer.x, y: racer.y });
} else {
racer.knockVy += 190;
if (racer.carriedBalls.length > 0) {
scatterCarriedBalls(match, racer, 1);
}
match.events.push({
type: 'hazardHit',
hazard: 'lava',
racerId: racer.id,
x: racer.x,
y: racer.y,
});
}
}
}
} else {
racer.onHazardType = null;
racer.lavaTimer = Math.max(0, (racer.lavaTimer || 0) - dt * 2);
}
let vx = moveX * speed + racer.knockVx + hazardDriftX;
let vy = moveY * speed + racer.knockVy;
const decay = Math.exp(-8 * dt);
racer.knockVx *= decay;
racer.knockVy *= decay;
if (Math.hypot(racer.knockVx, racer.knockVy) < 6) {
racer.knockVx = 0;
racer.knockVy = 0;
}
racer.vx = vx;
racer.vy = vy;
if (Math.hypot(moveX, moveY) > 0.1) {
racer.facingAngle = Math.atan2(moveY, moveX);
racer.stridePhase += dt * (speed / 28);
}
let nextX = racer.x + vx * dt;
let nextY = racer.y + vy * dt;
const currZoneIdx = findZoneForY(zones, racer.y);
if (currZoneIdx !== -1 && currZoneIdx < level.stageCount && vy < -20) {
const z = zones[currZoneIdx];
if (racer.y <= z.yTop + r + 24) {
const { bridge, dist } = findNearestBridge(match.bridges, currZoneIdx, nextX);
if (bridge && dist <= bridge.width * 0.5 + 22 && dist > bridge.width * 0.5 - r * 0.45) {
const canUse =
racer.carriedBalls.length > 0 ||
bridge.slots[0].ownerTeam === racer.teamIndex;
if (canUse) {
const pull = clamp(bridge.x - nextX, -180 * dt, 180 * dt);
nextX += pull;
}
}
}
}
let activeBridge = null;
for (let g = 0; g < level.stageCount; g++) {
if (racer.y < zones[g].yTop && racer.y > zones[g + 1].yBottom) {
activeBridge = findBridgeUnderX(match.bridges, g, racer.x, 0, racer.y);
if (!activeBridge) {
activeBridge = findNearestBridge(match.bridges, g, racer.x, racer.y).bridge;
}
break;
}
}
if (activeBridge) {
const clampedY = clamp(nextY, activeBridge.yTop, activeBridge.yBottom);
const centerAtY = getBridgeCenterXAtY(activeBridge, clampedY);
const minBX = centerAtY - activeBridge.width * 0.5 + r * 0.4;
const maxBX = centerAtY + activeBridge.width * 0.5 - r * 0.4;
nextX = clamp(nextX, minBX, maxBX);
if (nextY < racer.y) {
for (let sIdx = 0; sIdx < activeBridge.slots.length; sIdx++) {
const slot = activeBridge.slots[sIdx];
if (nextY - r * 0.4 <= slot.yBottom && racer.y >= slot.yTop) {
if (slot.ownerTeam !== racer.teamIndex) {
if (racer.carriedBalls.length > 0) {
claimBridgeSlot(match, racer, activeBridge, slot);
} else {
nextY = Math.max(nextY, slot.yBottom + r * 0.42);
break;
}
}
}
}
}
racer.x = nextX;
racer.y = nextY;
return;
}
const zoneIdx = currZoneIdx !== -1 ? currZoneIdx : 0;
const zone = zones[zoneIdx];
const shapeBounds = getZoneXBoundsAtY(zone, nextY);
nextX = clamp(nextX, shapeBounds.xMin + r, shapeBounds.xMax - r);
if (zoneIdx < level.stageCount && nextY < zone.yTop + r) {
const bridge =
findBridgeUnderX(match.bridges, zoneIdx, racer.x, r * 0.35) ||
findBridgeUnderX(match.bridges, zoneIdx, nextX, r * 0.35);
if (bridge) {
const slot0 = bridge.slots[0];
if (slot0.ownerTeam !== racer.teamIndex && racer.carriedBalls.length > 0) {
claimBridgeSlot(match, racer, bridge, slot0);
}
if (slot0.ownerTeam === racer.teamIndex) {
const minBX = bridge.x - bridge.width * 0.5 + r * 0.4;
const maxBX = bridge.x + bridge.width * 0.5 - r * 0.4;
racer.x = nextY < zone.yTop ? clamp(nextX, minBX, maxBX) : nextX;
racer.y = nextY;
return;
}
}
nextY = Math.max(nextY, zone.yTop + r);
}
if (zoneIdx > 0 && nextY > zone.yBottom - r) {
const bridgeDown =
findBridgeUnderX(match.bridges, zoneIdx - 1, racer.x, r * 0.35) ||
findBridgeUnderX(match.bridges, zoneIdx - 1, nextX, r * 0.35);
if (bridgeDown) {
const topSlot = bridgeDown.slots[bridgeDown.slots.length - 1];
if (topSlot.ownerTeam !== racer.teamIndex && racer.carriedBalls.length > 0) {
claimBridgeSlot(match, racer, bridgeDown, topSlot);
}
if (topSlot.ownerTeam === racer.teamIndex) {
const minBX = bridgeDown.x - bridgeDown.width * 0.5 + r * 0.4;
const maxBX = bridgeDown.x + bridgeDown.width * 0.5 - r * 0.4;
racer.x = nextY > zone.yBottom ? clamp(nextX, minBX, maxBX) : nextX;
racer.y = nextY;
return;
}
}
nextY = Math.min(nextY, zone.yBottom - r);
}
if (zoneIdx === 0) {
nextY = Math.min(nextY, zone.yBottom - r);
}
if (zoneIdx === level.stageCount) {
nextY = Math.max(nextY, zone.yTop + r);
}
racer.x = nextX;
racer.y = nextY;
}
function scatterCarriedBalls(match, racer, countToScatter) {
const count = Math.min(racer.carriedBalls.length, countToScatter);
if (count <= 0) return;
const zones = match.level.zones;
let zoneIdx = findZoneForY(zones, racer.y);
if (zoneIdx === -1) zoneIdx = racer.highestZone;
const zone = zones[clamp(zoneIdx, 0, match.level.stageCount - 1)];
for (let i = 0; i < count; i++) {
racer.carriedBalls.pop();
const angle = match.rng() * Math.PI * 2;
const dist = 28 + match.rng() * 52;
const dropY = clamp(racer.y + Math.sin(angle) * dist, zone.yTop + 34, zone.yBottom - 34);
const dropBounds = getZoneXBoundsAtY(zone, dropY);
const dropX = clamp(
racer.x + Math.cos(angle) * dist,
dropBounds.xMin + 34,
dropBounds.xMax - 34
);
match.balls.push({
id: match.nextDroppedBallId++,
zoneIndex: zone.index,
teamIndex: -1,
x: dropX,
y: dropY,
homeX: dropX,
homeY: dropY,
value: 1,
isGold: false,
isDropped: true,
active: true,
respawnTimer: 0,
bobPhase: match.rng() * Math.PI * 2,
});
}
}
function stepMatch(match, rawDt, humanInput) {
const dt = Math.min(0.05, Math.max(0.001, rawDt));
if (match.hitStopTimer > 0) {
match.hitStopTimer = Math.max(0, match.hitStopTimer - dt);
match.events = [];
return;
}
match.elapsedTime += dt;
if (match.serviceCountdown > 0) {
match.serviceCountdown = Math.max(0, match.serviceCountdown - dt);
return;
}
match.events = [];
const level = match.level;
if (!match.ballShowerDone && match.elapsedTime >= match.ballShowerTimer) {
match.ballShowerDone = true;
const leader = match.racers[0];
const zIdx = leader ? Math.max(0, findZoneForY(level.zones, leader.y)) : 0;
const zone = level.zones[zIdx] || level.zones[0];
if (zone && !match.winnerId) {
for (let sb = 0; sb < 8; sb++) {
const sy = Math.round(zone.yTop + 60 + match.rng() * Math.max(40, zone.height - 120));
const bounds = getZoneXBoundsAtY(zone, sy);
const sx = Math.round(bounds.xMin + 55 + match.rng() * Math.max(30, bounds.xMax - bounds.xMin - 110));
match.balls.push({
id: match.nextDroppedBallId++,
x: sx,
y: sy,
homeX: sx,
homeY: sy,
teamIndex: -1,
value: 1,
isGold: true,
isDropped: true,
active: true,
respawnTimer: 0,
bobPhase: match.rng() * Math.PI * 2,
});
}
match.events.push({ type: 'ballShower', x: leader ? leader.x : 0, y: leader ? leader.y : 0 });
}
}
match.skillSpawnTimer -= dt;
if (match.skillSpawnTimer <= 0) {
match.skillSpawnTimer += SKILL_SPAWN_INTERVAL;
spawnFeatureSkillBalls(match);
}
for (let i = 0; i < match.bridges.length; i++) {
const slots = match.bridges[i].slots;
for (let j = 0; j < slots.length; j++) {
if (slots[j].popTimer > 0) {
slots[j].popTimer = Math.max(0, slots[j].popTimer - dt);
}
}
}
for (let i = match.balls.length - 1; i >= 0; i--) {
const ball = match.balls[i];
ball.bobPhase += dt * 4.2;
if (!ball.active) {
if (ball.isDropped) {
match.balls.splice(i, 1);
continue;
}
ball.respawnTimer -= dt;
if (ball.respawnTimer <= 0) {
ball.active = true;
ball.respawnTimer = 0;
ball.x = ball.homeX;
ball.y = ball.homeY;
}
}
}
for (let i = 0; i < match.magnets.length; i++) {
const mag = match.magnets[i];
if (!mag.active) {
mag.respawnTimer -= dt;
if (mag.respawnTimer <= 0) {
mag.active = true;
mag.respawnTimer = 0;
}
}
}
const jPads = match.jumpPads || [];
for (let jp = 0; jp < jPads.length; jp++) {
if (jPads[jp].cooldown > 0) jPads[jp].cooldown = Math.max(0, jPads[jp].cooldown - dt);
}
const pends = match.pendulums || [];
for (let pi = 0; pi < pends.length; pi++) {
const pn = pends[pi];
const theta = pn.maxAngle * Math.sin(match.elapsedTime * pn.angSpeed + pn.phase);
pn.angle = theta;
pn.tipX = pn.pivotX + pn.armLen * Math.sin(theta);
pn.tipY = pn.pivotY + pn.armLen * Math.cos(theta);
}
for (let i = 0; i < match.sweepers.length; i++) {
const sw = match.sweepers[i];
sw.x += sw.vx * dt;
if (sw.x < sw.minX) {
sw.x = sw.minX;
sw.vx = Math.abs(sw.vx);
} else if (sw.x > sw.maxX) {
sw.x = sw.maxX;
sw.vx = -Math.abs(sw.vx);
}
}
const input = humanInput || { moveX: 0, moveY: 0, dash: false };
for (let i = 0; i < match.racers.length; i++) {
const racer = match.racers[i];
if (racer.dashTimer > 0) racer.dashTimer = Math.max(0, racer.dashTimer - dt);
if (racer.dashCooldown > 0) racer.dashCooldown = Math.max(0, racer.dashCooldown - dt);
if (racer.boostTimer > 0) racer.boostTimer = Math.max(0, racer.boostTimer - dt);
if (racer.snapBoostTimer > 0) racer.snapBoostTimer = Math.max(0, racer.snapBoostTimer - dt);
if (racer.magnetTimer > 0) racer.magnetTimer = Math.max(0, racer.magnetTimer - dt);
if (racer.freezeTimer > 0) racer.freezeTimer = Math.max(0, racer.freezeTimer - dt);
if (racer.shieldTimer > 0) racer.shieldTimer = Math.max(0, racer.shieldTimer - dt);
if (racer.jumpTimer > 0) {
racer.jumpTimer = Math.max(0, racer.jumpTimer - dt);
const normT = racer.jumpDuration > 0 ? 1 - racer.jumpTimer / racer.jumpDuration : 1;
racer.jumpZ = Math.max(0, 4 * normT * (1 - normT) * 46);
} else {
racer.jumpZ = 0;
}
if (racer.empFlashTimer > 0) racer.empFlashTimer = Math.max(0, racer.empFlashTimer - dt);
if (racer.slowTimeOthersTimer > 0) racer.slowTimeOthersTimer = Math.max(0, racer.slowTimeOthersTimer - dt);
if (racer.bumpCooldown > 0) racer.bumpCooldown = Math.max(0, racer.bumpCooldown - dt);
if (racer.stunTimer > 0) racer.stunTimer = Math.max(0, racer.stunTimer - dt);
if (racer.comboTimer > 0) {
racer.comboTimer = Math.max(0, racer.comboTimer - dt);
if (racer.comboTimer === 0) racer.comboCount = 0;
}
racer.feverMode = racer.carriedBalls.length >= 10;
racer.drafting = false;
racer.draftTargetId = null;
if (!racer.finished && racer.freezeTimer <= 0) {
for (let o = 0; o < match.racers.length; o++) {
const other = match.racers[o];
if (other.id === racer.id || other.finished || other.freezeTimer > 0) continue;
const dyAhead = racer.y - other.y;
if (dyAhead >= 48 && dyAhead <= 150 && Math.abs(racer.x - other.x) <= 44) {
racer.drafting = true;
racer.draftTargetId = other.id;
break;
}
}
}
if (racer.freezeTimer > 0) {
racer.vx = 0;
racer.vy = 0;
continue;
}
const ctrl = racer.isHuman ? input : computeBotInput(match, racer, dt);
let mx = ctrl.moveX || 0;
let my = ctrl.moveY || 0;
const mag = Math.hypot(mx, my);
if (mag > 1) {
mx /= mag;
my /= mag;
}
if (ctrl.dash && racer.dashCooldown <= 0 && !racer.finished) {
racer.dashTimer = racer.dashBurstDuration || 0.28;
racer.dashCooldown = racer.dashCooldownMax || 2.0;
match.events.push({
type: 'dash',
racerId: racer.id,
x: racer.x,
y: racer.y,
});
}
const sharpCorner = Math.abs(mx) > 0.65 && Math.hypot(racer.vx, racer.vy) > racer.baseSpeed * 0.68;
if (!racer.finished && sharpCorner) {
if (!racer.isDrifting) {
racer.isDrifting = true;
match.events.push({ type: 'driftStart', racerId: racer.id, x: racer.x, y: racer.y });
}
racer.driftTimer += dt;
} else {
if (racer.isDrifting && racer.driftTimer >= 0.35) {
racer.snapBoostTimer = 0.85;
racer.snapBoostCount = (racer.snapBoostCount || 0) + 1;
match.events.push({ type: 'snapBoost', racerId: racer.id, x: racer.x, y: racer.y });
}
racer.isDrifting = false;
racer.driftTimer = 0;
}
if (!racer.finished) {
moveRacer(match, racer, mx, my, dt);
}
const zIdx = findZoneForY(level.zones, racer.y);
if (zIdx !== -1 && zIdx > racer.highestZone) {
racer.highestZone = zIdx;
match.events.push({
type: 'zoneEnter',
racerId: racer.id,
zoneIndex: zIdx,
x: racer.x,
y: racer.y,
});
}
racer.progress = clamp(
(level.startY - racer.y) / (level.startY - level.finishLineY),
0,
1
);
if (!racer.finished && racer.y <= level.finishLineY) {
racer.finished = true;
racer.finishTime = match.elapsedTime;
match.finishOrder.push(racer.id);
if (match.winnerId === null) {
match.winnerId = racer.id;
}
match.events.push({
type: 'finish',
racerId: racer.id,
rank: match.finishOrder.length,
x: racer.x,
y: racer.y,
});
}
const barriersList = match.barriers || [];
for (let brIdx = 0; brIdx < barriersList.length; brIdx++) {
const br = barriersList[brIdx];
if (br.broken) continue;
if (
Math.abs(racer.x - br.x) <= br.width * 0.5 + RACER_RADIUS * 0.6 &&
Math.abs(racer.y - br.y) <= br.height * 0.5 + RACER_RADIUS * 0.7
) {
const freeSmash =
racer.dashTimer > 0 ||
racer.boostTimer > 0 ||
racer.feverMode ||
racer.snapBoostTimer > 0;
if (freeSmash || racer.carriedBalls.length >= 5) {
if (!freeSmash) racer.carriedBalls.pop();
br.broken = true;
racer.barriersBroken = (racer.barriersBroken || 0) + 1;
racer.bonusPoints = (racer.bonusPoints || 0) + 30;
racer.boostTimer = Math.max(racer.boostTimer, 0.45);
if (racer.isHuman) match.hitStopTimer = 0.045;
match.events.push({
type: 'barrierBreak',
style: br.style,
freeSmash,
racerId: racer.id,
x: br.x,
y: br.y,
});
} else {
const pushDir = racer.y >= br.y ? 1 : -1;
racer.y = br.y + pushDir * (br.height * 0.5 + RACER_RADIUS * 0.75 + 2);
racer.knockVy = pushDir * 160;
}
}
}
if (racer.isHuman && !racer.finished) {
if (!racer.nearMissCooldowns) racer.nearMissCooldowns = {};
for (const key in racer.nearMissCooldowns) {
racer.nearMissCooldowns[key] = Math.max(0, racer.nearMissCooldowns[key] - dt);
}
for (let rIdx = 0; rIdx < match.racers.length; rIdx++) {
const other = match.racers[rIdx];
if (other.id === racer.id || other.finished) continue;
const dist = Math.hypot(racer.x - other.x, racer.y - other.y);
if (
dist >= RACER_RADIUS * 2.05 &&
dist <= RACER_RADIUS * 3.85 &&
!(racer.nearMissCooldowns[other.id] > 0)
) {
racer.nearMissCooldowns[other.id] = 1.6;
racer.nearMissCount = (racer.nearMissCount || 0) + 1;
racer.bonusPoints = (racer.bonusPoints || 0) + 15;
racer.boostTimer = Math.max(racer.boostTimer, 0.35);
match.events.push({
type: 'nearMiss',
racerId: racer.id,
x: racer.x,
y: racer.y,
rivalX: other.x,
rivalY: other.y,
});
}
}
}
if (!racer.finished && racer.jumpTimer <= 0) {
for (let jpi = 0; jpi < jPads.length; jpi++) {
const pad = jPads[jpi];
if (pad.cooldown > 0) continue;
if (Math.hypot(racer.x - pad.x, racer.y - pad.y) <= pad.radius + RACER_RADIUS * 0.65) {
pad.cooldown = 4.0;
racer.jumpDuration = 0.72;
racer.jumpTimer = 0.72;
racer.jumpZ = 6;
racer.airFlips = (racer.airFlips || 0) + 1;
racer.bonusPoints = (racer.bonusPoints || 0) + 15;
racer.boostTimer = Math.max(racer.boostTimer, 0.75);
match.events.push({ type: 'airFlip', racerId: racer.id, x: pad.x, y: pad.y });
break;
}
}
}
if (!racer.finished && racer.jumpZ <= 12 && racer.bumpCooldown <= 0) {
for (let pni = 0; pni < pends.length; pni++) {
const pn = pends[pni];
const dx = racer.x - pn.tipX;
const dy = racer.y - pn.tipY;
const dist = Math.hypot(dx, dy);
if (dist < RACER_RADIUS + pn.radius) {
if (racer.shieldTimer > 0) {
racer.shieldTimer = 0;
racer.bumpCooldown = 0.7;
match.events.push({ type: 'shieldPop', racerId: racer.id, x: racer.x, y: racer.y });
} else {
const nx = dist > 0.01 ? dx / dist : 1;
const ny = dist > 0.01 ? dy / dist : 0;
racer.knockVx = nx * 240;
racer.knockVy = ny * 240;
racer.stunTimer = 0.28;
racer.bumpCooldown = 0.75;
match.events.push({ type: 'bump', racerId: racer.id, x: racer.x, y: racer.y });
}
break;
}
}
}
for (let p = 0; p < match.boostPads.length; p++) {
const pad = match.boostPads[p];
if (
Math.abs(racer.x - pad.x) < pad.width * 0.5 + 8 &&
Math.abs(racer.y - pad.y) < pad.height * 0.5 + 8
) {
if (racer.boostTimer < 0.3) {
match.events.push({
type: 'boost',
racerId: racer.id,
x: pad.x,
y: pad.y,
});
}
racer.boostTimer = 0.9;
}
}
for (let m = 0; m < match.magnets.length; m++) {
const magObj = match.magnets[m];
if (!magObj.active) continue;
if (Math.hypot(racer.x - magObj.x, racer.y - magObj.y) <= RACER_RADIUS + 18) {
magObj.active = false;
magObj.respawnTimer = 10.0;
racer.magnetTimer = racer.magnetDuration || 4.2;
match.events.push({
type: 'magnet',
racerId: racer.id,
x: magObj.x,
y: magObj.y,
});
}
}
if (racer.magnetTimer > 0 && racer.carriedBalls.length < MAX_CARRY_BALLS && !racer.finished) {
const pullRadius = racer.magnetRadius || MAGNET_RADIUS;
for (let bIdx = 0; bIdx < match.balls.length; bIdx++) {
const ball = match.balls[bIdx];
if (!ball.active) continue;
if (ball.teamIndex !== racer.teamIndex && ball.teamIndex !== -1) continue;
const dx = racer.x - ball.x;
const dy = racer.y - ball.y;
const dist = Math.hypot(dx, dy);
if (dist > 1 && dist <= pullRadius) {
const pull = Math.min(dist, 360 * dt);
ball.x += (dx / dist) * pull;
ball.y += (dy / dist) * pull;
}
}
}
if (!racer.finished) {
for (let bIdx = 0; bIdx < match.balls.length; bIdx++) {
const ball = match.balls[bIdx];
if (!ball.active) continue;
if (!ball.isSkill && racer.carriedBalls.length >= MAX_CARRY_BALLS) continue;
if (ball.teamIndex !== racer.teamIndex && ball.teamIndex !== -1) continue;
const dist = Math.hypot(racer.x - ball.x, racer.y - ball.y);
if (dist <= BALL_PICKUP_RADIUS) {
ball.active = false;
ball.respawnTimer = BALL_RESPAWN_SECONDS;
if (ball.isSkill) {
racer.skillBallsCollected = (racer.skillBallsCollected || 0) + 1;
if (ball.skillType === 'freeze') {
if (racer.isHuman) {
racer.pendingFreezeCharges += 1;
match.events.push({
type: 'freezeReady',
racerId: racer.id,
x: ball.x,
y: ball.y,
});
} else {
const targets = match.racers.filter(
(cand) => cand.id !== racer.id && !cand.finished
);
const unfrozen = targets.filter((cand) => cand.freezeTimer <= 0);
const pool = unfrozen.length > 0 ? unfrozen : targets;
if (pool.length > 0) {
const chosen = pool[Math.floor(match.rng() * pool.length)];
applyFreezeTarget(match, racer.id, chosen.id);
}
}
} else if (ball.skillType === 'turbo') {
racer.boostTimer = Math.max(racer.boostTimer, 4.0);
racer.bumpCooldown = Math.max(racer.bumpCooldown, 4.0);
match.events.push({ type: 'boost', racerId: racer.id, x: ball.x, y: ball.y });
} else if (ball.skillType === 'magnet') {
racer.magnetTimer = Math.max(racer.magnetTimer, (racer.magnetDuration || 4.2) + 0.8);
match.events.push({ type: 'magnet', racerId: racer.id, x: ball.x, y: ball.y });
} else if (ball.skillType === 'shield') {
racer.shieldTimer = 6.0;
match.events.push({ type: 'shieldOn', racerId: racer.id, x: ball.x, y: ball.y });
} else if (ball.skillType === 'emp') {
racer.empFlashTimer = 0.38;
for (let eIdx = 0; eIdx < match.racers.length; eIdx++) {
const rival = match.racers[eIdx];
if (rival.id === racer.id || rival.finished) continue;
if (Math.hypot(rival.x - racer.x, rival.y - racer.y) <= 180) {
rival.stunTimer = Math.max(rival.stunTimer, 1.5);
rival.boostTimer = 0;
rival.magnetTimer = 0;
}
}
match.events.push({ type: 'empBlast', racerId: racer.id, x: racer.x, y: racer.y });
} else if (ball.skillType === 'slowtime') {
if (racer.isHuman) {
racer.slowTimeOthersTimer = 4.0;
}
match.events.push({ type: 'slowTime', racerId: racer.id, x: ball.x, y: ball.y });
} else if (ball.skillType === 'swap') {
const ahead = match.racers
.filter((cand) => cand.id !== racer.id && !cand.finished && cand.y < racer.y)
.sort((a, b) => b.y - a.y);
const pool = ahead.length > 0 ? ahead : match.racers.filter((cand) => cand.id !== racer.id && !cand.finished);
if (pool.length > 0) {
const target = pool[0];
const tx = target.x;
const ty = target.y;
target.x = racer.x;
target.y = racer.y;
racer.x = tx;
racer.y = ty;
racer.bumpCooldown = Math.max(racer.bumpCooldown, 0.45);
target.bumpCooldown = Math.max(target.bumpCooldown, 0.45);
match.events.push({
type: 'swapPosition',
racerId: racer.id,
targetId: target.id,
x: racer.x,
y: racer.y,
rivalX: target.x,
rivalY: target.y,
});
}
} else if (ball.skillType === 'jackpot') {
const addCount = Math.min(4, MAX_CARRY_BALLS - racer.carriedBalls.length);
for (let c = 0; c < addCount; c++) {
racer.carriedBalls.push({ value: 1, isGold: true });
}
racer.scoreCollected += addCount;
match.events.push({
type: 'pickup',
racerId: racer.id,
teamIndex: racer.teamIndex,
isGold: true,
count: addCount,
x: ball.x,
y: ball.y,
});
}
continue;
}
const addCount = Math.min(
ball.value,
MAX_CARRY_BALLS - racer.carriedBalls.length
);
for (let c = 0; c < addCount; c++) {
racer.carriedBalls.push({
value: 1,
isGold: ball.isGold,
});
}
racer.scoreCollected += addCount;
racer.comboCount = racer.comboTimer > 0 ? Math.min(8, racer.comboCount + 1) : 1;
racer.comboTimer = 2.6;
match.events.push({
type: 'pickup',
racerId: racer.id,
teamIndex: racer.teamIndex,
isGold: ball.isGold,
count: addCount,
combo: racer.comboCount,
x: ball.x,
y: ball.y,
});
if (racer.comboCount === 8 && racer.isHuman) {
racer.comboMaxCount = (racer.comboMaxCount || 0) + 1;
racer.bonusPoints = (racer.bonusPoints || 0) + 25;
racer.boostTimer = Math.max(racer.boostTimer, 0.8);
match.events.push({
type: 'comboMax',
racerId: racer.id,
x: racer.x,
y: racer.y,
});
}
}
}
}
if (racer.bumpCooldown <= 0 && !racer.finished) {
for (let sIdx = 0; sIdx < match.sweepers.length; sIdx++) {
const sw = match.sweepers[sIdx];
if (
Math.abs(racer.x - sw.x) < sw.width * 0.5 + RACER_RADIUS * 0.8 &&
Math.abs(racer.y - sw.y) < sw.height * 0.5 + RACER_RADIUS * 0.8
) {
racer.bumpCooldown = 0.85;
racer.stunTimer = 0.35;
racer.knockVy = racer.y >= sw.y ? 260 : -260;
racer.knockVx = sw.vx > 0 ? 120 : -120;
scatterCarriedBalls(match, racer, 2);
match.events.push({
type: 'bump',
racerId: racer.id,
x: racer.x,
y: racer.y,
});
break;
}
}
}
}
for (let i = 0; i < match.racers.length; i++) {
const a = match.racers[i];
if (a.finished) continue;
for (let j = i + 1; j < match.racers.length; j++) {
const b = match.racers[j];
if (b.finished) continue;
const dx = b.x - a.x;
const dy = b.y - a.y;
const dist = Math.hypot(dx, dy);
const minDist = RACER_RADIUS * 2;
if (dist < minDist) {
const nx = dist > 0.01 ? dx / dist : 1;
const ny = dist > 0.01 ? dy / dist : 0;
const overlap = (minDist - dist) * 0.5;
a.x -= nx * overlap;
a.y -= ny * overlap;
b.x += nx * overlap;
b.y += ny * overlap;
if (a.bumpCooldown <= 0 && b.bumpCooldown <= 0) {
if (a.carriedBalls.length > b.carriedBalls.length && b.carriedBalls.length > 0) {
if (b.shieldTimer > 0) {
b.shieldTimer = 0;
b.bumpCooldown = 0.8;
match.events.push({ type: 'shieldPop', racerId: b.id, x: b.x, y: b.y });
continue;
}
const stolen = a.carriedBalls.length < MAX_CARRY_BALLS ? b.carriedBalls.pop() : null;
if (stolen) {
a.carriedBalls.push({ value: 1, isGold: Boolean(stolen.isGold) });
a.scoreCollected += 1;
if (a.isHuman && b.isBounty && !a.bountyClaimed) {
a.bountyClaimed = true;
a.bonusPoints = (a.bonusPoints || 0) + 50;
match.events.push({ type: 'bountyClaimed', racerId: a.id, x: b.x, y: b.y });
}
}
b.bumpCooldown = 0.9;
b.stunTimer = 0.35;
b.knockVx = nx * 290;
b.knockVy = ny * 290;
if (b.carriedBalls.length > 0) scatterCarriedBalls(match, b, b.carriedBalls.length);
if (a.isHuman || b.isHuman) match.hitStopTimer = 0.045;
match.events.push({ type: 'bump', racerId: b.id, byId: a.id, stolen: stolen ? 1 : 0, x: b.x, y: b.y });
} else if (b.carriedBalls.length > a.carriedBalls.length && a.carriedBalls.length > 0) {
if (a.shieldTimer > 0) {
a.shieldTimer = 0;
a.bumpCooldown = 0.8;
match.events.push({ type: 'shieldPop', racerId: a.id, x: a.x, y: a.y });
continue;
}
const stolen = b.carriedBalls.length < MAX_CARRY_BALLS ? a.carriedBalls.pop() : null;
if (stolen) {
b.carriedBalls.push({ value: 1, isGold: Boolean(stolen.isGold) });
b.scoreCollected += 1;
if (b.isHuman && a.isBounty && !b.bountyClaimed) {
b.bountyClaimed = true;
b.bonusPoints = (b.bonusPoints || 0) + 50;
match.events.push({ type: 'bountyClaimed', racerId: b.id, x: a.x, y: a.y });
}
}
a.bumpCooldown = 0.9;
a.stunTimer = 0.35;
a.knockVx = -nx * 290;
a.knockVy = -ny * 290;
if (a.carriedBalls.length > 0) scatterCarriedBalls(match, a, a.carriedBalls.length);
if (a.isHuman || b.isHuman) match.hitStopTimer = 0.045;
match.events.push({ type: 'bump', racerId: a.id, byId: b.id, stolen: stolen ? 1 : 0, x: a.x, y: a.y });
}
}
}
}
}
const liveStandings = getStandings(match);
const liveHumanRank = liveStandings.findIndex((r) => r.isHuman) + 1;
if (liveHumanRank > 0 && match.elapsedTime > 1.2) {
if (liveHumanRank < (match.lastHumanRank || 4)) {
match.events.push({
type: 'overtake',
racerId: 0,
oldRank: match.lastHumanRank,
newRank: liveHumanRank,
x: match.racers[0].x,
y: match.racers[0].y,
});
}
match.lastHumanRank = liveHumanRank;
}
}
function getStandings(match) {
return match.racers.slice().sort((a, b) => {
if (a.finished && b.finished) return a.finishTime - b.finishTime;
if (a.finished) return -1;
if (b.finished) return 1;
return b.progress - a.progress;
});
}
function triggerServiceAce(match, meterPos) {
if (!match || !match.racers || !match.racers[0]) return false;
const p = Number(meterPos);
const hitSweetSpot = Number.isFinite(p) && p >= 0.34 && p <= 0.66;
match.serviceCountdown = 0;
if (hitSweetSpot) {
match.racers[0].boostTimer = Math.max(match.racers[0].boostTimer, 2.0);
match.events.push({
type: 'serviceAce',
racerId: 0,
x: match.racers[0].x,
y: match.racers[0].y,
});
return true;
}
return false;
}
function isPhotoFinishSlowMo(match) {
if (!match || !match.level || !Array.isArray(match.racers)) return false;
const fy = match.level.finishLineY;
for (let i = 0; i < match.racers.length; i++) {
const r = match.racers[i];
if (!r.finished && r.y - fy <= 55 && r.y - fy >= -10) {
return true;
}
}
return false;
}
return {
PLAYER_COLORS,
PLAYER_DARK_COLORS,
SEVEN_BALL_COLORS,
BALL_COMPOUNDS,
AI_ARCHETYPES,
UPGRADE_DEFS,
getUpgradeCost,
resolveTeamColors,
triggerServiceAce,
isPhotoFinishSlowMo,
RACER_RADIUS,
MAX_CARRY_BALLS,
SKILL_SPAWN_INTERVAL,
FREEZE_DURATION,
SKILL_TYPES,
DIFFICULTY_PRESETS,
createMatchState,
stepMatch,
applyFreezeTarget,
getStandings,
};
});;
(function (root, factory) {
const api = factory();
if (typeof module === 'object' && module.exports) {
module.exports = api;
}
root.TennisRace = root.TennisRace || {};
Object.assign(root.TennisRace, api);
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';
const THEME_AUDIO_PROFILES = {
forest: {
baseFreq: 523,
tempoMs: 420,
melody: [523, 659, 587, 784, 659, 523, 440, 587],
bass: [262, 0, 196, 0],
wave: 'triangle',
pickupWave: 'sine',
},
beach: {
baseFreq: 587,
tempoMs: 390,
melody: [523, 659, 784, 659, 587, 698, 784, 880],
bass: [262, 0, 294, 0],
wave: 'sine',
pickupWave: 'triangle',
},
desert: {
baseFreq: 440,
tempoMs: 440,
melody: [440, 466, 554, 466, 440, 392, 440, 0],
bass: [220, 0, 165, 0],
wave: 'triangle',
pickupWave: 'triangle',
},
ice: {
baseFreq: 740,
tempoMs: 400,
melody: [784, 988, 1175, 988, 880, 1046, 1175, 0],
bass: [392, 0, 330, 0],
wave: 'sine',
pickupWave: 'sine',
},
fire: {
baseFreq: 392,
tempoMs: 300,
melody: [294, 349, 440, 392, 294, 466, 440, 349],
bass: [147, 147, 175, 165],
wave: 'sawtooth',
pickupWave: 'triangle',
},
underwater: {
baseFreq: 392,
tempoMs: 480,
melody: [330, 392, 494, 392, 294, 392, 440, 0],
bass: [165, 0, 196, 0],
wave: 'sine',
pickupWave: 'sine',
},
sky: {
baseFreq: 659,
tempoMs: 410,
melody: [523, 659, 784, 988, 880, 784, 659, 587],
bass: [262, 0, 330, 0],
wave: 'triangle',
pickupWave: 'sine',
},
land: {
baseFreq: 494,
tempoMs: 370,
melody: [440, 523, 659, 523, 392, 494, 587, 494],
bass: [220, 0, 196, 0],
wave: 'triangle',
pickupWave: 'triangle',
},
mountain: {
baseFreq: 554,
tempoMs: 430,
melody: [392, 494, 587, 784, 659, 587, 494, 0],
bass: [196, 0, 247, 0],
wave: 'sine',
pickupWave: 'triangle',
},
};
function createSoundEngine() {
let ctx = null;
let masterGain = null;
let muted = false;
let unlocked = false;
let currentTheme = 'forest';
let ambientTimer = null;
let ambientStep = 0;
let pickupCombo = 0;
let lastPickupAt = 0;
let lastError = null;
let volume = 0.72;
function getAudioCtor() {
if (typeof window !== 'undefined') {
return window.AudioContext || window.webkitAudioContext || null;
}
if (typeof globalThis !== 'undefined') {
return globalThis.AudioContext || globalThis.webkitAudioContext || null;
}
return null;
}
function ensureContext() {
if (muted) return null;
if (!ctx) {
const AudioCtx = getAudioCtor();
if (!AudioCtx) return null;
try {
ctx = new AudioCtx();
masterGain = ctx.createGain();
masterGain.gain.value = muted ? 0 : volume;
if (typeof ctx.createDynamicsCompressor === 'function') {
const comp = ctx.createDynamicsCompressor();
comp.threshold.value = -12;
comp.knee.value = 20;
comp.ratio.value = 6;
masterGain.connect(comp);
comp.connect(ctx.destination);
} else {
masterGain.connect(ctx.destination);
}
} catch (err) {
lastError = String(err && err.message ? err.message : err);
ctx = null;
masterGain = null;
return null;
}
}
if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
try {
const maybePromise = ctx.resume();
if (maybePromise && typeof maybePromise.catch === 'function') {
maybePromise.catch(function (err) {
lastError = String(err && err.message ? err.message : err);
});
}
} catch (err) {
lastError = String(err && err.message ? err.message : err);
}
}
return ctx;
}
function unlock() {
const ac = ensureContext();
if (!ac) return false;
if (!unlocked) {
unlocked = true;
try {
if (typeof ac.createBuffer === 'function' && typeof ac.createBufferSource === 'function') {
const buf = ac.createBuffer(1, 1, ac.sampleRate || 44100);
const src = ac.createBufferSource();
src.buffer = buf;
src.connect(ac.destination);
src.start(0);
}
} catch (_err) {
}
}
return true;
}
function playTone(freq, endFreq, duration, type, volume, delaySec) {
const ac = ensureContext();
if (!ac || !masterGain) return false;
try {
const startAt = ac.currentTime + (delaySec || 0);
const dur = Math.max(0.03, duration || 0.1);
const peak = Math.max(0.005, Math.min(0.6, volume || 0.2));
const osc = ac.createOscillator();
const gain = ac.createGain();
osc.type = type || 'sine';
osc.frequency.setValueAtTime(Math.max(40, freq), startAt);
if (endFreq !== freq) {
osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startAt + dur);
}
gain.gain.setValueAtTime(0.0001, startAt);
gain.gain.linearRampToValueAtTime(peak, startAt + Math.min(0.015, dur * 0.25));
gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
osc.connect(gain);
gain.connect(masterGain);
osc.start(startAt);
osc.stop(startAt + dur + 0.02);
return true;
} catch (err) {
lastError = String(err && err.message ? err.message : err);
return false;
}
}
function stopAmbient() {
if (ambientTimer !== null) {
clearInterval(ambientTimer);
ambientTimer = null;
}
}
function playAmbientPulse() {
if (muted) return;
if (!ctx || ctx.state === 'suspended') {
ensureContext();
}
const profile = THEME_AUDIO_PROFILES[currentTheme] || THEME_AUDIO_PROFILES.forest;
const melodyNote = profile.melody[ambientStep % profile.melody.length];
const bassNote = profile.bass[ambientStep % profile.bass.length];
ambientStep += 1;
if (melodyNote > 0) {
if (currentTheme === 'underwater') {
playTone(melodyNote * 0.9, melodyNote * 1.15, 0.34, 'sine', 0.085);
} else if (currentTheme === 'fire') {
playTone(melodyNote, melodyNote * 0.96, 0.22, 'sawtooth', 0.055);
} else if (currentTheme === 'ice' || currentTheme === 'mountain') {
playTone(melodyNote, melodyNote * 1.005, 0.36, 'sine', 0.08);
} else {
playTone(melodyNote, melodyNote * 1.01, 0.3, profile.wave, 0.075);
}
}
if (bassNote > 0) {
playTone(bassNote, bassNote * 0.99, 0.3, 'triangle', 0.09);
}
}
function startAmbient(theme) {
if (theme) currentTheme = theme;
stopAmbient();
if (muted) return;
ensureContext();
ambientStep = 0;
playAmbientPulse();
const profile = THEME_AUDIO_PROFILES[currentTheme] || THEME_AUDIO_PROFILES.forest;
ambientTimer = setInterval(playAmbientPulse, profile.tempoMs);
}
return {
isMuted: function () {
return muted;
},
getVolume: function () {
return volume;
},
setVolume: function (nextVol) {
const clamped = Math.max(0, Math.min(1, Number(nextVol)));
if (!Number.isFinite(clamped)) return;
volume = clamped;
muted = volume <= 0.001;
if (masterGain && ctx) {
try {
masterGain.gain.setValueAtTime(muted ? 0 : volume, ctx.currentTime);
} catch (_err) {
masterGain.gain.value = muted ? 0 : volume;
}
}
if (muted) {
stopAmbient();
}
},
getState: function () {
return {
muted,
volume,
unlocked,
currentTheme,
contextState: ctx ? ctx.state : 'uninitialized',
ambientRunning: ambientTimer !== null,
lastError,
};
},
setMuted: function (nextMuted) {
muted = Boolean(nextMuted);
if (muted) {
stopAmbient();
} else {
unlock();
playTone(587, 784, 0.12, 'triangle', 0.22);
}
},
setLevelTheme: function (theme) {
currentTheme = theme || 'forest';
},
startAmbient,
stopAmbient,
unlock,
playStart: function () {
unlock();
playTone(440, 440, 0.12, 'triangle', 0.24, 0);
playTone(554, 554, 0.12, 'triangle', 0.24, 0.11);
playTone(659, 880, 0.24, 'triangle', 0.28, 0.22);
},
playPickup: function (isGold, theme) {
const activeTheme = theme || currentTheme;
const profile = THEME_AUDIO_PROFILES[activeTheme] || THEME_AUDIO_PROFILES.forest;
const now = Date.now();
if (now - lastPickupAt < 1200) {
pickupCombo = Math.min(7, pickupCombo + 1);
} else {
pickupCombo = 0;
}
lastPickupAt = now;
const comboMult = 1 + pickupCombo * 0.07;
if (isGold) {
playTone(profile.baseFreq * 1.1 * comboMult, profile.baseFreq * 1.5 * comboMult, 0.14, 'triangle', 0.3, 0);
playTone(profile.baseFreq * 1.5 * comboMult, profile.baseFreq * 2.0 * comboMult, 0.18, 'sine', 0.28, 0.06);
} else if (activeTheme === 'underwater') {
playTone(300 * comboMult, 640 * comboMult, 0.14, 'sine', 0.28);
} else if (activeTheme === 'ice' || activeTheme === 'sky') {
playTone(profile.baseFreq * comboMult, profile.baseFreq * 1.48 * comboMult, 0.13, 'sine', 0.24);
} else if (activeTheme === 'fire') {
playTone(profile.baseFreq * comboMult, profile.baseFreq * 1.65 * comboMult, 0.13, 'triangle', 0.26);
} else {
playTone(profile.baseFreq * 0.9 * comboMult, profile.baseFreq * 1.42 * comboMult, 0.13, profile.pickupWave, 0.26);
}
},
playBridgeTile: function (style) {
if (style === 'boat') {
playTone(210, 360, 0.12, 'sine', 0.25);
} else if (style === 'leaves') {
playTone(360, 560, 0.1, 'sine', 0.22);
} else if (style === 'brick') {
playTone(185, 290, 0.09, 'square', 0.18);
} else {
playTone(290, 440, 0.11, 'triangle', 0.24);
}
},
playDash: function () {
playTone(320, 120, 0.19, 'sawtooth', 0.18);
},
playSqueak: function () {
if (muted) return;
const c = ensureContext();
if (!c || !masterGain) return;
try {
const t0 = c.currentTime;
const osc = c.createOscillator();
const mod = c.createOscillator();
const modGain = c.createGain();
const g = c.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(1650, t0);
osc.frequency.exponentialRampToValueAtTime(2450, t0 + 0.06);
osc.frequency.exponentialRampToValueAtTime(1400, t0 + 0.13);
mod.type = 'triangle';
mod.frequency.setValueAtTime(55, t0);
modGain.gain.setValueAtTime(140, t0);
g.gain.setValueAtTime(0.001, t0);
g.gain.linearRampToValueAtTime(0.11, t0 + 0.015);
g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.14);
mod.connect(modGain);
modGain.connect(osc.frequency);
osc.connect(g);
g.connect(masterGain);
mod.start(t0);
osc.start(t0);
mod.stop(t0 + 0.15);
osc.stop(t0 + 0.15);
} catch (_err) {
}
},
playBoost: function () {
playTone(523, 1046, 0.22, 'triangle', 0.28);
},
playMagnet: function () {
playTone(440, 880, 0.16, 'sine', 0.25, 0);
playTone(659, 1175, 0.19, 'triangle', 0.24, 0.08);
},
playFreezeReady: function () {
playTone(740, 1175, 0.16, 'sine', 0.28, 0);
playTone(988, 1480, 0.18, 'triangle', 0.24, 0.07);
},
playFreezeHit: function () {
playTone(1046, 330, 0.28, 'triangle', 0.3, 0);
},
playBump: function () {
playTone(170, 58, 0.2, 'square', 0.24);
},
playZoneClear: function () {
playTone(523, 659, 0.16, 'triangle', 0.26, 0);
playTone(659, 880, 0.2, 'triangle', 0.28, 0.1);
},
playVictory: function (wonFirst) {
const notes = wonFirst ? [523, 659, 784, 1046] : [440, 523, 659];
notes.forEach(function (f, idx) {
playTone(f, f * 1.02, 0.26, 'triangle', 0.3, idx * 0.11);
});
},
playChapterPromotion: function () {
const fanfare = [523, 659, 784, 1046, 1318];
fanfare.forEach(function (f, idx) {
playTone(f, f * 1.03, 0.32, 'triangle', 0.32, idx * 0.1);
});
},
playComboNote: function (step) {
const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
const idx = Math.max(0, Math.min(scale.length - 1, (Math.floor(Number(step) || 1) - 1)));
const freq = scale[idx];
playTone(freq, freq * 1.01, 0.14, 'triangle', 0.24, 0);
if (idx === scale.length - 1) {
playTone(freq * 1.25, freq * 1.5, 0.22, 'sine', 0.26, 0.06);
}
},
playBarrierBreak: function () {
playTone(190, 62, 0.18, 'sawtooth', 0.28, 0);
playTone(540, 210, 0.11, 'square', 0.16, 0.02);
},
playNearMiss: function () {
if (muted) return;
const c = ensureContext();
if (!c || !masterGain) return;
try {
const duration = 0.22;
const n = Math.floor(c.sampleRate * duration);
const buf = c.createBuffer(1, n, c.sampleRate);
const data = buf.getChannelData(0);
for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
const src = c.createBufferSource();
src.buffer = buf;
const filter = c.createBiquadFilter();
filter.type = 'bandpass';
filter.frequency.setValueAtTime(900, c.currentTime);
filter.frequency.exponentialRampToValueAtTime(3600, c.currentTime + duration);
filter.Q.value = 1.6;
const g = c.createGain();
g.gain.setValueAtTime(0.22, c.currentTime);
g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
src.connect(filter);
filter.connect(g);
g.connect(masterGain);
src.start();
src.stop(c.currentTime + duration + 0.02);
} catch (_err) {
}
},
playHazard: function (type) {
if (type === 'ice') playTone(760, 1280, 0.18, 'sine', 0.14);
else if (type === 'lava') playTone(210, 88, 0.22, 'sawtooth', 0.22);
else if (type === 'sand') playTone(165, 110, 0.12, 'triangle', 0.1);
else if (type === 'current') playTone(340, 510, 0.14, 'sine', 0.1);
},
playSpinTick: function () {
playTone(680, 520, 0.04, 'square', 0.1);
},
playShieldPop: function () {
playTone(620, 1240, 0.16, 'sine', 0.22);
},
playEmp: function () {
playTone(420, 72, 0.3, 'sawtooth', 0.28);
playTone(980, 180, 0.22, 'square', 0.16, 0.04);
},
playSlowTime: function () {
playTone(540, 180, 0.35, 'triangle', 0.26);
},
playOvertake: function () {
playTone(523, 784, 0.14, 'triangle', 0.24, 0);
playTone(784, 1046, 0.16, 'sine', 0.22, 0.06);
},
playBallShower: function () {
[523, 659, 784, 988].forEach(function (f, i) {
playTone(f, f * 1.1, 0.11, 'sine', 0.18, i * 0.055);
});
},
playUnlockFanfare: function () {
[523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
playTone(f, f * 1.02, 0.22, 'triangle', 0.26, i * 0.09);
});
},
playSwap: function () {
playTone(320, 960, 0.16, 'sine', 0.24, 0);
playTone(960, 420, 0.14, 'triangle', 0.2, 0.07);
},
playBridgeComplete: function () {
[587.33, 783.99, 1046.5].forEach(function (f, i) {
playTone(f, f * 1.03, 0.18, 'triangle', 0.22, i * 0.055);
});
},
playJumpLaunch: function () {
playTone(260, 880, 0.24, 'sine', 0.24, 0);
playTone(420, 1120, 0.2, 'triangle', 0.16, 0.05);
},
startAmbience: function (theme) {
if (muted) return;
const c = ensureContext();
if (!c || !masterGain) return;
try {
if (this._ambSrc) {
try { this._ambSrc.stop(); } catch (_e) {}
this._ambSrc = null;
}
const len = c.sampleRate * 2;
const buf = c.createBuffer(1, len, c.sampleRate);
const data = buf.getChannelData(0);
for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
const src = c.createBufferSource();
src.buffer = buf;
src.loop = true;
const filter = c.createBiquadFilter();
if (theme === 'beach' || theme === 'underwater') {
filter.type = 'lowpass';
filter.frequency.value = 340;
} else if (theme === 'ice' || theme === 'mountain') {
filter.type = 'bandpass';
filter.frequency.value = 1150;
filter.Q.value = 3.2;
} else if (theme === 'fire') {
filter.type = 'bandpass';
filter.frequency.value = 620;
filter.Q.value = 1.6;
} else {
filter.type = 'lowpass';
filter.frequency.value = 520;
}
const g = c.createGain();
g.gain.value = 0.032;
src.connect(filter);
filter.connect(g);
g.connect(masterGain);
src.start();
this._ambSrc = src;
} catch (_err) {
}
},
stopAmbience: function () {
if (this._ambSrc) {
try { this._ambSrc.stop(); } catch (_e) {}
this._ambSrc = null;
}
},
playCrowdCheer: function () {
if (muted) return;
const c = ensureContext();
if (!c || !masterGain) return;
try {
const duration = 0.95;
const sampleCount = Math.floor(c.sampleRate * duration);
const buffer = c.createBuffer(1, sampleCount, c.sampleRate);
const data = buffer.getChannelData(0);
for (let i = 0; i < sampleCount; i++) {
data[i] = (Math.random() * 2 - 1) * 0.7;
}
const src = c.createBufferSource();
src.buffer = buffer;
const filter = c.createBiquadFilter();
filter.type = 'bandpass';
filter.frequency.setValueAtTime(650, c.currentTime);
filter.frequency.linearRampToValueAtTime(1450, c.currentTime + 0.35);
filter.frequency.exponentialRampToValueAtTime(750, c.currentTime + duration);
filter.Q.value = 1.4;
const gain = c.createGain();
gain.gain.setValueAtTime(0.001, c.currentTime);
gain.gain.linearRampToValueAtTime(0.28, c.currentTime + 0.18);
gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
src.connect(filter);
filter.connect(gain);
gain.connect(masterGain);
src.start();
src.stop(c.currentTime + duration + 0.04);
} catch (err) {
lastError = String((err && err.message) || err);
}
},
};
}
return {
THEME_AUDIO_PROFILES,
createSoundEngine,
};
});;
(function (root) {
'use strict';
const THEME_PALETTES = {
forest: {
canyonTop: '#071D12',
canyonBottom: '#103421',
ambientColor: 'rgba(187, 247, 130, 0.16)',
apron: '#1D4D2B',
courtA: '#227245',
courtB: '#1C623B',
line: 'rgba(244, 252, 238, 0.78)',
border: '#102C19',
bridgeDeck: 'rgba(34, 26, 18, 0.62)',
decorKind: 'forest',
},
beach: {
canyonTop: '#064A66',
canyonBottom: '#0C7D9C',
ambientColor: 'rgba(255, 255, 255, 0.25)',
apron: '#DFBC7A',
courtA: '#178B9C',
courtB: '#147B8A',
line: 'rgba(255, 251, 235, 0.82)',
border: '#9C7B42',
bridgeDeck: 'rgba(92, 62, 34, 0.62)',
decorKind: 'beach',
},
desert: {
canyonTop: '#47210F',
canyonBottom: '#7B3D1B',
ambientColor: 'rgba(253, 211, 142, 0.16)',
apron: '#D6894C',
courtA: '#C25B33',
courtB: '#B14F2B',
line: 'rgba(255, 245, 230, 0.78)',
border: '#6E3316',
bridgeDeck: 'rgba(68, 35, 16, 0.62)',
decorKind: 'desert',
},
ice: {
canyonTop: '#071B30',
canyonBottom: '#0F365B',
ambientColor: 'rgba(224, 242, 254, 0.24)',
apron: '#C6E7FA',
courtA: '#3C8EC7',
courtB: '#327DB3',
line: 'rgba(240, 249, 255, 0.88)',
border: '#1E4C78',
bridgeDeck: 'rgba(14, 46, 78, 0.62)',
decorKind: 'ice',
},
fire: {
canyonTop: '#1E0503',
canyonBottom: '#571206',
ambientColor: 'rgba(251, 146, 60, 0.34)',
apron: '#261D21',
courtA: '#5E1A14',
courtB: '#4B1410',
line: 'rgba(255, 186, 102, 0.82)',
border: '#140C0E',
bridgeDeck: 'rgba(20, 12, 14, 0.74)',
decorKind: 'fire',
},
underwater: {
canyonTop: '#032338',
canyonBottom: '#084B68',
ambientColor: 'rgba(103, 232, 249, 0.25)',
apron: '#0E5D75',
courtA: '#0E7B8C',
courtB: '#0B6877',
line: 'rgba(207, 250, 254, 0.82)',
border: '#063345',
bridgeDeck: 'rgba(4, 38, 56, 0.62)',
decorKind: 'underwater',
},
sky: {
canyonTop: '#1E4E8C',
canyonBottom: '#4BA3E3',
ambientColor: 'rgba(255, 255, 255, 0.45)',
apron: '#E0F2FE',
courtA: '#2D6FB3',
courtB: '#255F9C',
line: 'rgba(255, 255, 255, 0.88)',
border: '#1A4473',
bridgeDeck: 'rgba(255, 255, 255, 0.26)',
decorKind: 'sky',
},
land: {
canyonTop: '#243D1C',
canyonBottom: '#43692A',
ambientColor: 'rgba(254, 240, 138, 0.2)',
apron: '#7A5434',
courtA: '#3C8742',
courtB: '#337538',
line: 'rgba(255, 250, 235, 0.82)',
border: '#4A311D',
bridgeDeck: 'rgba(72, 48, 28, 0.62)',
decorKind: 'land',
},
mountain: {
canyonTop: '#1C2636',
canyonBottom: '#3D4E63',
ambientColor: 'rgba(226, 232, 240, 0.28)',
apron: '#64748B',
courtA: '#475D73',
courtB: '#3C4F63',
line: 'rgba(241, 245, 249, 0.86)',
border: '#253140',
bridgeDeck: 'rgba(30, 41, 59, 0.68)',
decorKind: 'mountain',
},
};
THEME_PALETTES.grass = THEME_PALETTES.forest;
THEME_PALETTES.clay = THEME_PALETTES.desert;
THEME_PALETTES.hard = THEME_PALETTES.ice;
THEME_PALETTES.night = THEME_PALETTES.fire;
function createRenderer(canvas) {
const ctx = canvas.getContext('2d');
const particles = [];
const floatingTexts = [];
const driftTrails = [];
const trailCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const trailCtx = trailCanvas ? trailCanvas.getContext('2d') : null;
let trailArenaW = 0;
let trailArenaH = 0;
const biomePatternCache = {};
function getBiomePattern(theme) {
if (typeof document === 'undefined' || !ctx.createPattern) return null;
if (biomePatternCache[theme] !== undefined) return biomePatternCache[theme];
const patCanvas = document.createElement('canvas');
patCanvas.width = 64;
patCanvas.height = 64;
const pctx = patCanvas.getContext('2d');
if (!pctx) {
biomePatternCache[theme] = null;
return null;
}
if (theme === 'forest' || theme === 'land') {
pctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
pctx.fillRect(0, 0, 32, 64);
} else if (theme === 'desert' || theme === 'beach') {
pctx.strokeStyle = 'rgba(255, 245, 200, 0.08)';
pctx.lineWidth = 2;
pctx.beginPath();
pctx.moveTo(0, 20);
pctx.quadraticCurveTo(32, 4, 64, 20);
pctx.moveTo(0, 52);
pctx.quadraticCurveTo(32, 36, 64, 52);
pctx.stroke();
} else if (theme === 'ice' || theme === 'mountain') {
pctx.strokeStyle = 'rgba(224, 242, 254, 0.09)';
pctx.lineWidth = 1.5;
pctx.beginPath();
pctx.moveTo(0, 32);
pctx.lineTo(32, 0);
pctx.lineTo(64, 32);
pctx.lineTo(32, 64);
pctx.closePath();
pctx.stroke();
} else if (theme === 'fire') {
pctx.strokeStyle = 'rgba(251, 146, 60, 0.11)';
pctx.lineWidth = 1.6;
pctx.beginPath();
pctx.moveTo(8, 0);
pctx.lineTo(26, 26);
pctx.lineTo(18, 46);
pctx.lineTo(44, 64);
pctx.stroke();
} else {
pctx.strokeStyle = 'rgba(186, 230, 253, 0.08)';
pctx.lineWidth = 1.5;
pctx.beginPath();
pctx.arc(32, 32, 18, 0, Math.PI * 2);
pctx.stroke();
}
biomePatternCache[theme] = ctx.createPattern(patCanvas, 'repeat');
return biomePatternCache[theme];
}
let cameraY = 0;
let cameraInitialized = false;
let shakeTimer = 0;
let shakeIntensity = 0;
function triggerShake(intensity, duration) {
shakeIntensity = Math.max(shakeIntensity, intensity);
shakeTimer = Math.max(shakeTimer, duration);
}
function spawnBurst(x, y, color, count) {
for (let i = 0; i < count; i++) {
const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
const speed = 60 + Math.random() * 145;
particles.push({
x,
y,
vx: Math.cos(angle) * speed,
vy: Math.sin(angle) * speed,
life: 0.35 + Math.random() * 0.2,
maxLife: 0.55,
radius: 3 + Math.random() * 3.2,
color,
});
}
}
function spawnLabel(x, y, text, color) {
floatingTexts.push({
x,
y,
vy: -52,
text,
color,
life: 0.8,
maxLife: 0.8,
});
}
const stackLag = new Map();
let camZoom = 1.0;
function resetEffects() {
particles.length = 0;
floatingTexts.length = 0;
driftTrails.length = 0;
if (trailCtx && trailCanvas) {
trailCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
}
stackLag.clear();
cameraInitialized = false;
camZoom = 1.0;
shakeTimer = 0;
shakeIntensity = 0;
}
function processMatchEvents(match) {
const colors = root.TennisRace.PLAYER_COLORS;
for (let i = 0; i < match.events.length; i++) {
const ev = match.events[i];
if (ev.type === 'pickup') {
spawnBurst(ev.x, ev.y, ev.isGold ? '#FFE047' : colors[ev.teamIndex], 6);
spawnBurst(ev.x, ev.y, '#FFFFFF', 8);
if (ev.racerId === 0) {
const comboTag = ev.combo && ev.combo >= 2 ? ` x${ev.combo}!` : '';
spawnLabel(
ev.x,
ev.y - 12,
(ev.isGold ? '+2 BALLS!' : '+1') + comboTag,
ev.combo >= 3 ? '#FDBA74' : ev.isGold ? '#FFE047' : '#E8FF7A'
);
}
} else if (ev.type === 'bridgeSlot') {
spawnBurst(ev.x, ev.y, colors[ev.teamIndex], 6);
if (ev.racerId === 0) {
triggerShake(2.2, 0.06);
}
} else if (ev.type === 'bump') {
spawnBurst(ev.x, ev.y, '#FFFFFF', 11);
spawnLabel(
ev.x,
ev.y - 18,
ev.stolen ? 'STEAL +1!' : 'BUMP!',
ev.stolen ? '#4ADE80' : '#FFDE59'
);
triggerShake(4.2, 0.09);
} else if (ev.type === 'boost') {
spawnBurst(ev.x, ev.y, '#38BDF8', 8);
if (ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 14, 'SPEED BOOST!', '#67E8F9');
}
} else if (ev.type === 'snapBoost') {
spawnBurst(ev.x, ev.y, '#FACC15', 10);
if (ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 16, 'SNAP BOOST!', '#FDE047');
}
} else if (ev.type === 'serviceAce') {
spawnBurst(ev.x, ev.y, '#4ADE80', 14);
spawnLabel(ev.x, ev.y - 18, 'SERVICE ACE!', '#86EFAC');
triggerShake(3.0, 0.08);
} else if (ev.type === 'magnet') {
spawnBurst(ev.x, ev.y, '#38BDF8', 12);
if (ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 16, 'BALL MAGNET!', '#7DD3FC');
}
} else if (ev.type === 'freezeReady') {
spawnBurst(ev.x, ev.y, '#BAE6FD', 14);
spawnLabel(ev.x, ev.y - 18, 'FREEZE READY [1-3]!', '#BAE6FD');
} else if (ev.type === 'freezeApplied') {
spawnBurst(ev.x, ev.y, '#E0F2FE', 16);
spawnLabel(ev.x, ev.y - 24, 'FROZEN 5s!', '#7DD3FC');
triggerShake(3.0, 0.08);
} else if (ev.type === 'skillSpawn') {
spawnBurst(ev.x, ev.y, '#FDE047', 10);
spawnLabel(ev.x, ev.y - 18, ev.skillType.toUpperCase() + ' BALL!', '#FEF08A');
} else if (ev.type === 'zoneEnter' && ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 24, 'STAGE CLEAR!', '#D4F023');
} else if (ev.type === 'barrierBreak') {
spawnBurst(ev.x, ev.y, ev.style === 'ice' ? '#BAE6FD' : '#F59E0B', 14);
if (ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 18, ev.freeSmash ? 'SMASH! +30' : 'CRUSH! +30', '#FCD34D');
triggerShake(4.8, 0.11);
}
} else if (ev.type === 'nearMiss' && ev.racerId === 0) {
spawnBurst((ev.x + ev.rivalX) * 0.5, (ev.y + ev.rivalY) * 0.5, '#67E8F9', 9);
spawnLabel(ev.x, ev.y - 20, 'CLOSE PASS! +15', '#67E8F9');
} else if (ev.type === 'hazardHit' && ev.hazard === 'lava') {
spawnBurst(ev.x, ev.y, '#FB923C', 12);
if (ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 20, 'LAVA BURN!', '#F97316');
triggerShake(4.0, 0.1);
}
} else if (ev.type === 'comboMax' && ev.racerId === 0) {
spawnBurst(ev.x, ev.y, '#FDE047', 16);
spawnLabel(ev.x, ev.y - 28, 'ON FIRE! x8 +25', '#FEF08A');
triggerShake(3.2, 0.08);
} else if (ev.type === 'shieldOn' && ev.racerId === 0) {
spawnBurst(ev.x, ev.y, '#38BDF8', 12);
spawnLabel(ev.x, ev.y - 18, 'SHIELD 6s!', '#7DD3FC');
} else if (ev.type === 'shieldPop') {
spawnBurst(ev.x, ev.y, '#BAE6FD', 14);
spawnLabel(ev.x, ev.y - 18, 'BLOCKED!', '#E0F2FE');
} else if (ev.type === 'empBlast') {
spawnBurst(ev.x, ev.y, '#A855F7', 18);
spawnLabel(ev.x, ev.y - 22, 'EMP SHOCKWAVE!', '#D8B4FE');
triggerShake(5.0, 0.12);
} else if (ev.type === 'slowTime' && ev.racerId === 0) {
spawnBurst(ev.x, ev.y, '#60A5FA', 14);
spawnLabel(ev.x, ev.y - 22, 'SLOW-TIME 4s!', '#BFDBFE');
} else if (ev.type === 'bountyClaimed' && ev.racerId === 0) {
spawnBurst(ev.x, ev.y, '#FACC15', 16);
spawnLabel(ev.x, ev.y - 24, 'BOUNTY +50!', '#FEF08A');
} else if (ev.type === 'ballShower') {
spawnLabel(ev.x, ev.y - 36, 'BALL SHOWER!', '#FFE047');
} else if (ev.type === 'overtake' && ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 32, `OVERTAKE! #${ev.oldRank} → #${ev.newRank}`, '#FDE047');
} else if (ev.type === 'swapPosition') {
spawnBurst(ev.x, ev.y, '#FF2E93', 14);
spawnBurst(ev.rivalX, ev.rivalY, '#00E5FF', 14);
if (ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 24, 'SWAP!', '#FF77B7');
triggerShake(4.2, 0.1);
}
} else if (ev.type === 'bridgeComplete') {
spawnBurst(ev.x, ev.y, '#FFD700', 18);
if (ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 26, 'BRIDGE COMPLETE! +10', '#FFE047');
}
} else if (ev.type === 'airFlip') {
spawnBurst(ev.x, ev.y, '#00E5FF', 14);
if (ev.racerId === 0) {
spawnLabel(ev.x, ev.y - 24, 'AIR FLIP! +15', '#67E8F9');
triggerShake(3.2, 0.08);
}
}
}
}
function drawTennisBall(x, y, radius, fillColor, seamColor, rotation, withShadow) {
if (withShadow) {
ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
ctx.beginPath();
ctx.ellipse(x + 2, y + radius * 0.78, radius * 0.92, radius * 0.44, 0, 0, Math.PI * 2);
ctx.fill();
}
ctx.save();
ctx.translate(x, y);
ctx.rotate(rotation || 0);
ctx.fillStyle = fillColor;
ctx.beginPath();
ctx.arc(0, 0, radius, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
ctx.beginPath();
ctx.arc(-radius * 0.28, -radius * 0.28, radius * 0.36, 0, Math.PI * 2);
ctx.fill();
ctx.save();
ctx.beginPath();
ctx.arc(0, 0, Math.max(1, radius - 0.8), 0, Math.PI * 2);
ctx.clip();
ctx.strokeStyle = seamColor || 'rgba(255, 255, 255, 0.94)';
ctx.lineWidth = Math.max(1.2, radius * 0.17);
ctx.lineCap = 'round';
ctx.beginPath();
ctx.arc(-radius * 0.88, 0, radius * 0.82, -0.75, 0.75);
ctx.stroke();
ctx.beginPath();
ctx.arc(radius * 0.88, 0, radius * 0.82, Math.PI - 0.75, Math.PI + 0.75);
ctx.stroke();
ctx.restore();
ctx.strokeStyle = 'rgba(10, 18, 12, 0.42)';
ctx.lineWidth = 1.1;
ctx.beginPath();
ctx.arc(0, 0, radius, 0, Math.PI * 2);
ctx.stroke();
ctx.restore();
}
function drawRoundedRect(x, y, w, h, r) {
const rr = Math.min(r, w * 0.5, h * 0.5);
ctx.beginPath();
ctx.moveTo(x + rr, y);
ctx.lineTo(x + w - rr, y);
ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
ctx.lineTo(x + w, y + h - rr);
ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
ctx.lineTo(x + rr, y + h);
ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
ctx.lineTo(x, y + rr);
ctx.quadraticCurveTo(x, y, x + rr, y);
ctx.closePath();
}
function traceZonePolygon(zone, padX, offsetY) {
const getBounds = root.TennisRace.getZoneXBoundsAtY;
const steps = zone.shape === 'rect' ? 2 : 24;
const top = zone.yTop + (offsetY || 0);
const bottom = zone.yBottom + (offsetY || 0);
const span = bottom - top;
ctx.beginPath();
for (let i = 0; i <= steps; i++) {
const ySample = zone.yTop + (zone.yBottom - zone.yTop) * (i / steps);
const b = getBounds(zone, ySample);
const x = b.xMin - padX;
const y = top + span * (i / steps);
if (i === 0) ctx.moveTo(x, y);
else ctx.lineTo(x, y);
}
for (let i = steps; i >= 0; i--) {
const ySample = zone.yTop + (zone.yBottom - zone.yTop) * (i / steps);
const b = getBounds(zone, ySample);
const x = b.xMax + padX;
const y = top + span * (i / steps);
ctx.lineTo(x, y);
}
ctx.closePath();
}
function drawBiomeDecorOnZone(zone, palette, time) {
const getBounds = root.TennisRace.getZoneXBoundsAtY;
const sideYs = [0.22, 0.52, 0.82];
const kind = palette.decorKind;
for (let s = 0; s < sideYs.length; s++) {
const py = zone.yTop + (zone.yBottom - zone.yTop) * sideYs[s];
const b = getBounds(zone, py);
const leftX = b.xMin - 28;
const rightX = b.xMax + 28;
const spots = [
{ x: leftX, flip: -1, idx: s },
{ x: rightX, flip: 1, idx: s + 3 },
];
for (let k = 0; k < spots.length; k++) {
const sp = spots[k];
if (kind === 'forest') {
ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
ctx.beginPath();
ctx.ellipse(sp.x, py + 12, 19, 9, 0, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = sp.idx % 2 === 0 ? '#165B33' : '#1E723F';
ctx.beginPath();
ctx.arc(sp.x, py, 16, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#2E9655';
ctx.beginPath();
ctx.arc(sp.x - 4, py - 4, 9, 0, Math.PI * 2);
ctx.fill();
} else if (kind === 'beach') {
ctx.fillStyle = 'rgba(0,0,0,0.2)';
ctx.beginPath();
ctx.ellipse(sp.x, py + 10, 16, 8, 0, 0, Math.PI * 2);
ctx.fill();
if (sp.idx % 2 === 0) {
ctx.fillStyle = '#F97316';
ctx.beginPath();
ctx.arc(sp.x, py, 14, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#FEF3C7';
ctx.beginPath();
ctx.moveTo(sp.x, py);
ctx.arc(sp.x, py, 14, 0, Math.PI * 0.5);
ctx.lineTo(sp.x, py);
ctx.arc(sp.x, py, 14, Math.PI, Math.PI * 1.5);
ctx.fill();
} else {
ctx.fillStyle = '#16A34A';
for (let f = 0; f < 5; f++) {
const ang = (f * Math.PI * 2) / 5 + Math.sin(time * 1.5) * 0.06;
ctx.beginPath();
ctx.ellipse(
sp.x + Math.cos(ang) * 10,
py + Math.sin(ang) * 10,
10,
4,
ang,
0,
Math.PI * 2
);
ctx.fill();
}
}
} else if (kind === 'desert') {
ctx.fillStyle = 'rgba(0,0,0,0.22)';
ctx.beginPath();
ctx.ellipse(sp.x, py + 10, 14, 7, 0, 0, Math.PI * 2);
ctx.fill();
if (sp.idx % 2 === 0) {
ctx.fillStyle = '#3E7C44';
drawRoundedRect(sp.x - 4, py - 14, 8, 24, 4);
ctx.fill();
drawRoundedRect(sp.x - 12, py - 8, 9, 5, 2.5);
ctx.fill();
drawRoundedRect(sp.x + 3, py - 4, 9, 5, 2.5);
ctx.fill();
} else {
ctx.fillStyle = '#9A5430';
ctx.beginPath();
ctx.arc(sp.x, py + 2, 12, Math.PI, 0);
ctx.lineTo(sp.x + 12, py + 6);
ctx.lineTo(sp.x - 12, py + 6);
ctx.closePath();
ctx.fill();
}
} else if (kind === 'ice') {
ctx.fillStyle = '#BAE6FD';
ctx.beginPath();
ctx.moveTo(sp.x, py - 16);
ctx.lineTo(sp.x + 12, py + 6);
ctx.lineTo(sp.x - 12, py + 6);
ctx.closePath();
ctx.fill();
ctx.fillStyle = '#E0F2FE';
ctx.beginPath();
ctx.moveTo(sp.x, py - 16);
ctx.lineTo(sp.x + 5, py + 6);
ctx.lineTo(sp.x - 2, py + 6);
ctx.closePath();
ctx.fill();
} else if (kind === 'fire') {
const pulse = 0.7 + 0.3 * Math.sin(time * 5 + sp.idx);
ctx.fillStyle = '#2A1D21';
ctx.beginPath();
ctx.arc(sp.x, py + 2, 13, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = `rgba(251, 146, 60, ${pulse})`;
ctx.beginPath();
ctx.arc(sp.x, py + 1, 7, 0, Math.PI * 2);
ctx.fill();
} else if (kind === 'underwater') {
if (sp.idx % 2 === 0) {
ctx.strokeStyle = '#14B8A6';
ctx.lineWidth = 4;
ctx.lineCap = 'round';
ctx.beginPath();
ctx.moveTo(sp.x, py + 10);
ctx.quadraticCurveTo(sp.x + Math.sin(time * 3 + sp.idx) * 8, py - 2, sp.x, py - 14);
ctx.stroke();
} else {
ctx.fillStyle = '#FB7185';
ctx.beginPath();
ctx.arc(sp.x, py, 10, 0, Math.PI * 2);
ctx.arc(sp.x - 7, py - 5, 6, 0, Math.PI * 2);
ctx.arc(sp.x + 7, py - 4, 6, 0, Math.PI * 2);
ctx.fill();
}
} else if (kind === 'sky') {
ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
ctx.beginPath();
ctx.arc(sp.x, py, 11, 0, Math.PI * 2);
ctx.arc(sp.x - 9, py + 3, 8, 0, Math.PI * 2);
ctx.arc(sp.x + 9, py + 3, 8, 0, Math.PI * 2);
ctx.fill();
} else if (kind === 'land') {
ctx.fillStyle = '#15803D';
ctx.beginPath();
ctx.arc(sp.x, py, 12, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#FACC15';
ctx.beginPath();
ctx.arc(sp.x - 4, py - 3, 3, 0, Math.PI * 2);
ctx.arc(sp.x + 5, py + 2, 2.5, 0, Math.PI * 2);
ctx.fill();
} else if (kind === 'mountain') {
ctx.fillStyle = '#475569';
ctx.beginPath();
ctx.moveTo(sp.x, py - 18);
ctx.lineTo(sp.x + 15, py + 8);
ctx.lineTo(sp.x - 15, py + 8);
ctx.closePath();
ctx.fill();
ctx.fillStyle = '#F1F5F9';
ctx.beginPath();
ctx.moveTo(sp.x, py - 18);
ctx.lineTo(sp.x + 7, py - 5);
ctx.lineTo(sp.x - 7, py - 5);
ctx.closePath();
ctx.fill();
}
}
}
}
function drawCourtZone(zone, palette, isFinish, startY, finishLineY, time) {
const w = zone.xMax - zone.xMin;
const h = zone.yBottom - zone.yTop;
const getBounds = root.TennisRace.getZoneXBoundsAtY;
ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
traceZonePolygon(zone, 11, 24);
ctx.fill();
ctx.fillStyle = palette.border;
traceZonePolygon(zone, 9, 17);
ctx.fill();
ctx.fillStyle = palette.apron;
traceZonePolygon(zone, 9, -2);
ctx.fill();
ctx.save();
ctx.strokeStyle = palette.line;
ctx.globalAlpha = 0.42;
ctx.lineWidth = 2.6;
traceZonePolygon(zone, 9, -2);
ctx.stroke();
ctx.restore();
ctx.save();
traceZonePolygon(zone, 0, 0);
ctx.clip();
const stripes = 6;
const stripeH = h / stripes;
for (let s = 0; s < stripes; s++) {
ctx.fillStyle = s % 2 === 0 ? palette.courtA : palette.courtB;
ctx.fillRect(zone.xMin - 80, zone.yTop + s * stripeH, w + 160, stripeH + 1);
}
if (palette.decorKind === 'ice') {
ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
ctx.beginPath();
ctx.moveTo(zone.xMin + 80, zone.yTop);
ctx.lineTo(zone.xMin + 150, zone.yTop);
ctx.lineTo(zone.xMin + 40, zone.yBottom);
ctx.lineTo(zone.xMin - 30, zone.yBottom);
ctx.closePath();
ctx.fill();
}
ctx.strokeStyle = palette.line;
ctx.lineWidth = 2.4;
traceZonePolygon(zone, -18, 0);
ctx.stroke();
const midY = (zone.yTop + zone.yBottom) * 0.5;
const midBounds = getBounds(zone, midY);
const midX = (midBounds.xMin + midBounds.xMax) * 0.5;
ctx.lineWidth = 2;
ctx.beginPath();
ctx.moveTo(midBounds.xMin + 32, midY);
ctx.lineTo(midBounds.xMax - 32, midY);
ctx.moveTo(midX, zone.yTop + 42);
ctx.lineTo(midX, zone.yBottom - 42);
ctx.stroke();
if (zone.index === 0) {
ctx.strokeStyle = 'rgba(212, 240, 35, 0.52)';
ctx.lineWidth = 3;
ctx.setLineDash([12, 10]);
ctx.beginPath();
ctx.moveTo(zone.xMin + 30, startY + 20);
ctx.lineTo(zone.xMax - 30, startY + 20);
ctx.stroke();
ctx.setLineDash([]);
}
if (isFinish) {
const sq = 18;
const cols = Math.floor((w - 20) / sq);
for (let c = 0; c < cols; c++) {
for (let r = 0; r < 2; r++) {
ctx.fillStyle = (c + r) % 2 === 0 ? '#FFFFFF' : '#182430';
ctx.fillRect(zone.xMin + 10 + c * sq, finishLineY + r * sq, sq, sq);
}
}
}
ctx.restore();
if (zone.kind !== 'finish' && zone.shape !== 'rect') {
const topB = getBounds(zone, zone.yTop + 18);
const cx = (topB.xMin + topB.xMax) * 0.5;
ctx.fillStyle = 'rgba(10, 18, 28, 0.5)';
drawRoundedRect(cx - 46, zone.yBottom - 26, 92, 18, 9);
ctx.fill();
ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText(zone.shape.toUpperCase() + ' STAGE', cx, zone.yBottom - 17);
}
drawBiomeDecorOnZone(zone, palette, time);
}
function drawCanyonAtmosphere(match, palette, viewW, viewH, scale, cameraY) {
const t = match.elapsedTime;
const level = match.level;
const kind = palette.decorKind;
for (let g = 0; g < level.stageCount; g++) {
const yMid = (level.zones[g].yTop + level.zones[g + 1].yBottom) * 0.5;
if (kind === 'beach') {
ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
ctx.lineWidth = 3;
for (let r = 0; r < 5; r++) {
const wx = 120 + ((r * 180 + t * 34) % (level.arenaWidth - 220));
const wy = yMid - 55 + (r % 3) * 44;
ctx.beginPath();
ctx.moveTo(wx, wy);
ctx.quadraticCurveTo(wx + 24, wy - 7, wx + 48, wy);
ctx.stroke();
}
} else if (kind === 'ice') {
ctx.fillStyle = 'rgba(186, 230, 253, 0.2)';
for (let r = 0; r < 5; r++) {
const ix = 95 + ((r * 175 + t * 18) % (level.arenaWidth - 190));
const iy = yMid - 60 + (r % 3) * 48;
drawRoundedRect(ix, iy, 56, 20, 6);
ctx.fill();
}
} else if (kind === 'fire') {
const pulse = 0.24 + 0.14 * Math.sin(t * 4);
ctx.fillStyle = `rgba(251, 146, 60, ${pulse})`;
for (let r = 0; r < 6; r++) {
const fx = 90 + ((r * 160 + t * 44) % (level.arenaWidth - 180));
const fy = yMid - 55 + (r % 3) * 42;
drawRoundedRect(fx, fy, 64, 9, 4.5);
ctx.fill();
}
} else if (kind === 'sky') {
ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
for (let r = 0; r < 5; r++) {
const cx = 80 + ((r * 190 + t * 24) % (level.arenaWidth - 160));
const cy = yMid - 50 + (r % 3) * 44;
drawRoundedRect(cx, cy, 88, 22, 11);
ctx.fill();
}
} else if (kind === 'underwater') {
ctx.fillStyle = 'rgba(103, 232, 249, 0.16)';
for (let r = 0; r < 6; r++) {
const ux = 90 + ((r * 165 + t * 22) % (level.arenaWidth - 180));
const uy = yMid - 55 + (r % 3) * 44;
drawRoundedRect(ux, uy, 70, 12, 6);
ctx.fill();
}
} else {
ctx.fillStyle = palette.ambientColor;
for (let r = 0; r < 6; r++) {
const rx = 100 + ((r * 165 + t * 28) % (level.arenaWidth - 180));
const ry = yMid - 45 + (r % 3) * 38;
drawRoundedRect(rx, ry, 58, 5, 2.5);
ctx.fill();
}
}
}
if (kind === 'ice' || kind === 'fire' || kind === 'forest' || kind === 'underwater' || kind === 'mountain') {
ctx.save();
for (let p = 0; p < 16; p++) {
const rising = kind === 'fire' || kind === 'underwater';
const px = ((p * 97 + t * (rising ? -16 : 22)) % level.arenaWidth + level.arenaWidth) % level.arenaWidth;
const rawY = (p * 83 + t * (rising ? -52 : 38)) % (viewH / scale);
const baseY = cameraY + (rawY < 0 ? rawY + viewH / scale : rawY);
if (kind === 'underwater') {
ctx.strokeStyle = 'rgba(207, 250, 254, 0.55)';
ctx.lineWidth = 1.4;
ctx.beginPath();
ctx.arc(px, baseY, 3 + (p % 3), 0, Math.PI * 2);
ctx.stroke();
} else {
ctx.fillStyle =
kind === 'ice' || kind === 'mountain'
? 'rgba(240, 249, 255, 0.55)'
: kind === 'fire'
? 'rgba(253, 186, 116, 0.65)'
: 'rgba(217, 249, 157, 0.35)';
ctx.beginPath();
ctx.arc(px, baseY, kind === 'fire' ? 2.6 : 3, 0, Math.PI * 2);
ctx.fill();
}
}
ctx.restore();
}
}
function drawBridgeTile(style, cx, cy, tileW, tileH, isOwned, fillColor, darkColor) {
if (style === 'boat') {
const hw = tileW * 0.52;
const hh = tileH * 0.48;
const drawHull = function (ox, oy) {
ctx.beginPath();
ctx.moveTo(cx - hw + ox, cy + oy);
ctx.quadraticCurveTo(cx - hw * 0.55 + ox, cy - hh + oy, cx + ox, cy - hh + oy);
ctx.quadraticCurveTo(cx + hw * 0.55 + ox, cy - hh + oy, cx + hw + ox, cy + oy);
ctx.quadraticCurveTo(cx + hw * 0.55 + ox, cy + hh + oy, cx + ox, cy + hh + oy);
ctx.quadraticCurveTo(cx - hw * 0.55 + ox, cy + hh + oy, cx - hw + ox, cy + oy);
ctx.closePath();
};
if (!isOwned) {
ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
ctx.lineWidth = 1.2;
drawHull(0, 0);
ctx.fill();
ctx.stroke();
} else {
ctx.fillStyle = darkColor;
drawHull(0, 3.5);
ctx.fill();
ctx.fillStyle = fillColor;
drawHull(0, 0);
ctx.fill();
ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
ctx.lineWidth = 1.2;
drawHull(0, 0);
ctx.stroke();
}
return;
}
if (style === 'leaves') {
const rx = tileW * 0.5;
const ry = tileH * 0.48;
const drawLeaf = function (ox, oy) {
ctx.beginPath();
ctx.ellipse(cx + ox, cy + oy, rx, ry, 0, 0.22, Math.PI * 2 - 0.22);
ctx.lineTo(cx + ox, cy + oy);
ctx.closePath();
};
if (!isOwned) {
ctx.fillStyle = 'rgba(134, 239, 172, 0.1)';
ctx.strokeStyle = 'rgba(187, 247, 208, 0.28)';
ctx.lineWidth = 1.2;
drawLeaf(0, 0);
ctx.fill();
ctx.stroke();
} else {
ctx.fillStyle = darkColor;
drawLeaf(0, 3.5);
ctx.fill();
ctx.fillStyle = fillColor;
drawLeaf(0, 0);
ctx.fill();
ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
ctx.lineWidth = 1.3;
ctx.beginPath();
ctx.moveTo(cx - rx * 0.7, cy);
ctx.lineTo(cx + rx * 0.45, cy);
ctx.stroke();
}
return;
}
if (style === 'brick') {
if (!isOwned) {
ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
ctx.lineWidth = 1.3;
drawRoundedRect(cx - tileW * 0.5, cy - tileH * 0.5, tileW, tileH, 3);
ctx.fill();
ctx.stroke();
} else {
ctx.fillStyle = darkColor;
drawRoundedRect(cx - tileW * 0.5, cy - tileH * 0.5 + 3.5, tileW, tileH, 3);
ctx.fill();
ctx.fillStyle = fillColor;
drawRoundedRect(cx - tileW * 0.5, cy - tileH * 0.5, tileW, tileH, 3);
ctx.fill();
ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
ctx.lineWidth = 1.2;
ctx.strokeRect(cx - tileW * 0.5 + 2, cy - tileH * 0.5 + 2, tileW - 4, tileH - 4);
}
return;
}
const rungH = tileH * 0.76;
if (!isOwned) {
ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
ctx.lineWidth = 1.2;
drawRoundedRect(cx - tileW * 0.5, cy - rungH * 0.5, tileW, rungH, 6);
ctx.fill();
ctx.stroke();
} else {
ctx.fillStyle = darkColor;
drawRoundedRect(cx - tileW * 0.5, cy - rungH * 0.5 + 3, tileW, rungH, 6);
ctx.fill();
ctx.fillStyle = fillColor;
drawRoundedRect(cx - tileW * 0.5, cy - rungH * 0.5, tileW, rungH, 6);
ctx.fill();
}
}
function drawBridges(match, palette, colors, darkColors) {
const getCenterX = root.TennisRace.getBridgeCenterXAtY;
for (let i = 0; i < match.bridges.length; i++) {
const b = match.bridges[i];
const steps = b.pathShape === 'straight' ? 2 : 20;
const halfW = b.width * 0.5;
const style = b.style || 'ladder';
ctx.beginPath();
for (let st = 0; st <= steps; st++) {
const y = b.yBottom - (b.yBottom - b.yTop) * (st / steps);
const cx = getCenterX(b, y);
if (st === 0) ctx.moveTo(cx - halfW - 4, y);
else ctx.lineTo(cx - halfW - 4, y);
}
for (let st = steps; st >= 0; st--) {
const y = b.yBottom - (b.yBottom - b.yTop) * (st / steps);
const cx = getCenterX(b, y);
ctx.lineTo(cx + halfW + 4, y);
}
ctx.closePath();
ctx.fillStyle = palette.bridgeDeck;
ctx.fill();
ctx.strokeStyle = style === 'ladder' ? 'rgba(226, 200, 150, 0.72)' : 'rgba(255, 255, 255, 0.2)';
ctx.lineWidth = style === 'ladder' ? 3.5 : 2;
if (style !== 'ladder') ctx.setLineDash([6, 6]);
for (const side of [-1, 1]) {
ctx.beginPath();
for (let st = 0; st <= steps; st++) {
const y = b.yBottom - (b.yBottom - b.yTop) * (st / steps);
const cx = getCenterX(b, y) + side * (halfW - 1);
if (st === 0) ctx.moveTo(cx, y);
else ctx.lineTo(cx, y);
}
ctx.stroke();
}
ctx.setLineDash([]);
let playerOwned = 0;
for (let s = 0; s < b.slots.length; s++) {
const slot = b.slots[s];
const slotX = slot.x !== undefined ? slot.x : getCenterX(b, slot.y);
const slotH = slot.yBottom - slot.yTop;
const isOwned = slot.ownerTeam !== null;
let sagY = 0;
for (let ri = 0; ri < match.racers.length; ri++) {
const rc = match.racers[ri];
if (Math.abs(rc.x - slotX) <= b.width * 0.55 && Math.abs(rc.y - slot.y) <= slotH * 0.7) {
sagY = Math.max(sagY, Math.min(4.8, 1.2 + rc.carriedBalls.length * 0.28));
}
}
if (!isOwned) {
drawBridgeTile(style, slotX, slot.y + sagY, b.width - 10, slotH - 4.4, false);
ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
ctx.beginPath();
ctx.arc(slotX, slot.y + sagY, 6.5, 0, Math.PI * 2);
ctx.stroke();
} else {
if (slot.ownerTeam === 0) playerOwned++;
const scaleBoost = slot.popTimer > 0 ? 1 + (slot.popTimer / 0.32) * 0.16 : 1;
const tileW = (b.width - 6) * scaleBoost;
const tileH = (slotH - 3) * scaleBoost;
drawBridgeTile(
style,
slotX,
slot.y + sagY,
tileW,
tileH,
true,
colors[slot.ownerTeam],
darkColors[slot.ownerTeam]
);
drawTennisBall(
slotX,
slot.y,
Math.min(8.2, tileH * 0.35),
colors[slot.ownerTeam],
'rgba(255,255,255,0.9)',
0.3,
false
);
}
}
const badgeLabel = `${style.toUpperCase()} (${playerOwned}/${b.slotCount})`;
ctx.fillStyle = 'rgba(10, 22, 34, 0.9)';
drawRoundedRect(b.x - 46, b.yBottom + 6, 92, 20, 10);
ctx.fill();
ctx.fillStyle = '#E2F1F8';
ctx.font = '700 9.5px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText(badgeLabel, b.x, b.yBottom + 16);
}
}
function drawBoostPads(match, time) {
for (let i = 0; i < match.boostPads.length; i++) {
const pad = match.boostPads[i];
ctx.save();
ctx.translate(pad.x, pad.y);
ctx.fillStyle = 'rgba(14, 165, 233, 0.28)';
ctx.strokeStyle = '#38BDF8';
ctx.lineWidth = 2;
drawRoundedRect(-pad.width * 0.5, -pad.height * 0.5, pad.width, pad.height, 10);
ctx.fill();
ctx.stroke();
const phase = (time * 3) % 1;
for (let c = -1; c <= 1; c++) {
const cy = c * 18 - phase * 10;
ctx.strokeStyle = `rgba(186, 230, 253, ${0.5 + 0.4 * Math.sin(time * 6 + c)})`;
ctx.lineWidth = 3;
ctx.beginPath();
ctx.moveTo(-12, cy + 7);
ctx.lineTo(0, cy - 5);
ctx.lineTo(12, cy + 7);
ctx.stroke();
}
ctx.restore();
}
}
function drawMagnets(match, time) {
if (!match.magnets) return;
for (let i = 0; i < match.magnets.length; i++) {
const mag = match.magnets[i];
if (!mag.active) continue;
const bob = Math.sin(time * 4 + i) * 3;
ctx.save();
ctx.translate(mag.x, mag.y + bob);
ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
ctx.strokeStyle = '#38BDF8';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.arc(0, 0, 18 + Math.sin(time * 6) * 1.5, 0, Math.PI * 2);
ctx.fill();
ctx.stroke();
ctx.strokeStyle = '#F8FAFC';
ctx.lineWidth = 4;
ctx.lineCap = 'round';
ctx.beginPath();
ctx.arc(0, -1, 7, 0, Math.PI);
ctx.moveTo(-7, -1);
ctx.lineTo(-7, -7);
ctx.moveTo(7, -1);
ctx.lineTo(7, -7);
ctx.stroke();
ctx.fillStyle = '#EF4444';
ctx.fillRect(-9, -9, 4, 4);
ctx.fillStyle = '#38BDF8';
ctx.fillRect(5, -9, 4, 4);
ctx.restore();
}
}
function drawSweepers(match, palette) {
const isFire = palette.decorKind === 'fire';
const isIce = palette.decorKind === 'ice';
for (let i = 0; i < match.sweepers.length; i++) {
const sw = match.sweepers[i];
ctx.fillStyle = 'rgba(0,0,0,0.34)';
drawRoundedRect(sw.x - sw.width * 0.5, sw.y - sw.height * 0.5 + 6, sw.width, sw.height, 9);
ctx.fill();
ctx.fillStyle = isFire ? '#EA580C' : isIce ? '#0284C7' : '#E11D48';
drawRoundedRect(sw.x - sw.width * 0.5, sw.y - sw.height * 0.5, sw.width, sw.height, 9);
ctx.fill();
ctx.strokeStyle = isFire ? '#FEF08A' : isIce ? '#E0F2FE' : '#FFE4E6';
ctx.lineWidth = 2;
ctx.beginPath();
for (let x = -sw.width * 0.36; x <= sw.width * 0.36; x += 14) {
ctx.moveTo(sw.x + x, sw.y - 6);
ctx.lineTo(sw.x + x + 6, sw.y + 6);
}
ctx.stroke();
}
}
function drawRacer(racer, time, colors) {
const x = racer.x;
const y = racer.y;
const speed = Math.hypot(racer.vx, racer.vy);
const stride = Math.sin(racer.stridePhase) * (speed > 20 ? 5 : 0);
if (racer.isHuman && racer.dashCooldown <= 0 && racer.dashTimer <= 0) {
const pulse = (time * 1.4) % 1;
const ringR = 19 + pulse * 10;
ctx.save();
ctx.strokeStyle = `rgba(200, 240, 36, ${(1 - pulse) * 0.55})`;
ctx.lineWidth = 2;
ctx.beginPath();
ctx.arc(x, y + 2, ringR, 0, Math.PI * 2);
ctx.stroke();
ctx.restore();
}
if ((racer.dashTimer > 0 || racer.boostTimer > 0) && speed > 25) {
const nx = racer.vx / speed;
const ny = racer.vy / speed;
ctx.save();
for (let g = 1; g <= 3; g++) {
ctx.globalAlpha = 0.24 - g * 0.06;
ctx.fillStyle = racer.boostTimer > 0 ? '#38BDF8' : racer.color;
ctx.beginPath();
ctx.arc(x - nx * g * 9, y - ny * g * 9, 14 - g * 1.5, 0, Math.PI * 2);
ctx.fill();
}
ctx.globalAlpha = 0.45;
ctx.strokeStyle = racer.boostTimer > 0 ? '#7DD3FC' : '#FEF08A';
ctx.lineWidth = 1.6;
for (let s = -1; s <= 1; s++) {
const px = -ny * s * 8;
const py = nx * s * 8;
ctx.beginPath();
ctx.moveTo(x - nx * 14 + px, y - ny * 14 + py);
ctx.lineTo(x - nx * 32 + px, y - ny * 32 + py);
ctx.stroke();
}
ctx.restore();
}
const jumpScale = Math.max(0.45, 1 - (racer.jumpZ || 0) / 90);
ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
ctx.beginPath();
ctx.ellipse(x, y + 14, 17 * jumpScale, 8 * jumpScale, 0, 0, Math.PI * 2);
ctx.fill();
if (racer.magnetTimer > 0) {
ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
ctx.lineWidth = 2.5;
ctx.setLineDash([7, 6]);
ctx.beginPath();
ctx.arc(x, y, 36 + Math.sin(time * 10) * 3, time * 2, time * 2 + Math.PI * 2);
ctx.stroke();
ctx.setLineDash([]);
}
if (racer.dashTimer > 0 || racer.boostTimer > 0) {
ctx.strokeStyle = racer.boostTimer > 0 ? 'rgba(56, 189, 248, 0.7)' : 'rgba(212, 240, 35, 0.75)';
ctx.lineWidth = 3;
ctx.beginPath();
ctx.arc(x, y, 22 + Math.sin(time * 25) * 2, 0, Math.PI * 2);
ctx.stroke();
}
ctx.fillStyle = '#F8FAFC';
ctx.beginPath();
ctx.ellipse(x - 7, y + 11 + stride * 0.6, 5.5, 4, 0, 0, Math.PI * 2);
ctx.ellipse(x + 7, y + 11 - stride * 0.6, 5.5, 4, 0, 0, Math.PI * 2);
ctx.fill();
ctx.save();
const stretch = Math.min(0.08, (speed / 360) * 0.08);
ctx.translate(x, y);
ctx.scale(1 - stretch * 0.5, 1 + stretch);
ctx.translate(-x, -y);
ctx.fillStyle = racer.darkColor;
ctx.beginPath();
ctx.arc(x, y + 3, 15, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = racer.color;
ctx.beginPath();
ctx.arc(x, y, 15, 0, Math.PI * 2);
ctx.fill();
if (racer.feverMode) {
ctx.save();
const hue = Math.floor((time * 180) % 360);
ctx.strokeStyle = `hsla(${hue}, 95%, 62%, 0.88)`;
ctx.lineWidth = 3.2;
ctx.beginPath();
ctx.arc(x, y, 22 + Math.sin(time * 9) * 2, 0, Math.PI * 2);
ctx.stroke();
ctx.restore();
}
if (racer.isDrifting || (speed > 190 && Math.abs(racer.vx) > 95)) {
if (driftTrails.length < 240) {
driftTrails.push({ x, y: y + 12, life: 0.75 });
}
if (trailCtx && x >= 0 && y + 12 >= 0 && x <= trailArenaW && y + 12 <= trailArenaH) {
trailCtx.fillStyle = 'rgba(15, 23, 42, 0.16)';
trailCtx.beginPath();
trailCtx.arc(x - 5, y + 12, 2.2, 0, Math.PI * 2);
trailCtx.arc(x + 5, y + 12, 2.2, 0, Math.PI * 2);
trailCtx.fill();
}
if (Math.random() < 0.42) {
spawnBurst(x, y + 12, racer.feverMode ? '#FDE047' : '#FEF08A', 1);
}
}
ctx.strokeStyle = racer.isNemesis
? '#F43F5E'
: racer.isHuman
? '#FFFFFF'
: 'rgba(15, 23, 42, 0.6)';
ctx.lineWidth = racer.isNemesis ? 3.2 : racer.isHuman ? 2.6 : 1.8;
ctx.beginPath();
ctx.arc(x, y, 15, 0, Math.PI * 2);
ctx.stroke();
ctx.restore();
if (racer.shieldTimer > 0) {
ctx.save();
ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
ctx.strokeStyle = 'rgba(125, 211, 252, 0.88)';
ctx.lineWidth = 2.6;
ctx.beginPath();
ctx.arc(x, y, 25 + Math.sin(time * 8) * 1.5, 0, Math.PI * 2);
ctx.fill();
ctx.stroke();
ctx.restore();
}
if (racer.empFlashTimer > 0) {
const p = 1 - racer.empFlashTimer / 0.38;
ctx.save();
ctx.strokeStyle = `rgba(192, 132, 252, ${(1 - p).toFixed(2)})`;
ctx.lineWidth = 5 * (1 - p) + 1;
ctx.beginPath();
ctx.arc(x, y, 22 + p * 165, 0, Math.PI * 2);
ctx.stroke();
ctx.restore();
}
if (racer.isHuman && racer.trailMode && racer.trailMode !== 'classic') {
if (racer.trailMode === 'fire' && Math.random() < 0.65) {
spawnBurst(x, y + 10, Math.random() < 0.5 ? '#FB923C' : '#FACC15', 1);
} else if (racer.trailMode === 'rainbow' && Math.random() < 0.7) {
spawnBurst(x, y + 10, `hsl(${Math.floor((time * 240) % 360)}, 95%, 62%)`, 1);
} else if (racer.trailMode === 'lightning' && Math.random() < 0.55) {
ctx.save();
ctx.strokeStyle = '#67E8F9';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.moveTo(x, y + 8);
ctx.lineTo(x + (Math.random() - 0.5) * 20, y + 22);
ctx.lineTo(x + (Math.random() - 0.5) * 14, y + 34);
ctx.stroke();
ctx.restore();
} else if (racer.trailMode === 'stars') {
ctx.save();
ctx.fillStyle = '#FEF08A';
for (let st = 0; st < 3; st++) {
const ang = time * 4.2 + (st * Math.PI * 2) / 3;
ctx.beginPath();
ctx.arc(x + Math.cos(ang) * 22, y + Math.sin(ang) * 14, 3.2, 0, Math.PI * 2);
ctx.fill();
}
ctx.restore();
}
}
if (racer.drafting) {
ctx.save();
ctx.strokeStyle = 'rgba(125, 211, 252, 0.72)';
ctx.lineWidth = 2;
ctx.lineCap = 'round';
for (let ds = -1; ds <= 1; ds++) {
const sx = x + ds * 11;
const sy = y - 24 - ((time * 120 + ds * 11) % 18);
ctx.beginPath();
ctx.moveTo(sx, sy);
ctx.lineTo(sx, sy + 14);
ctx.stroke();
}
ctx.restore();
}
ctx.fillStyle = '#FFFFFF';
ctx.beginPath();
ctx.arc(x, y - 4, 10, Math.PI, 0);
ctx.fill();
const lookX = Math.cos(racer.facingAngle) * 3.2;
const lookY = Math.sin(racer.facingAngle) * 2.4;
ctx.fillStyle = '#0F172A';
ctx.beginPath();
ctx.arc(x - 3.6 + lookX, y - 1 + lookY, 2, 0, Math.PI * 2);
ctx.arc(x + 3.6 + lookX, y - 1 + lookY, 2, 0, Math.PI * 2);
ctx.fill();
const stackCount = racer.carriedBalls.length;
const maxVisibleStack = Math.min(stackCount, 18);
let lag = stackLag.get(racer.id);
if (!lag) {
lag = { lx: 0, ly: 0 };
stackLag.set(racer.id, lag);
}
const targetLagX = Math.max(-18, Math.min(18, -racer.vx * 0.045));
const targetLagY = Math.max(-10, Math.min(10, -racer.vy * 0.02));
lag.lx += (targetLagX - lag.lx) * 0.18;
lag.ly += (targetLagY - lag.ly) * 0.18;
if (maxVisibleStack > 0) {
ctx.save();
ctx.fillStyle = 'rgba(0, 0, 0, 0.13)';
for (let b = 0; b < maxVisibleStack; b++) {
const heightRatio = (b + 1) / Math.max(1, maxVisibleStack);
const sway =
Math.sin(time * 7.5 + b * 0.42) * (b * 0.34) +
lag.lx * heightRatio * heightRatio * 1.15;
ctx.beginPath();
ctx.ellipse(x + sway * 0.92, y + 12 - b * 0.65, 6.2, 2.7, 0, 0, Math.PI * 2);
ctx.fill();
}
ctx.restore();
}
for (let b = 0; b < maxVisibleStack; b++) {
const heightRatio = (b + 1) / Math.max(1, maxVisibleStack);
const sway =
Math.sin(time * 7.5 + b * 0.42) * (b * 0.34) +
lag.lx * heightRatio * heightRatio * 1.15;
const bx = x + sway;
const by = y - 22 - b * 5.2 + lag.ly * heightRatio * 0.35;
const ballObj = racer.carriedBalls[b];
drawTennisBall(
bx,
by,
7.5,
ballObj && ballObj.isGold ? '#FFE047' : colors[racer.teamIndex],
'rgba(255, 255, 255, 0.92)',
b * 0.4,
false
);
}
const labelBaseY = y - 35 - maxVisibleStack * 5.2;
if (stackCount > 0) {
ctx.fillStyle = '#0F172A';
drawRoundedRect(x - 16, labelBaseY - 10, 32, 16, 8);
ctx.fill();
ctx.fillStyle = '#FFFFFF';
ctx.font = '800 10px "Cascadia Mono", Consolas, monospace';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText(`×${stackCount}`, x, labelBaseY - 2);
}
const plateY = stackCount > 0 ? labelBaseY - 24 : y - 29;
const displayLabel = racer.isHuman
? 'YOU'
: `${racer.isBounty ? '🎯 ' : ''}${racer.isNemesis ? '⚡ ' : ''}${racer.shortTag} · ${racer.name}`;
ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
const textW = ctx.measureText(displayLabel).width + 14;
ctx.fillStyle = racer.isHuman ? 'rgba(20, 34, 12, 0.94)' : 'rgba(13, 21, 32, 0.88)';
drawRoundedRect(x - textW * 0.5, plateY - 10, textW, 20, 10);
ctx.fill();
ctx.strokeStyle = racer.color;
ctx.lineWidth = racer.isHuman ? 2 : 1.4;
ctx.stroke();
ctx.fillStyle = racer.isHuman ? '#E4FF64' : '#F8FAFC';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText(displayLabel, x, plateY);
if (racer.freezeTimer > 0) {
ctx.save();
ctx.fillStyle = 'rgba(147, 197, 253, 0.45)';
ctx.strokeStyle = '#E0F2FE';
ctx.lineWidth = 2.4;
ctx.beginPath();
ctx.moveTo(x - 16, y - 18);
ctx.lineTo(x, y - 24);
ctx.lineTo(x + 16, y - 18);
ctx.lineTo(x + 20, y + 6);
ctx.lineTo(x + 10, y + 18);
ctx.lineTo(x - 10, y + 18);
ctx.lineTo(x - 20, y + 6);
ctx.closePath();
ctx.fill();
ctx.stroke();
ctx.fillStyle = '#0284C7';
drawRoundedRect(x - 32, plateY - 29, 64, 16, 8);
ctx.fill();
ctx.fillStyle = '#F0F9FF';
ctx.font = '800 9.5px "Cascadia Mono", Consolas, monospace';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText(`FROZEN ${racer.freezeTimer.toFixed(1)}s`, x, plateY - 21);
ctx.restore();
}
}
function drawWeatherOverlay(theme, t, viewW, viewH) {
const cfg =
theme === 'ice' || theme === 'mountain'
? { color: 'rgba(240, 249, 255, 0.55)', vx: 18, vy: 56, r: 2.3 }
: theme === 'fire' || theme === 'desert'
? { color: 'rgba(251, 146, 60, 0.45)', vx: 12, vy: -48, r: 2.1 }
: theme === 'underwater'
? { color: 'rgba(153, 246, 228, 0.42)', vx: 8, vy: -34, r: 2.6 }
: { color: 'rgba(167, 243, 208, 0.35)', vx: 22, vy: 36, r: 2.2 };
ctx.save();
ctx.fillStyle = cfg.color;
for (let i = 0; i < 24; i++) {
const px = ((i * 173 + t * cfg.vx * (1 + (i % 3) * 0.25)) % viewW + viewW) % viewW;
const py = ((i * 131 + t * cfg.vy * (1 + (i % 4) * 0.2)) % viewH + viewH) % viewH;
ctx.beginPath();
ctx.arc(px, py, cfg.r + (i % 2) * 0.7, 0, Math.PI * 2);
ctx.fill();
}
ctx.restore();
}
function render(match, dt, pointerDrag, nightMode) {
processMatchEvents(match);
const dpr = Math.min(2, window.devicePixelRatio || 1);
const viewW = canvas.clientWidth || window.innerWidth;
const viewH = canvas.clientHeight || window.innerHeight;
const targetW = Math.round(viewW * dpr);
const targetH = Math.round(viewH * dpr);
if (canvas.width !== targetW || canvas.height !== targetH) {
canvas.width = targetW;
canvas.height = targetH;
}
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
const level = match.level;
const palette = THEME_PALETTES[level.theme] || THEME_PALETTES.forest;
const colors = (match && match.teamColors) || root.TennisRace.PLAYER_COLORS;
const darkColors = (match && match.teamDarkColors) || root.TennisRace.PLAYER_DARK_COLORS;
const human = match.racers[0];
const speedBoostActive = human.dashTimer > 0 || human.boostTimer > 0 || human.feverMode;
const targetZoom = speedBoostActive ? 0.93 : 1.0;
camZoom += (targetZoom - camZoom) * Math.min(1, dt * 4.5);
const scale = Math.min(1.12, Math.max(0.55, (viewW - 24) / level.arenaWidth)) * camZoom;
const worldViewH = viewH / scale;
const desiredCamY = human.y - worldViewH * 0.62;
const minCamY = level.zones[level.stageCount].yTop - 60;
const maxCamY = Math.max(minCamY, level.totalHeight - worldViewH + 40);
const clampedTarget = Math.max(minCamY, Math.min(maxCamY, desiredCamY));
if (!cameraInitialized) {
cameraY = clampedTarget;
cameraInitialized = true;
} else {
cameraY += (clampedTarget - cameraY) * Math.min(1, dt * 8);
}
const grad = ctx.createLinearGradient(0, 0, 0, viewH);
grad.addColorStop(0, palette.canyonTop);
grad.addColorStop(1, palette.canyonBottom);
ctx.fillStyle = grad;
ctx.fillRect(0, 0, viewW, viewH);
const t = match.elapsedTime;
ctx.save();
let shakeX = 0;
let shakeY = 0;
if (shakeTimer > 0) {
shakeTimer = Math.max(0, shakeTimer - dt);
shakeX = (Math.random() - 0.5) * 2 * shakeIntensity;
shakeY = (Math.random() - 0.5) * 2 * shakeIntensity;
if (shakeTimer <= 0) shakeIntensity = 0;
}
const offsetX = (viewW - level.arenaWidth * scale) * 0.5;
ctx.translate(offsetX + shakeX, -cameraY * scale + shakeY);
ctx.scale(scale, scale);
drawCanyonAtmosphere(match, palette, viewW, viewH, scale, cameraY);
const courtPattern = getBiomePattern(level.theme);
for (let z = 0; z < level.zones.length; z++) {
const zone = level.zones[z];
drawCourtZone(
zone,
palette,
z === level.stageCount,
level.startY,
level.finishLineY,
t
);
if (courtPattern) {
ctx.save();
ctx.fillStyle = courtPattern;
ctx.fillRect(zone.xMin, zone.yTop, zone.xMax - zone.xMin, zone.yBottom - zone.yTop);
ctx.restore();
}
const crowdPalette = ['#FDE047', '#38BDF8', '#FB7185', '#A3E635', '#F8FAFC'];
for (let c = 0; c < 6; c++) {
const cy = zone.yTop + 26 + ((zone.yBottom - zone.yTop - 52) * c) / 5;
const b = root.TennisRace.getZoneXBoundsAtY
? root.TennisRace.getZoneXBoundsAtY(zone, cy)
: { xMin: zone.xMin, xMax: zone.xMax };
const nearLead = match.racers.some((r) => Math.abs(r.y - cy) < 120);
const hop = nearLead ? Math.abs(Math.sin(t * 11 + c * 1.4)) * 5 : 0;
ctx.fillStyle = crowdPalette[c % crowdPalette.length];
ctx.beginPath();
ctx.arc(b.xMin - 16, cy - hop, 3.6, 0, Math.PI * 2);
ctx.arc(b.xMax + 16, cy - hop, 3.6, 0, Math.PI * 2);
ctx.fill();
if (c % 2 === 1) {
const sway = Math.sin(t * 2.4 + c + z) * 4;
const pxL = b.xMin - 38;
const pxR = b.xMax + 38;
ctx.save();
ctx.fillStyle =
level.theme === 'beach'
? '#22C55E'
: level.theme === 'desert'
? '#15803D'
: level.theme === 'ice' || level.theme === 'mountain'
? '#7DD3FC'
: level.theme === 'fire'
? '#FB923C'
: level.theme === 'underwater'
? '#F43F5E'
: '#16A34A';
ctx.beginPath();
ctx.arc(pxL + sway, cy - 10, 9, 0, Math.PI * 2);
ctx.arc(pxR - sway, cy - 10, 9, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
ctx.beginPath();
ctx.arc(pxL + sway - 2, cy - 13, 3.2, 0, Math.PI * 2);
ctx.arc(pxR - sway - 2, cy - 13, 3.2, 0, Math.PI * 2);
ctx.fill();
ctx.restore();
}
}
}
if (trailCanvas && (trailArenaW !== level.arenaWidth || trailArenaH !== level.totalHeight)) {
trailArenaW = level.arenaWidth;
trailArenaH = level.totalHeight;
trailCanvas.width = Math.max(1, Math.round(trailArenaW));
trailCanvas.height = Math.max(1, Math.round(trailArenaH));
}
if (trailCanvas && trailArenaW > 0 && trailArenaH > 0) {
ctx.drawImage(trailCanvas, 0, 0);
}
ctx.save();
ctx.fillStyle = '#FACC15';
ctx.beginPath();
ctx.arc(level.podiumX, level.podiumY, 27, 0, Math.PI * 2);
ctx.fill();
ctx.strokeStyle = '#FEF08A';
ctx.lineWidth = 3;
ctx.stroke();
ctx.fillStyle = '#1E293B';
ctx.font = '800 13px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('FINISH', level.podiumX, level.podiumY);
ctx.restore();
drawBoostPads(match, t);
if (match.jumpPads && match.jumpPads.length > 0) {
for (let ji = 0; ji < match.jumpPads.length; ji++) {
const jp = match.jumpPads[ji];
const ready = !(jp.cooldown > 0);
ctx.save();
ctx.globalAlpha = ready ? 1 : 0.4;
ctx.fillStyle = 'rgba(0, 229, 255, 0.28)';
ctx.strokeStyle = '#00E5FF';
ctx.lineWidth = 2.6;
ctx.beginPath();
ctx.arc(jp.x, jp.y, jp.radius + (ready ? Math.sin(t * 7 + ji) * 2.5 : 0), 0, Math.PI * 2);
ctx.fill();
ctx.stroke();
ctx.fillStyle = '#E0F2FE';
ctx.font = '900 8.5px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('JUMP', jp.x, jp.y + 0.5);
ctx.restore();
}
}
if (match.pendulums && match.pendulums.length > 0) {
for (let pi = 0; pi < match.pendulums.length; pi++) {
const pn = match.pendulums[pi];
ctx.save();
ctx.strokeStyle = '#CBD5E1';
ctx.lineWidth = 5;
ctx.beginPath();
ctx.moveTo(pn.pivotX, pn.pivotY);
ctx.lineTo(pn.tipX, pn.tipY);
ctx.stroke();
ctx.fillStyle = '#475569';
ctx.beginPath();
ctx.arc(pn.pivotX, pn.pivotY, 8, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#FF2E93';
ctx.strokeStyle = '#FFFFFF';
ctx.lineWidth = 2.5;
ctx.beginPath();
ctx.arc(pn.tipX, pn.tipY, pn.radius, 0, Math.PI * 2);
ctx.fill();
ctx.stroke();
ctx.restore();
}
}
if (match.hazards && match.hazards.length > 0) {
for (let h = 0; h < match.hazards.length; h++) {
const hz = match.hazards[h];
const hx = hz.x - hz.width * 0.5;
const hy = hz.y - hz.height * 0.5;
ctx.save();
if (hz.type === 'ice') {
ctx.fillStyle = 'rgba(125, 211, 252, 0.34)';
ctx.strokeStyle = 'rgba(224, 242, 254, 0.72)';
} else if (hz.type === 'sand') {
ctx.fillStyle = 'rgba(217, 179, 108, 0.42)';
ctx.strokeStyle = 'rgba(245, 208, 130, 0.65)';
} else if (hz.type === 'lava') {
const pulse = 0.42 + Math.sin(t * 6 + hz.id) * 0.12;
ctx.fillStyle = `rgba(249, 115, 22, ${pulse.toFixed(2)})`;
ctx.strokeStyle = 'rgba(254, 215, 170, 0.85)';
} else if (hz.type === 'current') {
ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
ctx.strokeStyle = 'rgba(186, 230, 253, 0.6)';
} else {
ctx.fillStyle = 'rgba(74, 222, 128, 0.24)';
ctx.strokeStyle = 'rgba(167, 243, 208, 0.55)';
}
ctx.lineWidth = 2;
drawRoundedRect(hx, hy, hz.width, hz.height, 14);
ctx.fill();
ctx.stroke();
ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
ctx.font = '800 9px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
const tag =
hz.type === 'ice'
? 'SLIP +'
: hz.type === 'sand'
? 'SAND'
: hz.type === 'lava'
? 'LAVA!'
: hz.type === 'current'
? (hz.dir > 0 ? 'FLOW >>' : '<< FLOW')
: 'LEAVES';
ctx.fillText(tag, hz.x, hz.y);
ctx.restore();
}
}
if (match.barriers && match.barriers.length > 0) {
for (let bi = 0; bi < match.barriers.length; bi++) {
const br = match.barriers[bi];
if (br.broken) continue;
const bx = br.x - br.width * 0.5;
const by = br.y - br.height * 0.5;
ctx.save();
ctx.fillStyle = br.style === 'ice' ? '#38BDF8' : '#B45309';
ctx.strokeStyle = br.style === 'ice' ? '#E0F2FE' : '#FDE68A';
ctx.lineWidth = 2.2;
drawRoundedRect(bx, by, br.width, br.height, 6);
ctx.fill();
ctx.stroke();
ctx.fillStyle = '#FFFFFF';
ctx.font = '800 8.5px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('5+ / DASH', br.x, br.y + 0.5);
ctx.restore();
}
}
drawMagnets(match, t);
drawBridges(match, palette, colors, darkColors);
for (let i = 0; i < match.balls.length; i++) {
const ball = match.balls[i];
if (!ball.active) continue;
const bobY = Math.sin(ball.bobPhase) * 2.5;
if (ball.isSkill) {
const skillColors = {
freeze: { fill: '#38BDF8', aura: 'rgba(186, 230, 253, 0.85)', tag: 'FREEZE' },
turbo: { fill: '#FB923C', aura: 'rgba(254, 240, 138, 0.85)', tag: 'TURBO' },
magnet: { fill: '#818CF8', aura: 'rgba(199, 210, 254, 0.85)', tag: 'MAGNET' },
jackpot: { fill: '#F472B6', aura: 'rgba(253, 224, 71, 0.88)', tag: '+4 BALLS' },
shield: { fill: '#06B6D4', aura: 'rgba(165, 243, 252, 0.9)', tag: 'SHIELD' },
emp: { fill: '#A855F7', aura: 'rgba(216, 180, 254, 0.9)', tag: 'EMP' },
slowtime: { fill: '#2563EB', aura: 'rgba(191, 219, 254, 0.9)', tag: 'SLOW' },
swap: { fill: '#FF2E93', aura: 'rgba(0, 229, 255, 0.92)', tag: 'SWAP' },
};
const cfg = skillColors[ball.skillType] || skillColors.freeze;
ctx.save();
ctx.strokeStyle = cfg.aura;
ctx.lineWidth = 2.4;
ctx.setLineDash([5, 4]);
ctx.beginPath();
ctx.arc(ball.x, ball.y + bobY, 17 + Math.sin(t * 7) * 2, t * 2.5, t * 2.5 + Math.PI * 2);
ctx.stroke();
ctx.setLineDash([]);
ctx.restore();
drawTennisBall(ball.x, ball.y + bobY, 13, cfg.fill, '#FFFFFF', ball.bobPhase * 0.35, true);
ctx.fillStyle = 'rgba(10, 20, 32, 0.9)';
drawRoundedRect(ball.x - 26, ball.y + bobY + 14, 52, 14, 7);
ctx.fill();
ctx.fillStyle = '#FFFFFF';
ctx.font = '800 8.5px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText(cfg.tag, ball.x, ball.y + bobY + 21);
continue;
}
const fill =
ball.isGold
? '#FFE047'
: ball.teamIndex === -1
? '#F8FAFC'
: colors[ball.teamIndex];
const seam =
ball.isGold
? '#FFFFFF'
: ball.teamIndex === -1
? '#94A3B8'
: 'rgba(255, 255, 255, 0.94)';
if (ball.isGold) {
ctx.strokeStyle = 'rgba(255, 224, 71, 0.55)';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.arc(ball.x, ball.y + bobY, 15 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
ctx.stroke();
}
drawTennisBall(ball.x, ball.y + bobY, ball.isGold ? 12 : 10.5, fill, seam, ball.bobPhase * 0.25, true);
}
drawSweepers(match, palette);
for (let dtIdx = driftTrails.length - 1; dtIdx >= 0; dtIdx--) {
const tr = driftTrails[dtIdx];
tr.life -= dt;
if (tr.life <= 0) {
driftTrails.splice(dtIdx, 1);
continue;
}
ctx.fillStyle = `rgba(15, 23, 42, ${(tr.life / 0.75) * 0.36})`;
ctx.fillRect(tr.x - 7, tr.y, 3, 5);
ctx.fillRect(tr.x + 4, tr.y, 3, 5);
}
const sortedRacers = match.racers.slice().sort(function (a, b) {
return a.y - b.y;
});
for (let i = 0; i < sortedRacers.length; i++) {
drawRacer(sortedRacers[i], t, colors);
}
for (let i = particles.length - 1; i >= 0; i--) {
const p = particles[i];
p.life -= dt;
if (p.life <= 0) {
particles.splice(i, 1);
continue;
}
p.x += p.vx * dt;
p.y += p.vy * dt;
const alpha = p.life / p.maxLife;
ctx.globalAlpha = alpha;
ctx.fillStyle = p.color;
ctx.beginPath();
ctx.arc(p.x, p.y, p.radius * alpha, 0, Math.PI * 2);
ctx.fill();
ctx.globalAlpha = 1;
}
for (let i = floatingTexts.length - 1; i >= 0; i--) {
const ft = floatingTexts[i];
ft.life -= dt;
if (ft.life <= 0) {
floatingTexts.splice(i, 1);
continue;
}
ft.y += ft.vy * dt;
ctx.globalAlpha = Math.min(1, (ft.life / ft.maxLife) * 1.4);
ctx.font = '800 13px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.fillStyle = '#0F172A';
ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
ctx.fillStyle = ft.color;
ctx.fillText(ft.text, ft.x, ft.y);
ctx.globalAlpha = 1;
}
ctx.restore();
if (nightMode) {
ctx.save();
ctx.fillStyle = 'rgba(4, 10, 24, 0.42)';
ctx.fillRect(0, 0, viewW, viewH);
ctx.globalCompositeOperation = 'lighter';
for (let rIdx = 0; rIdx < match.racers.length; rIdx++) {
const r = match.racers[rIdx];
const sx = offsetX + r.x * scale + shakeX;
const sy = (r.y - cameraY) * scale + shakeY;
const gradGlow = ctx.createRadialGradient(sx, sy, 4, sx, sy, r.isHuman ? 90 : 60);
gradGlow.addColorStop(0, r.isHuman ? 'rgba(228, 255, 100, 0.36)' : 'rgba(125, 211, 252, 0.22)');
gradGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
ctx.fillStyle = gradGlow;
ctx.beginPath();
ctx.arc(sx, sy, r.isHuman ? 90 : 60, 0, Math.PI * 2);
ctx.fill();
}
ctx.restore();
}
drawWeatherOverlay(level.theme, t, viewW, viewH);
ctx.save();
const rayGrad = ctx.createLinearGradient(viewW * 0.15, 0, viewW * 0.45, viewH * 0.72);
rayGrad.addColorStop(0, 'rgba(255, 250, 210, 0.08)');
rayGrad.addColorStop(1, 'rgba(255, 250, 210, 0)');
ctx.fillStyle = rayGrad;
ctx.beginPath();
ctx.moveTo(viewW * 0.08, 0);
ctx.lineTo(viewW * 0.34, 0);
ctx.lineTo(viewW * 0.62, viewH);
ctx.lineTo(viewW * 0.22, viewH);
ctx.closePath();
ctx.fill();
const vig = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, Math.min(viewW, viewH) * 0.34, viewW * 0.5, viewH * 0.5, Math.hypot(viewW, viewH) * 0.62);
vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
vig.addColorStop(1, 'rgba(4, 10, 24, 0.32)');
ctx.fillStyle = vig;
ctx.fillRect(0, 0, viewW, viewH);
ctx.restore();
if (speedBoostActive) {
ctx.save();
ctx.strokeStyle = 'rgba(254, 240, 138, 0.22)';
ctx.lineWidth = 2;
const cx = viewW * 0.5;
const cy = viewH * 0.5;
const outerR = Math.hypot(cx, cy);
for (let sl = 0; sl < 18; sl++) {
const ang = (sl * Math.PI * 2) / 18 + t * 0.4;
const innerR = outerR * (0.68 + ((sl * 7 + t * 3) % 1) * 0.14);
ctx.beginPath();
ctx.moveTo(cx + Math.cos(ang) * innerR, cy + Math.sin(ang) * innerR);
ctx.lineTo(cx + Math.cos(ang) * outerR, cy + Math.sin(ang) * outerR);
ctx.stroke();
}
ctx.restore();
}
for (let oi = 1; oi < match.racers.length; oi++) {
const rv = match.racers[oi];
if (rv.finished) continue;
const sy = (rv.y - cameraY) * scale;
if (sy < -10 || sy > viewH + 10) {
const ax = Math.max(24, Math.min(viewW - 24, offsetX + rv.x * scale));
const isAhead = sy < -10;
const ay = isAhead ? 16 : viewH - 16;
ctx.save();
ctx.fillStyle = rv.isBounty ? '#FACC15' : rv.color;
ctx.strokeStyle = '#0F172A';
ctx.lineWidth = 1.5;
ctx.beginPath();
if (isAhead) {
ctx.moveTo(ax, ay - 7);
ctx.lineTo(ax - 7, ay + 5);
ctx.lineTo(ax + 7, ay + 5);
} else {
ctx.moveTo(ax, ay + 7);
ctx.lineTo(ax - 7, ay - 5);
ctx.lineTo(ax + 7, ay - 5);
}
ctx.closePath();
ctx.fill();
ctx.stroke();
ctx.restore();
}
}
if (level.theme === 'desert') {
ctx.save();
ctx.strokeStyle = 'rgba(253, 224, 71, 0.14)';
ctx.lineWidth = 2;
for (let h = 0; h < 4; h++) {
const hy = ((h * 190 + t * 24) % viewH);
ctx.beginPath();
for (let hx = 0; hx <= viewW; hx += 40) {
const wy = hy + Math.sin(hx * 0.02 + t * 4 + h) * 4;
if (hx === 0) ctx.moveTo(hx, wy);
else ctx.lineTo(hx, wy);
}
ctx.stroke();
}
ctx.restore();
} else if (level.theme === 'fire' && !nightMode) {
ctx.save();
const fireGrad = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, viewW * 0.18, viewW * 0.5, viewH * 0.5, viewW * 0.75);
fireGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
fireGrad.addColorStop(1, 'rgba(124, 45, 18, 0.22)');
ctx.fillStyle = fireGrad;
ctx.fillRect(0, 0, viewW, viewH);
ctx.restore();
}
if (match.serviceCountdown > 0 && match.racers[0]) {
const meterW = 140;
const meterH = 12;
const mx = offsetX + human.x * scale - meterW * 0.5;
const my = (human.y - cameraY) * scale + 30;
const osc = 0.5 + 0.5 * Math.sin(match.elapsedTime * 7.5);
ctx.save();
ctx.fillStyle = 'rgba(8, 21, 31, 0.88)';
drawRoundedRect(mx - 4, my - 22, meterW + 8, 40, 10);
ctx.fill();
ctx.fillStyle = '#E4FF64';
ctx.font = '800 10.5px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'center';
ctx.fillText(`SERVICE ACE! TAP SPACE (${match.serviceCountdown.toFixed(1)}s)`, mx + meterW * 0.5, my - 8);
ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
drawRoundedRect(mx, my, meterW, meterH, 6);
ctx.fill();
ctx.fillStyle = '#4ADE80';
drawRoundedRect(mx + meterW * 0.34, my, meterW * 0.32, meterH, 4);
ctx.fill();
ctx.fillStyle = '#FFFFFF';
ctx.fillRect(mx + osc * (meterW - 4), my - 2, 4, meterH + 4);
ctx.restore();
}
if (pointerDrag && pointerDrag.active) {
ctx.save();
ctx.strokeStyle = 'rgba(212, 240, 35, 0.55)';
ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.arc(pointerDrag.startX, pointerDrag.startY, 36, 0, Math.PI * 2);
ctx.fill();
ctx.stroke();
const dx = pointerDrag.currX - pointerDrag.startX;
const dy = pointerDrag.currY - pointerDrag.startY;
const dist = Math.hypot(dx, dy);
const cap = Math.min(30, dist);
const ang = Math.atan2(dy, dx);
ctx.fillStyle = '#D4F023';
ctx.beginPath();
ctx.arc(
pointerDrag.startX + Math.cos(ang) * cap,
pointerDrag.startY + Math.sin(ang) * cap,
14,
0,
Math.PI * 2
);
ctx.fill();
ctx.restore();
}
}
return {
render,
resetEffects,
};
}
root.TennisRace = root.TennisRace || {};
root.TennisRace.createRenderer = createRenderer;
})(typeof globalThis !== 'undefined' ? globalThis : this);;
(function (root, factory) {
const api = factory();
if (typeof module === 'object' && module.exports) {
module.exports = api;
}
root.TennisRace = Object.assign(root.TennisRace || {}, api);
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
const ADMOB_TEST_IDS = Object.freeze({
appId: 'ca-app-pub-3940256099942544~3347511713',
interstitialAdUnitId: 'ca-app-pub-3940256099942544/1033173712',
});
const DEFAULT_AD_CONFIG = Object.freeze({
provider: 'admob',
format: 'interstitial',
enabled: false,
testMode: true,
minIntervalMs: 5 * 60 * 1000,
preferredDurationHintSec: 10,
allowedPlacements: Object.freeze(['post_match', 'between_rounds']),
productionAppIdPlaceholder: 'YOUR_ADMOB_APP_ID_HERE',
productionInterstitialUnitIdPlaceholder: 'YOUR_ADMOB_INTERSTITIAL_AD_UNIT_ID_HERE',
});
function createAdController(options) {
const opts = Object.assign({}, DEFAULT_AD_CONFIG, options || {});
const nowFn = typeof opts.now === 'function' ? opts.now : function () { return Date.now(); };
const isOnlineFn =
typeof opts.isOnline === 'function'
? opts.isOnline
: function () {
if (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean') {
return navigator.onLine;
}
return true;
};
const bridge =
opts.bridge ||
(typeof window !== 'undefined' && window.CourtRushAdsBridge ? window.CourtRushAdsBridge : null);
let lastShownAt = nowFn();
let shownCount = 0;
function getActiveAdUnitId() {
if (opts.testMode) return ADMOB_TEST_IDS.interstitialAdUnitId;
return opts.productionInterstitialUnitIdPlaceholder;
}
function canShow(placement, state) {
const ctx = state || {};
if (!opts.enabled) return { allowed: false, reason: 'ads_disabled' };
if (ctx.isActiveGameplay) return { allowed: false, reason: 'active_gameplay' };
if (!opts.allowedPlacements.includes(placement)) {
return { allowed: false, reason: 'disallowed_placement' };
}
const elapsed = nowFn() - lastShownAt;
if (elapsed < opts.minIntervalMs) {
return { allowed: false, reason: 'cooldown_active', remainingMs: opts.minIntervalMs - elapsed };
}
if (!isOnlineFn()) return { allowed: false, reason: 'offline' };
if (!bridge || typeof bridge.isInterstitialReady !== 'function' || !bridge.isInterstitialReady()) {
return { allowed: false, reason: 'ad_unavailable' };
}
return { allowed: true, reason: 'ok' };
}
function maybeShowInterstitial(placement, state) {
const check = canShow(placement, state);
if (!check.allowed) {
return { shown: false, reason: check.reason, remainingMs: check.remainingMs || 0 };
}
try {
const shown = bridge.showInterstitial(getActiveAdUnitId(), {
placement: placement,
testMode: Boolean(opts.testMode),
});
if (shown) {
lastShownAt = nowFn();
shownCount += 1;
return { shown: true, reason: 'shown', adUnitId: getActiveAdUnitId() };
}
return { shown: false, reason: 'bridge_declined' };
} catch (_err) {
return { shown: false, reason: 'bridge_error' };
}
}
function getStatus() {
return {
provider: opts.provider,
format: opts.format,
enabled: Boolean(opts.enabled),
testMode: Boolean(opts.testMode),
minIntervalMs: opts.minIntervalMs,
preferredDurationHintSec: opts.preferredDurationHintSec,
activeAdUnitId: getActiveAdUnitId(),
shownCount: shownCount,
msUntilNextAllowed: Math.max(0, opts.minIntervalMs - (nowFn() - lastShownAt)),
};
}
return {
canShow: canShow,
maybeShowInterstitial: maybeShowInterstitial,
getStatus: getStatus,
getActiveAdUnitId: getActiveAdUnitId,
};
}
return {
ADMOB_TEST_IDS: ADMOB_TEST_IDS,
DEFAULT_AD_CONFIG: DEFAULT_AD_CONFIG,
createAdController: createAdController,
};
});;
(function () {
'use strict';
const TR = window.TennisRace;
const {
createRng,
assignComputerPlayers,
generateRouteMap,
generateLevel,
createMatchState,
stepMatch,
applyFreezeTarget,
getStandings,
getChapterInfo,
getTierProgress,
isTierUnlocked,
isWaveCleared,
getNextPlayableNode,
getZoneXBoundsAtY,
getBridgeCenterXAtY,
PLAYER_COLORS,
SEVEN_BALL_COLORS,
UPGRADE_DEFS,
getUpgradeCost,
triggerServiceAce,
isPhotoFinishSlowMo,
createSoundEngine,
createRenderer,
} = TR;
const STORAGE_KEY = 'court_rush_tennis_stats_v1';
const DEVELOPER_GITHUB_URL = 'https://github.com/moreyash01';
const canvas = document.getElementById('gameCanvas');
const renderer = createRenderer(canvas);
const sound = createSoundEngine();
const ads = typeof TR.createAdController === 'function' ? TR.createAdController() : null;
const hudTop = document.getElementById('hudTop');
const hudBottom = document.getElementById('hudBottom');
const hudBiomeIcon = document.getElementById('hudBiomeIcon');
const hudTierBadge = document.getElementById('hudTierBadge');
const hudChallengeBadge = document.getElementById('hudChallengeBadge');
const hudRouteName = document.getElementById('hudRouteName');
const hudRouteTheme = document.getElementById('hudRouteTheme');
const hudTimer = document.getElementById('hudTimer');
const hudStandings = document.getElementById('hudStandings');
const hudCarried = document.getElementById('hudCarried');
const hudDashState = document.getElementById('hudDashState');
const hudDashFill = document.getElementById('hudDashFill');
const hudMagnetCard = document.getElementById('hudMagnetCard');
const hudMagnetTimer = document.getElementById('hudMagnetTimer');
const hudMagnetFill = document.getElementById('hudMagnetFill');
const hudSkillCountdown = document.getElementById('hudSkillCountdown');
const freezePicker = document.getElementById('freezePicker');
const freezePickerLabel = document.getElementById('freezePickerLabel');
const freezeBtns = [
document.getElementById('freezeBtn1'),
document.getElementById('freezeBtn2'),
document.getElementById('freezeBtn3'),
];
const raceToast = document.getElementById('raceToast');
const raceToastText = document.getElementById('raceToastText');
const gameMenuWrap = document.getElementById('gameMenuWrap');
const btnGameMenu = document.getElementById('btnGameMenu');
const gameMenuPopover = document.getElementById('gameMenuPopover');
const menuMute = document.getElementById('menuMute');
const minimapWrap = document.getElementById('minimapWrap');
const minimapCanvas = document.getElementById('minimapCanvas');
const minimapPct = document.getElementById('minimapPct');
const botSpeedSlider = document.getElementById('botSpeedSlider');
const botSpeedValue = document.getElementById('botSpeedValue');
const btnBotSpeedAuto = document.getElementById('btnBotSpeedAuto');
const btnMuteHud = document.getElementById('btnMute');
const btnDailyRun = document.getElementById('btnDailyRun');
const lobbyPointsText = document.getElementById('lobbyPointsText');
const selectedColorName = document.getElementById('selectedColorName');
const colorPickerGrid = document.getElementById('colorPickerGrid');
const shopPointsHint = document.getElementById('shopPointsHint');
const upgradesGrid = document.getElementById('upgradesGrid');
const btnDailyGift = document.getElementById('btnDailyGift');
const streakBadge = document.getElementById('streakBadge');
const btnOpenSpin = document.getElementById('btnOpenSpin');
const btnStartCup = document.getElementById('btnStartCup');
const btnStartDuel = document.getElementById('btnStartDuel');
const jumbotronBanner = document.getElementById('jumbotronBanner');
let isDuelActive = false;
let lastDuelBonus = 0;
let lastAirFlips = 0;
let jumboTimerId = null;
function showJumbotron(text) {
if (!jumbotronBanner) return;
jumbotronBanner.textContent = text;
jumbotronBanner.classList.remove('hidden');
if (jumboTimerId) clearTimeout(jumboTimerId);
jumboTimerId = setTimeout(function () {
jumbotronBanner.classList.add('hidden');
}, 2400);
}
const wagerGroup = document.getElementById('wagerGroup');
const wagerHint = document.getElementById('wagerHint');
const spinOverlay = document.getElementById('spinOverlay');
const spinWheelCanvas = document.getElementById('spinWheelCanvas');
const spinResultText = document.getElementById('spinResultText');
const btnSpinNow = document.getElementById('btnSpinNow');
const btnCloseSpin = document.getElementById('btnCloseSpin');
const rankTitleBadge = document.getElementById('rankTitleBadge');
const trailGroup = document.getElementById('trailGroup');
const trailHint = document.getElementById('trailHint');
const btnOpenTrophies = document.getElementById('btnOpenTrophies');
const trophiesOverlay = document.getElementById('trophiesOverlay');
const trophiesGrid = document.getElementById('trophiesGrid');
const btnCloseTrophies = document.getElementById('btnCloseTrophies');
const dailyQuestsStrip = document.getElementById('dailyQuestsStrip');
const activeBuffBar = document.getElementById('activeBuffBar');
const lockerPreviewCanvas = document.getElementById('lockerPreviewCanvas');
const lockerPreviewTitle = document.getElementById('lockerPreviewTitle');
const lobbyTabs = document.getElementById('lobbyTabs');
const lobbySheet = document.getElementById('lobbySheet');
const btnCloseSheet = document.getElementById('btnCloseSheet');
const heroBallCanvas = document.getElementById('heroBallCanvas');
let activeLobbyTab = null;
function closeLobbySheet() {
activeLobbyTab = null;
if (lobbySheet) lobbySheet.classList.remove('open');
if (lobbyTabs && lobbyTabs.querySelectorAll) {
lobbyTabs.querySelectorAll('.lobby-tab-btn').forEach(function (btn) {
btn.classList.remove('active');
if (btn.setAttribute) btn.setAttribute('aria-selected', 'false');
});
}
}
function setLobbyTab(tabName) {
if (lobbySheet && activeLobbyTab === tabName && lobbySheet.classList.contains('open')) {
closeLobbySheet();
vibrate(8);
return;
}
activeLobbyTab = tabName;
if (lobbySheet) lobbySheet.classList.add('open');
if (lobbyTabs && lobbyTabs.querySelectorAll) {
lobbyTabs.querySelectorAll('.lobby-tab-btn').forEach(function (btn) {
const active = btn.dataset.tab === tabName;
btn.classList.toggle('active', active);
if (btn.setAttribute) btn.setAttribute('aria-selected', active ? 'true' : 'false');
});
}
if (document.querySelectorAll) {
document.querySelectorAll('.lobby-tab-panel').forEach(function (panel) {
panel.classList.toggle('hidden', panel.dataset.tabPanel !== tabName);
});
}
vibrate(10);
}
function drawAnimatedBallOnCanvas(targetCanvas, nowMs, radiusScale) {
if (!targetCanvas || !targetCanvas.getContext) return;
const ctx = targetCanvas.getContext('2d');
if (!ctx || !ctx.arc) return;
const w = targetCanvas.width || 140;
const h = targetCanvas.height || 140;
const cx = w * 0.5;
const cy = h * 0.5;
const r = Math.min(cx, cy) * (radiusScale || 0.44);
const t = (nowMs || 0) * 0.001;
const colorObj =
(SEVEN_BALL_COLORS || []).find((c) => c.id === stats.playerColorId) ||
{ name: 'Volt Lime', color: '#C8F024', darkColor: '#567004' };
const trail = stats.trailMode || 'classic';
ctx.clearRect(0, 0, w, h);
if (trail === 'rainbow') {
ctx.strokeStyle = `hsl(${Math.floor((t * 180) % 360)}, 95%, 62%)`;
ctx.lineWidth = 7;
ctx.beginPath();
ctx.arc(cx, cy, r * 1.48, t * 2, t * 2 + Math.PI * 1.4);
ctx.stroke();
} else if (trail === 'fire') {
ctx.fillStyle = 'rgba(251, 146, 60, 0.36)';
ctx.beginPath();
ctx.arc(cx, cy, r * 1.38 + Math.sin(t * 8) * 5, 0, Math.PI * 2);
ctx.fill();
} else if (trail === 'lightning') {
ctx.strokeStyle = '#00E5FF';
ctx.lineWidth = 3.5;
ctx.beginPath();
ctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2);
ctx.stroke();
} else if (trail === 'stars') {
ctx.fillStyle = '#FFE047';
for (let i = 0; i < 4; i++) {
const ang = t * 2.5 + (i * Math.PI) / 2;
ctx.beginPath();
ctx.arc(cx + Math.cos(ang) * r * 1.5, cy + Math.sin(ang) * r * 1.5, 5, 0, Math.PI * 2);
ctx.fill();
}
}
ctx.save();
ctx.translate(cx, cy);
ctx.rotate(t * 0.9);
if (ctx.createRadialGradient) {
const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.32, r * 0.12, 0, 0, r * 1.1);
grad.addColorStop(0, '#FFFFFF');
grad.addColorStop(0.28, colorObj.color);
grad.addColorStop(1, colorObj.darkColor || '#1E293B');
ctx.fillStyle = grad;
} else {
ctx.fillStyle = colorObj.color;
}
ctx.strokeStyle = '#FFFFFF';
ctx.lineWidth = 3.5;
ctx.beginPath();
ctx.arc(0, 0, r, 0, Math.PI * 2);
ctx.fill();
ctx.stroke();
ctx.beginPath();
ctx.arc(-r * 0.72, 0, r * 0.65, -0.82, 0.82);
ctx.stroke();
ctx.beginPath();
ctx.arc(r * 0.72, 0, r * 0.65, Math.PI - 0.82, Math.PI + 0.82);
ctx.stroke();
ctx.restore();
return { colorObj, trail };
}
function renderLockerPreview(nowMs) {
const info = drawAnimatedBallOnCanvas(lockerPreviewCanvas, nowMs, 0.44);
drawAnimatedBallOnCanvas(heroBallCanvas, nowMs, 0.56);
if (lockerPreviewTitle && info) {
lockerPreviewTitle.textContent = `${info.colorObj.name} · ${info.trail.charAt(0).toUpperCase() + info.trail.slice(1)}`;
}
}
function updateActiveBuffBar() {
if (!activeBuffBar) return;
if (screen !== 'playing' || !match || !match.racers || !match.racers[0]) {
activeBuffBar.classList.add('hidden');
return;
}
const h = match.racers[0];
const pills = [];
if (cupState.active) pills.push(`<span class="buff-pill cup">CUP ${cupState.round + 1}/3</span>`);
if (isDuelActive) pills.push(`<span class="buff-pill combo">1v1 BOSS DUEL</span>`);
if (isDailyRunActive) pills.push(`<span class="buff-pill cup">DAILY</span>`);
if (h.shieldTimer > 0) pills.push(`<span class="buff-pill shield">SHIELD ${h.shieldTimer.toFixed(1)}s</span>`);
if (h.slowTimeOthersTimer > 0) pills.push(`<span class="buff-pill slow">SLOW ${h.slowTimeOthersTimer.toFixed(1)}s</span>`);
if (h.comboCount >= 2) pills.push(`<span class="buff-pill combo">COMBO ×${h.comboCount}</span>`);
if (h.feverMode) pills.push(`<span class="buff-pill fever">FEVER!</span>`);
if (pills.length === 0) {
activeBuffBar.classList.add('hidden');
return;
}
activeBuffBar.innerHTML = pills.join('');
activeBuffBar.classList.remove('hidden');
}
const TRAIL_DEFS = [
{ id: 'classic', label: 'Classic', reqPts: 0, reqWins: 0, desc: 'Default' },
{ id: 'fire', label: 'Fire', reqPts: 100, reqWins: 1, desc: '100 pts or 1 win' },
{ id: 'rainbow', label: 'Rainbow', reqPts: 300, reqWins: 0, desc: '300 lifetime pts' },
{ id: 'lightning', label: 'Bolt', reqPts: 600, reqWins: 0, desc: '600 lifetime pts' },
{ id: 'stars', label: 'Stars', reqPts: 1000, reqWins: 0, desc: '1,000 lifetime pts' },
];
const TROPHY_DEFS = [
{ id: 'first_win', name: 'First Serve', desc: 'Win 1 race', reward: 50, check: (s) => (s.wins || 0) >= 1 },
{ id: 'combo_8', name: 'Combo Virtuoso', desc: 'Hit ×8 combo streak', reward: 60, check: (s) => (s.totalComboMax || 0) >= 1 },
{ id: 'barrier_5', name: 'Barrier Buster', desc: 'Smash 5 shortcut barriers', reward: 60, check: (s) => (s.totalBarriers || 0) >= 5 },
{ id: 'near_miss_5', name: 'Close Call', desc: 'Perform 5 near-miss passes', reward: 50, check: (s) => (s.totalNearMiss || 0) >= 5 },
{ id: 'cup_win', name: 'Cup Champion', desc: 'Win a 3-race Grand Prix Cup', reward: 120, check: (s) => (s.cupWins || 0) >= 1 },
{ id: 'streak_3', name: 'Daily Devotee', desc: 'Reach a 3-day login streak', reward: 75, check: (s) => (s.dailyStreakDays || 1) >= 3 },
{ id: 'bounty_1', name: 'Bounty Hunter', desc: 'Claim a rival bounty', reward: 60, check: (s) => (s.bountiesClaimed || 0) >= 1 },
{ id: 'pts_1000', name: 'Club Star', desc: 'Earn 1,000 lifetime points', reward: 100, check: (s) => (s.lifetimePoints || 0) >= 1000 },
];
function getRankTitle(lifetimePts) {
const p = Number(lifetimePts) || 0;
if (p >= 4000) return { title: 'Grand Slam Legend', color: '#f472b6' };
if (p >= 1500) return { title: 'Ace', color: '#c084fc' };
if (p >= 500) return { title: 'Contender', color: '#38bdf8' };
return { title: 'Rookie', color: '#cbd5e1' };
}
function renderRankTitle() {
if (!rankTitleBadge) return;
const rank = getRankTitle(stats.lifetimePoints || stats.points || 0);
rankTitleBadge.textContent = rank.title;
rankTitleBadge.style.color = rank.color;
}
function isTrailUnlocked(trail) {
const lp = Number(stats.lifetimePoints) || Number(stats.points) || 0;
return lp >= trail.reqPts || (trail.reqWins > 0 && (Number(stats.wins) || 0) >= trail.reqWins);
}
function syncTrailUI() {
const current = stats.trailMode || 'classic';
if (trailGroup && trailGroup.querySelectorAll) {
trailGroup.querySelectorAll('.seg-btn').forEach(function (btn) {
const id = btn.dataset.trail;
const def = TRAIL_DEFS.find((t) => t.id === id);
const unlocked = def ? isTrailUnlocked(def) : false;
btn.disabled = !unlocked;
btn.classList.toggle('active', id === current && unlocked);
});
}
if (trailHint) {
const def = TRAIL_DEFS.find((t) => t.id === current) || TRAIL_DEFS[0];
trailHint.textContent = isTrailUnlocked(def) ? `${def.label} active` : def.desc;
}
}
function getDailyQuestsForToday() {
const today = getTodayKey();
const pool = [
{ id: 'q_win', type: 'wins', label: 'Win 1 Race', target: 1, reward: 40 },
{ id: 'q_balls', type: 'balls', label: 'Collect 25 Balls', target: 25, reward: 30 },
{ id: 'q_barriers', type: 'barriers', label: 'Smash 2 Barriers', target: 2, reward: 35 },
{ id: 'q_nearmiss', type: 'nearmiss', label: '2 Close Passes', target: 2, reward: 35 },
{ id: 'q_skills', type: 'skills', label: 'Grab 2 Skill Balls', target: 2, reward: 35 },
];
if (!stats.questsDate || stats.questsDate !== today || !Array.isArray(stats.dailyQuests)) {
const seed = Number(today) || 1;
const picked = [];
for (let i = 0; i < 3; i++) {
picked.push({ ...pool[(seed + i * 2) % pool.length], progress: 0, claimed: false });
}
stats.questsDate = today;
stats.dailyQuests = picked;
saveStats();
}
return stats.dailyQuests;
}
function progressDailyQuests(delta) {
const quests = getDailyQuestsForToday();
let awarded = 0;
quests.forEach(function (q) {
if (q.claimed) return;
const add = Number(delta[q.type]) || 0;
q.progress = Math.min(q.target, (q.progress || 0) + add);
if (q.progress >= q.target) {
q.claimed = true;
awarded += q.reward;
}
});
if (awarded > 0) {
stats.points = (Number(stats.points) || 0) + awarded;
stats.lifetimePoints = (Number(stats.lifetimePoints) || 0) + awarded;
if (sound.playUnlockFanfare) sound.playUnlockFanfare();
}
}
function renderDailyQuests() {
if (!dailyQuestsStrip) return;
const quests = getDailyQuestsForToday();
dailyQuestsStrip.innerHTML = quests
.map(
(q) =>
`<div class="quest-card${q.claimed ? ' done' : ''}">` +
`<span>${q.claimed ? '✓ ' : ''}${q.label} (${q.progress || 0}/${q.target})</span>` +
`<span class="quest-reward">${q.claimed ? 'Claimed!' : `+${q.reward} pts`}</span>` +
`</div>`
)
.join('');
}
function checkAndRenderTrophies() {
if (!Array.isArray(stats.unlockedTrophies)) stats.unlockedTrophies = [];
const unlockedSet = new Set(stats.unlockedTrophies);
let newlyUnlocked = 0;
TROPHY_DEFS.forEach(function (tr) {
if (!unlockedSet.has(tr.id) && tr.check(stats)) {
unlockedSet.add(tr.id);
stats.points = (Number(stats.points) || 0) + tr.reward;
stats.lifetimePoints = (Number(stats.lifetimePoints) || 0) + tr.reward;
newlyUnlocked += 1;
}
});
stats.unlockedTrophies = Array.from(unlockedSet);
if (newlyUnlocked > 0 && sound.playUnlockFanfare) sound.playUnlockFanfare();
if (btnOpenTrophies) {
btnOpenTrophies.textContent = `🏆 Trophies (${stats.unlockedTrophies.length}/${TROPHY_DEFS.length})`;
}
if (trophiesGrid) {
trophiesGrid.innerHTML = TROPHY_DEFS.map(
(tr) =>
`<div class="trophy-item${unlockedSet.has(tr.id) ? ' unlocked' : ''}">` +
`<span class="trophy-name">${unlockedSet.has(tr.id) ? '🏆 ' : '🔒 '}${tr.name}</span>` +
`<span class="trophy-desc">${tr.desc} · +${tr.reward} pts</span>` +
`</div>`
).join('');
}
}
let activeWagerPct = 0;
let pendingSpinPerk = null;
let spinUsedThisCycle = false;
let spinAnimAngle = 0;
let spinAnimSpeed = 0;
let spinLastSlice = -1;
let spinRunning = false;
const SPIN_PRIZES = [
{ id: 'pts40', label: '+40 PTS', color: '#0ea5e9', points: 40 },
{ id: 'balls3', label: '3-BALL', color: '#84cc16', perk: 'balls3' },
{ id: 'turbo3', label: 'TURBO 3s', color: '#f97316', perk: 'turbo3' },
{ id: 'magnet8', label: 'MAGNET 8s', color: '#8b5cf6', perk: 'magnet8' },
{ id: 'doublePts', label: '2× PTS', color: '#eab308', perk: 'doublePts' },
{ id: 'pts100', label: '+100 PTS', color: '#ec4899', points: 100 },
];
const cupState = {
active: false,
round: 0,
tiers: [0, 2, 4],
scores: [0, 0, 0, 0],
wins: 0,
};
let lastWagerDelta = 0;
let lastCupBonus = 0;
let lastNearMissCount = 0;
let lastBarriersBroken = 0;
function getDailyStreakMultiplier() {
const days = Math.max(1, Number(stats.dailyStreakDays) || 1);
return Math.min(2.0, Number((1 + (days - 1) * 0.1).toFixed(1)));
}
function updateLoginStreak() {
const today = getTodayKey();
const prev = stats.lastStreakDate || '';
if (prev !== today) {
if (prev) {
const prevNum = Date.UTC(
Number(prev.slice(0, 4)),
Number(prev.slice(4, 6)) - 1,
Number(prev.slice(6, 8))
);
const nowNum = Date.UTC(
Number(today.slice(0, 4)),
Number(today.slice(4, 6)) - 1,
Number(today.slice(6, 8))
);
const diffDays = Math.round((nowNum - prevNum) / 86400000);
stats.dailyStreakDays = diffDays === 1 ? Math.min(11, (Number(stats.dailyStreakDays) || 1) + 1) : 1;
} else {
stats.dailyStreakDays = Math.max(1, Number(stats.dailyStreakDays) || 1);
}
stats.lastStreakDate = today;
saveStats();
}
if (streakBadge) {
streakBadge.textContent = `Day ${stats.dailyStreakDays || 1} · ${getDailyStreakMultiplier().toFixed(1)}×`;
}
}
function syncWagerUI() {
if (wagerGroup && wagerGroup.querySelectorAll) {
wagerGroup.querySelectorAll('.seg-btn').forEach(function (btn) {
const v = Number(btn.dataset.wager) || 0;
btn.classList.toggle('active', v === activeWagerPct);
});
}
if (wagerHint) {
const stake = Math.floor((Number(stats.points) || 0) * (activeWagerPct / 100));
wagerHint.textContent = activeWagerPct > 0 ? `${stake} pts staked` : '0 pts staked';
}
}
function syncSpinButton() {
if (!btnOpenSpin) return;
if (pendingSpinPerk) {
const found = SPIN_PRIZES.find(function (p) { return p.perk === pendingSpinPerk; });
btnOpenSpin.textContent = `Perk: ${found ? found.label : 'Ready'}`;
btnOpenSpin.disabled = true;
} else if (spinUsedThisCycle) {
btnOpenSpin.textContent = 'Spin After Race';
btnOpenSpin.disabled = true;
} else {
btnOpenSpin.textContent = 'Lucky Spin';
btnOpenSpin.disabled = false;
}
}
function drawSpinWheel() {
if (!spinWheelCanvas || !spinWheelCanvas.getContext) return;
const ctx = spinWheelCanvas.getContext('2d');
if (!ctx || !ctx.arc) return;
const w = spinWheelCanvas.width || 240;
const h = spinWheelCanvas.height || 240;
const cx = w * 0.5;
const cy = h * 0.5;
const r = Math.min(cx, cy) - 10;
const slice = (Math.PI * 2) / SPIN_PRIZES.length;
ctx.clearRect(0, 0, w, h);
for (let i = 0; i < SPIN_PRIZES.length; i++) {
const a0 = spinAnimAngle + i * slice;
const a1 = a0 + slice;
ctx.beginPath();
ctx.moveTo(cx, cy);
ctx.arc(cx, cy, r, a0, a1);
ctx.closePath();
ctx.fillStyle = SPIN_PRIZES[i].color;
ctx.fill();
ctx.strokeStyle = 'rgba(15, 23, 42, 0.7)';
ctx.lineWidth = 2;
ctx.stroke();
ctx.save();
ctx.translate(cx, cy);
ctx.rotate(a0 + slice * 0.5);
ctx.fillStyle = '#FFFFFF';
ctx.font = '800 12px "Segoe UI", system-ui, sans-serif';
ctx.textAlign = 'right';
ctx.textBaseline = 'middle';
ctx.fillText(SPIN_PRIZES[i].label, r - 12, 0);
ctx.restore();
}
ctx.fillStyle = '#0F172A';
ctx.beginPath();
ctx.arc(cx, cy, 18, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#F8FAFC';
ctx.beginPath();
ctx.moveTo(cx, 2);
ctx.lineTo(cx - 9, 18);
ctx.lineTo(cx + 9, 18);
ctx.closePath();
ctx.fill();
}
function stepSpinAnimation() {
if (!spinRunning) return;
spinAnimAngle += spinAnimSpeed;
spinAnimSpeed *= 0.976;
const slice = (Math.PI * 2) / SPIN_PRIZES.length;
const pointerAngle = (-Math.PI * 0.5 - (spinAnimAngle % (Math.PI * 2)) + Math.PI * 4) % (Math.PI * 2);
const sliceIdx = Math.floor(pointerAngle / slice) % SPIN_PRIZES.length;
if (sliceIdx !== spinLastSlice) {
spinLastSlice = sliceIdx;
if (sound.playSpinTick) sound.playSpinTick();
}
drawSpinWheel();
if (spinAnimSpeed <= 0.008) {
spinRunning = false;
const prize = SPIN_PRIZES[sliceIdx];
spinUsedThisCycle = true;
if (prize.points) {
stats.points = Math.max(0, Math.floor(Number(stats.points) || 0)) + prize.points;
saveStats();
renderUpgradesShop();
syncWagerUI();
if (spinResultText) spinResultText.textContent = `Won ${prize.label}! Added to your Points.`;
} else {
pendingSpinPerk = prize.perk;
if (spinResultText) spinResultText.textContent = `Won ${prize.label}! Active on next race.`;
}
sound.playVictory(true);
syncSpinButton();
return;
}
requestAnimationFrame(stepSpinAnimation);
}
function makeCupNode(roundIdx) {
const tierIdx = cupState.tiers[roundIdx] || 0;
const tierNodes = routeMap && routeMap.tiers && routeMap.tiers[tierIdx];
const base = (tierNodes && tierNodes[0]) || {
id: `cup-r${roundIdx}`,
routeSeed: routeMapSeed + 91 + roundIdx * 37,
localTierIndex: tierIdx,
tierIndex: tierIdx,
chapterNumber: currentChapter,
theme: ['forest', 'beach', 'desert', 'ice', 'fire'][tierIdx] || 'forest',
title: `Cup Race ${roundIdx + 1}`,
modifier: 'balanced',
modifierLabel: 'Grand Prix Cup',
challengeLabel: `Cup ${roundIdx + 1}/3`,
};
return {
...base,
title: `Grand Prix Cup · R${roundIdx + 1}/3 (${base.themeLabel || base.theme})`,
challengeLabel: `CUP ${roundIdx + 1}/3`,
};
}
const btnNightMode = document.getElementById('btnNightMode');
const menuNight = document.getElementById('menuNight');
const compoundGroup = document.getElementById('compoundGroup');
const sensitivitySlider = document.getElementById('sensitivitySlider');
const sensitivityValue = document.getElementById('sensitivityValue');
const btnSensitivityDefault = document.getElementById('btnSensitivityDefault');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
let isDailyRunActive = false;
let lastEarnedPoints = 0;
let lastLevelGiftPoints = 0;
function vibrate(pattern) {
try {
if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
navigator.vibrate(pattern);
}
} catch (_err) {
}
}
function getTodayKey() {
const d = new Date();
const y = d.getFullYear();
const m = String(d.getMonth() + 1).padStart(2, '0');
const day = String(d.getDate()).padStart(2, '0');
return `${y}${m}${day}`;
}
function getNemesisBotId() {
const losses = stats.nemesisLosses || {};
let topId = null;
let topCount = 0;
for (let id = 1; id <= 3; id++) {
const c = Number(losses[id] || 0);
if (c > topCount) {
topCount = c;
topId = id;
}
}
return topId;
}
function syncDailyRunButton() {
if (!btnDailyRun) return;
const key = getTodayKey();
const best = stats.dailyBest && stats.dailyBest.date === key ? stats.dailyBest.time : null;
btnDailyRun.innerHTML = best ? `⚡<span>${formatTime(best)}</span>` : '⚡<span>DAILY</span>';
}
function getNextDailyGiftReward() {
const streak = Math.max(0, Math.min(6, Number(stats.dailyGiftStreak) || 0));
return 50 + streak * 25;
}
function syncDailyGiftUI() {
if (!btnDailyGift) return;
const today = getTodayKey();
const claimed = stats.dailyGiftDate === today;
if (claimed) {
btnDailyGift.textContent = `✓ Daily Gift Claimed · Streak ${stats.dailyGiftStreak || 1}d`;
btnDailyGift.disabled = true;
} else {
btnDailyGift.textContent = `🎁 Daily Gift (+${getNextDailyGiftReward()} pts)`;
btnDailyGift.disabled = false;
}
}
function syncSensitivityUI() {
const sens = typeof stats.sensitivity === 'number' && Number.isFinite(stats.sensitivity) ? stats.sensitivity : 1.0;
const isDefault = Math.abs(sens - 1.0) < 0.01;
if (sensitivitySlider) sensitivitySlider.value = String(Math.round(sens * 100));
if (sensitivityValue) sensitivityValue.textContent = isDefault ? '1.0× (Default)' : `${sens.toFixed(1)}×`;
if (btnSensitivityDefault) btnSensitivityDefault.classList.toggle('active', isDefault);
}
function syncNightUI() {
const night = Boolean(stats.nightMode);
if (btnNightMode) {
btnNightMode.textContent = night ? 'Night: On' : 'Night: Off';
btnNightMode.classList.toggle('active', night);
}
if (menuNight) {
const span = menuNight.querySelector('span');
if (span) span.textContent = night ? 'Lighting: Night' : 'Lighting: Day';
}
}
function syncCompoundUI() {
if (!compoundGroup) return;
const compId = stats.compoundId || 'hard';
compoundGroup.querySelectorAll('.seg-btn').forEach(function (el) {
el.classList.toggle('active', el.dataset.comp === compId);
});
}
function syncVolumeUI() {
const vol = typeof stats.volume === 'number' && Number.isFinite(stats.volume) ? stats.volume : 0.72;
const pct = Math.round(vol * 100);
if (volumeSlider) volumeSlider.value = String(pct);
if (volumeValue) volumeValue.textContent = `${pct}%`;
}
function getUpgradesState() {
if (!stats.upgrades || typeof stats.upgrades !== 'object') {
stats.upgrades = { speed: 0, magnet: 0, dash: 0, multiplier: 0 };
}
return stats.upgrades;
}
function renderColorPicker() {
if (!colorPickerGrid || !SEVEN_BALL_COLORS) return;
const activeId = stats.playerColorId || SEVEN_BALL_COLORS[0].id;
const chosen = SEVEN_BALL_COLORS.find((c) => c.id === activeId) || SEVEN_BALL_COLORS[0];
if (selectedColorName) selectedColorName.textContent = chosen.name;
colorPickerGrid.innerHTML = '';
SEVEN_BALL_COLORS.forEach(function (entry) {
const btn = document.createElement('button');
btn.type = 'button';
btn.className = `color-swatch-btn${entry.id === chosen.id ? ' active' : ''}`;
btn.dataset.colorId = entry.id;
btn.innerHTML = `
<span class="color-ball-dot" style="background:${entry.color}"></span>
<span>${entry.name.split(' ')[1] || entry.name}</span>
`;
btn.addEventListener('click', function () {
stats.playerColorId = entry.id;
saveStats();
renderColorPicker();
if (screen === 'lobby') createPreviewMatch();
});
colorPickerGrid.appendChild(btn);
});
}
function renderUpgradesShop() {
const pts = Math.max(0, Math.floor(Number(stats.points) || 0));
if (lobbyPointsText) lobbyPointsText.textContent = `Points: ${pts}`;
if (shopPointsHint) shopPointsHint.textContent = `Available: ${pts} pts`;
if (!upgradesGrid || !UPGRADE_DEFS) return;
const upgrades = getUpgradesState();
upgradesGrid.innerHTML = '';
Object.keys(UPGRADE_DEFS).forEach(function (key) {
const def = UPGRADE_DEFS[key];
const lv = Math.max(0, Math.min(def.maxLevel, Math.floor(Number(upgrades[key]) || 0)));
const nextCost = getUpgradeCost ? getUpgradeCost(key, lv) : null;
const isMax = nextCost === null;
const canAfford = !isMax && pts >= nextCost;
const card = document.createElement('div');
card.className = 'upgrade-card';
card.innerHTML = `
<div class="upgrade-info">
<div class="upgrade-title-row">
<span>${def.name}</span>
<span class="upgrade-lv">Lv ${lv}/${def.maxLevel}</span>
</div>
<div class="upgrade-desc">${def.shortDesc}</div>
</div>
<button class="upgrade-buy-btn" type="button" ${canAfford ? '' : 'disabled'}>
${isMax ? 'MAX' : `${nextCost} pts`}
</button>
`;
const buyBtn = card.querySelector('.upgrade-buy-btn');
buyBtn.addEventListener('click', function () {
const cost = getUpgradeCost(key, upgrades[key]);
if (cost === null || (Number(stats.points) || 0) < cost) return;
stats.points = Math.max(0, Math.floor(Number(stats.points) || 0)) - cost;
upgrades[key] = lv + 1;
saveStats();
sound.playPickup(true, currentNode ? currentNode.theme : 'forest');
renderUpgradesShop();
if (screen === 'lobby') createPreviewMatch();
});
upgradesGrid.appendChild(card);
});
}
const lobbyOverlay = document.getElementById('lobbyOverlay');
const routeMapOverlay = document.getElementById('routeMapOverlay');
const pauseOverlay = document.getElementById('pauseOverlay');
const podiumOverlay = document.getElementById('podiumOverlay');
const biomeStrip = document.getElementById('biomeStrip');
const lobbyChapterSub = document.getElementById('lobbyChapterSub');
const devGithubLink = document.getElementById('devGithubLink');
const devGithubText = document.getElementById('devGithubText');
const selectedTierHint = document.getElementById('selectedTierHint');
const cpuRosterEl = document.getElementById('cpuRoster');
const bestStatsText = document.getElementById('bestStatsText');
const routeMapTitle = document.getElementById('routeMapTitle');
const routeMapSub = document.getElementById('routeMapSub');
const routeTiersGrid = document.getElementById('routeTiersGrid');
const routeLinksSvg = document.getElementById('routeLinksSvg');
const btnWavePrev = document.getElementById('btnWavePrev');
const btnWaveNext = document.getElementById('btnWaveNext');
const podiumBadge = document.getElementById('podiumBadge');
const podiumTitle = document.getElementById('podiumTitle');
const podiumSub = document.getElementById('podiumSub');
const podiumSummary = document.getElementById('podiumSummary');
const podiumBody = document.getElementById('podiumBody');
const podiumConfettiCanvas = document.getElementById('podiumConfettiCanvas');
let podiumConfettiRaf = null;
function stopPodiumConfetti() {
if (podiumConfettiRaf !== null) {
cancelAnimationFrame(podiumConfettiRaf);
podiumConfettiRaf = null;
}
if (podiumConfettiCanvas) {
const cctx = podiumConfettiCanvas.getContext('2d');
if (cctx) cctx.clearRect(0, 0, podiumConfettiCanvas.width, podiumConfettiCanvas.height);
}
}
function startPodiumConfetti(isWin) {
stopPodiumConfetti();
if (!podiumConfettiCanvas) return;
const cctx = podiumConfettiCanvas.getContext('2d');
if (!cctx) return;
const w = (podiumConfettiCanvas.width = window.innerWidth);
const h = (podiumConfettiCanvas.height = window.innerHeight);
const palette = isWin
? ['#FACC15', '#E4FF64', '#38BDF8', '#FFFFFF', '#FB923C']
: ['#94A3B8', '#38BDF8', '#C8F024', '#E2E8F0'];
const count = isWin ? 110 : 40;
const pieces = [];
for (let i = 0; i < count; i++) {
pieces.push({
x: w * 0.5 + (Math.random() - 0.5) * w * 0.55,
y: h * 0.35 + (Math.random() - 0.5) * 80,
vx: (Math.random() - 0.5) * 320,
vy: -180 - Math.random() * 260,
rot: Math.random() * Math.PI * 2,
vrot: (Math.random() - 0.5) * 10,
w: 6 + Math.random() * 5,
hh: 4 + Math.random() * 4,
color: palette[i % palette.length],
alpha: 1,
});
}
let prev = performance.now();
function tick(now) {
const dt = Math.min(0.05, (now - prev) / 1000);
prev = now;
cctx.clearRect(0, 0, w, h);
let alive = 0;
for (let i = 0; i < pieces.length; i++) {
const p = pieces[i];
p.vy += 420 * dt;
p.x += p.vx * dt;
p.y += p.vy * dt;
p.rot += p.vrot * dt;
if (p.y > h * 0.85) p.alpha = Math.max(0, p.alpha - dt * 1.8);
if (p.y < h + 30 && p.alpha > 0.02) {
alive++;
cctx.save();
cctx.globalAlpha = p.alpha;
cctx.translate(p.x, p.y);
cctx.rotate(p.rot);
cctx.fillStyle = p.color;
cctx.fillRect(-p.w * 0.5, -p.hh * 0.5, p.w, p.hh);
cctx.restore();
}
}
if (alive > 0 && screen === 'podium') {
podiumConfettiRaf = requestAnimationFrame(tick);
} else {
stopPodiumConfetti();
}
}
podiumConfettiRaf = requestAnimationFrame(tick);
}
const BIOME_SVGS = {
forest:
'<svg viewBox="0 0 20 20" width="15" height="15"><path d="M10 2 L16 11 H12.5 L17 17 H3 L7.5 11 H4 Z" fill="#4ADE80"/></svg>',
beach:
'<svg viewBox="0 0 20 20" width="15" height="15"><circle cx="10" cy="7" r="4" fill="#FACC15"/><path d="M2 14 Q6 11 10 14 T18 14" fill="none" stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round"/></svg>',
desert:
'<svg viewBox="0 0 20 20" width="15" height="15"><path d="M10 3 V17 M6 7 V11 H10 M14 8 V12 H10" fill="none" stroke="#FBBF24" stroke-width="2.6" stroke-linecap="round"/></svg>',
ice:
'<svg viewBox="0 0 20 20" width="15" height="15"><path d="M10 2 V18 M3 6 L17 14 M17 6 L3 14" fill="none" stroke="#93C5FD" stroke-width="2" stroke-linecap="round"/></svg>',
fire:
'<svg viewBox="0 0 20 20" width="15" height="15"><path d="M10 2 C14 7, 16 10, 15 14 A5 5 0 0 1 5 14 C4 11, 6 9, 8 7 C8 10, 11 10, 10 2 Z" fill="#FB923C"/></svg>',
underwater:
'<svg viewBox="0 0 20 20" width="15" height="15"><path d="M10 2 C7 7, 5 9.5, 5 12.5 A5 5 0 0 0 15 12.5 C15 9.5, 13 7, 10 2 Z" fill="#2DD4BF"/></svg>',
sky:
'<svg viewBox="0 0 20 20" width="15" height="15"><path d="M6 15 H15 A3 3 0 0 0 15 9 A4 4 0 0 0 7.2 8 A3 3 0 0 0 6 15 Z" fill="#E0F2FE"/></svg>',
land:
'<svg viewBox="0 0 20 20" width="15" height="15"><path d="M2 15 Q7 7 12 12 T18 11 V17 H2 Z" fill="#A3E635"/></svg>',
mountain:
'<svg viewBox="0 0 20 20" width="15" height="15"><path d="M2 16 L9 4 L13 11 L15 8 L18 16 Z" fill="#CBD5E1"/><path d="M9 4 L11 7.5 L7 7.5 Z" fill="#FFFFFF"/></svg>',
};
const TIER_SPEED_DESCRIPTIONS = [
'Tier 1 · Easy · Slow Bots',
'Tier 2 · Easy · Slow Bots',
'Tier 3 · Moderate · Faster Bots',
'Tier 4 · Difficult · Bots Match Your Speed',
'Tier 5 · Very Difficult · Top Bot Speed',
];
let stats = loadStats();
let difficulty = 'pro';
let customBotSpeed =
typeof stats.customBotSpeed === 'number' && Number.isFinite(stats.customBotSpeed)
? Math.max(0.3, Math.min(1.25, stats.customBotSpeed))
: null;
let selectedStartTier = 0;
let nameSeed = Math.floor(Math.random() * 1000000) + 1;
let cpuProfiles = assignComputerPlayers(createRng(nameSeed));
let currentChapter = Math.max(1, Number(stats.currentChapter || 1));
let maxUnlockedChapter = Math.max(currentChapter, Number(stats.maxUnlockedChapter || 1));
let routeMapSeed = Number(stats.routeMapSeed || Math.floor(Math.random() * 1000000) + 1);
let routeMap = generateRouteMap(routeMapSeed, 0, currentChapter);
let completedNodeIds = new Set(Array.isArray(stats.completedIds) ? stats.completedIds : []);
let currentNode = getNextPlayableNode(routeMap, completedNodeIds) || routeMap.tiers[0][0];
selectedStartTier = Math.max(0, currentNode.localTierIndex || 0);
let screen = 'lobby';
let routeMapReturnScreen = 'lobby';
let match = null;
let toastDismissedWinner = false;
let lastHumanCleared = false;
const keys = Object.create(null);
let dashQueued = false;
const pointerDrag = {
active: false,
startX: 0,
startY: 0,
currX: 0,
currY: 0,
};
function loadStats() {
try {
const raw = localStorage.getItem(STORAGE_KEY);
if (raw) {
const parsed = JSON.parse(raw);
if (parsed.points === undefined) {
parsed.points = (Number(parsed.wins) || 0) * 35 + (Number(parsed.matches) || 0) * 10;
}
if (!parsed.upgrades) {
parsed.upgrades = { speed: 0, magnet: 0, dash: 0, multiplier: 0 };
}
if (!parsed.playerColorId) {
parsed.playerColorId = 'volt';
}
if (typeof parsed.sensitivity !== 'number' || !Number.isFinite(parsed.sensitivity)) {
parsed.sensitivity = 1.0;
}
if (typeof parsed.volume !== 'number' || !Number.isFinite(parsed.volume)) {
parsed.volume = 0.72;
}
return parsed;
}
} catch (_err) {
}
return {
wins: 0,
matches: 0,
points: 0,
playerColorId: 'volt',
compoundId: 'hard',
nightMode: false,
sensitivity: 1.0,
volume: 0.72,
dailyGiftDate: '',
dailyGiftStreak: 0,
lastStreakDate: '',
dailyStreakDays: 1,
lifetimePoints: 0,
trailMode: 'classic',
unlockedTrophies: [],
totalBarriers: 0,
totalNearMiss: 0,
totalComboMax: 0,
cupWins: 0,
bountiesClaimed: 0,
questsDate: '',
dailyQuests: null,
upgrades: { speed: 0, magnet: 0, dash: 0, multiplier: 0 },
completedIds: [],
currentChapter: 1,
maxUnlockedChapter: 1,
routeMapSeed: 0,
githubUrl: '',
customBotSpeed: null,
nemesisLosses: {},
dailyBest: null,
};
}
function saveStats() {
stats.completedIds = Array.from(completedNodeIds);
stats.currentChapter = currentChapter;
stats.maxUnlockedChapter = maxUnlockedChapter;
stats.routeMapSeed = routeMapSeed;
stats.customBotSpeed = customBotSpeed;
if (!stats.nemesisLosses) stats.nemesisLosses = {};
if (!stats.upgrades) stats.upgrades = { speed: 0, magnet: 0, dash: 0, multiplier: 0 };
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
} catch (_err) {
}
}
function renderGithubLink() {
const rawUrl = (DEVELOPER_GITHUB_URL || stats.githubUrl || '').trim();
if (rawUrl) {
devGithubLink.href = rawUrl;
devGithubLink.target = '_blank';
devGithubLink.rel = 'noopener noreferrer';
const handle = rawUrl.replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\/+$/, '');
devGithubText.textContent = handle ? `github.com/${handle}` : 'Developer GitHub';
devGithubLink.title = rawUrl;
} else {
devGithubLink.href = '#';
devGithubLink.removeAttribute('target');
devGithubText.textContent = 'Add GitHub';
devGithubLink.title = 'Click to add your GitHub profile link';
}
}
function formatTime(sec) {
const mins = Math.floor(sec / 60);
const rem = sec % 60;
return `${String(mins).padStart(2, '0')}:${rem.toFixed(1).padStart(4, '0')}`;
}
function blurActiveElement() {
if (document.activeElement && typeof document.activeElement.blur === 'function') {
document.activeElement.blur();
}
}
function renderLobbyBiomes() {
if (!isTierUnlocked(routeMap, selectedStartTier, completedNodeIds)) {
selectedStartTier = 0;
}
lobbyChapterSub.textContent = `Chapter ${currentChapter} · ${routeMap.chapterName} · ${routeMap.chapterTagline}`;
biomeStrip.innerHTML = '';
for (let t = 0; t < 5; t++) {
const tierObj = routeMap.tiers[t];
const theme = tierObj[0].theme;
const biomeShort = theme.charAt(0).toUpperCase() + theme.slice(1);
const prog = getTierProgress(routeMap, t, completedNodeIds);
const statusText = prog.isCleared
? `${prog.cleared}/${prog.total} Cleared`
: prog.isUnlocked
? `${prog.cleared}/${prog.total} Ready`
: `Locked (0/${prog.total})`;
const btn = document.createElement('button');
btn.type = 'button';
btn.disabled = !prog.isUnlocked;
btn.className = `biome-tile${t === selectedStartTier ? ' active' : ''}${prog.isUnlocked ? '' : ' locked'}`;
btn.dataset.theme = theme;
btn.innerHTML = `
<div class="biome-tile-top">
${BIOME_SVGS[theme] || ''}
<span>TIER ${t + 1}</span>
</div>
<div class="biome-tile-name">${biomeShort}</div>
<div class="biome-tile-diff">${statusText}</div>
`;
btn.addEventListener('click', function () {
if (!prog.isUnlocked) return;
selectedStartTier = t;
const nextInTier =
tierObj.find((n) => !completedNodeIds.has(n.id)) || tierObj[0];
currentNode = nextInTier;
renderLobbyBiomes();
createPreviewMatch();
});
biomeStrip.appendChild(btn);
}
const selProg = getTierProgress(routeMap, selectedStartTier, completedNodeIds);
const tierNumber = selectedStartTier + 1;
const nextStageIdx = Math.min(selProg.total, selProg.cleared + 1);
const btnPlayQuick = document.getElementById('btnPlayQuick');
btnPlayQuick.textContent = selProg.isCleared ? 'REPLAY' : 'PLAY';
btnPlayQuick.title = `Ch.${currentChapter} Tier ${tierNumber} (${selProg.cleared}/${selProg.total})`;
const selTheme = routeMap.tiers[selectedStartTier][0].theme;
const selThemeShort = selTheme.charAt(0).toUpperCase() + selTheme.slice(1);
selectedTierHint.textContent = `${selThemeShort} · ${TIER_SPEED_DESCRIPTIONS[selectedStartTier]}`;
}
function renderLobbyRoster() {
cpuRosterEl.innerHTML = '';
cpuProfiles.forEach(function (cpu, idx) {
const li = document.createElement('li');
li.className = 'cpu-card';
li.innerHTML = `
<div class="cpu-slot">
<span class="swatch-dot" style="background:${PLAYER_COLORS[idx + 1]}"></span>
<span>${cpu.slotLabel}</span>
</div>
<div class="cpu-name">${cpu.name}</div>
`;
cpuRosterEl.appendChild(li);
});
bestStatsText.textContent = `Wins: ${stats.wins} · Races: ${stats.matches}`;
}
function renderRouteMap() {
routeMapTitle.textContent = `Chapter ${currentChapter}: ${routeMap.chapterName} (Tiers 1–5)`;
routeMapSub.textContent = `${routeMap.chapterTagline} · Clear all stages in each tier: 1 → 2 → 3 → 2 → 1`;
const waveCleared = isWaveCleared(routeMap, completedNodeIds);
const nextChInfo = getChapterInfo(currentChapter + 1, routeMapSeed);
const canGoNext = waveCleared || currentChapter < maxUnlockedChapter;
btnWavePrev.classList.toggle('hidden', currentChapter <= 1);
btnWavePrev.textContent = `Chapter ${currentChapter - 1}`;
btnWaveNext.disabled = !canGoNext;
btnWaveNext.textContent = canGoNext
? `Ch.${currentChapter + 1}: ${nextChInfo.name}`
: `Ch.${currentChapter + 1} (Clear T5)`;
routeTiersGrid.innerHTML = '';
const nodeButtons = new Map();
routeMap.tiers.forEach(function (tier, localIdx) {
const col = document.createElement('div');
col.className = 'route-tier-col';
const prog = getTierProgress(routeMap, localIdx, completedNodeIds);
const colHead = document.createElement('div');
colHead.className = `route-col-head${prog.isCleared ? ' cleared' : prog.isUnlocked ? '' : ' locked'}`;
colHead.innerHTML = `
<span>TIER ${tier[0].tierIndex + 1}</span>
<span>${prog.cleared}/${prog.total}</span>
`;
col.appendChild(colHead);
tier.forEach(function (node) {
const isCompleted = completedNodeIds.has(node.id);
const btn = document.createElement('button');
btn.type = 'button';
btn.disabled = !prog.isUnlocked;
btn.dataset.theme = node.theme;
btn.className = `route-node ${
!prog.isUnlocked ? 'locked' : isCompleted ? 'completed' : 'available'
}`;
const statusTag = !prog.isUnlocked
? 'LOCKED'
: isCompleted
? 'CLEARED'
: node.challengeLabel.toUpperCase();
btn.innerHTML = `
<div class="node-tier">
<span>${BIOME_SVGS[node.theme] || ''} TIER ${node.tierIndex + 1}</span>
<span>${statusTag}</span>
</div>
<div class="node-title">${node.title}</div>
<div class="node-meta">${node.themeLabel} · ${node.modifierLabel}</div>
`;
btn.addEventListener('click', function () {
if (!prog.isUnlocked) return;
startMatchForNode(node);
});
col.appendChild(btn);
nodeButtons.set(node.id, btn);
});
routeTiersGrid.appendChild(col);
});
requestAnimationFrame(function () {
const wrapRect = routeTiersGrid.parentElement.getBoundingClientRect();
routeLinksSvg.setAttribute('viewBox', `0 0 ${wrapRect.width} ${wrapRect.height}`);
routeLinksSvg.innerHTML = '';
routeMap.tiers.forEach(function (tier, localIdx) {
const tierCleared = getTierProgress(routeMap, localIdx, completedNodeIds).isCleared;
tier.forEach(function (node) {
const fromEl = nodeButtons.get(node.id);
if (!fromEl) return;
const fr = fromEl.getBoundingClientRect();
const x1 = fr.right - wrapRect.left;
const y1 = fr.top + fr.height * 0.5 - wrapRect.top;
node.nextIds.forEach(function (nextId) {
const toEl = nodeButtons.get(nextId);
if (!toEl) return;
const tr = toEl.getBoundingClientRect();
const x2 = tr.left - wrapRect.left;
const y2 = tr.top + tr.height * 0.5 - wrapRect.top;
const cx = (x1 + x2) * 0.5;
const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
path.setAttribute('d', `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`);
path.setAttribute('stroke', tierCleared ? '#C8F024' : 'rgba(148, 174, 192, 0.3)');
path.setAttribute('stroke-width', tierCleared ? '3' : '2');
path.setAttribute('fill', 'none');
routeLinksSvg.appendChild(path);
});
});
});
});
}
function setGameMenuOpen(open) {
if (!gameMenuPopover || !btnGameMenu) return;
gameMenuPopover.classList.toggle('hidden', !open);
btnGameMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
}
function syncMuteUI() {
const muted = sound.isMuted();
if (btnMuteHud) btnMuteHud.textContent = muted ? 'Muted' : 'Sound On';
if (menuMute) {
const span = menuMute.querySelector('span');
if (span) span.textContent = muted ? 'Sound: Off' : 'Sound: On';
}
}
function getBotSpeedLabel(mult) {
const pct = Math.round(mult * 100);
if (pct <= 45) return `${pct}% · Very Slow`;
if (pct <= 65) return `${pct}% · Slow`;
if (pct <= 85) return `${pct}% · Medium`;
if (pct <= 105) return `${pct}% · Equal`;
return `${pct}% · Fast`;
}
function syncBotSpeedUI() {
if (!botSpeedSlider || !botSpeedValue || !btnBotSpeedAuto) return;
if (customBotSpeed === null) {
botSpeedValue.textContent = 'Auto (Tier)';
btnBotSpeedAuto.classList.add('active');
} else {
botSpeedSlider.value = String(Math.round(customBotSpeed * 100));
botSpeedValue.textContent = getBotSpeedLabel(customBotSpeed);
btnBotSpeedAuto.classList.remove('active');
}
}
function drawMinimap() {
if (!match || !minimapCanvas || screen !== 'playing') return;
const dpr = Math.min(2, window.devicePixelRatio || 1);
const cssW = minimapCanvas.clientWidth || 66;
const cssH = minimapCanvas.clientHeight || 158;
const tw = Math.round(cssW * dpr);
const th = Math.round(cssH * dpr);
if (minimapCanvas.width !== tw || minimapCanvas.height !== th) {
minimapCanvas.width = tw;
minimapCanvas.height = th;
}
const mctx = minimapCanvas.getContext('2d');
if (!mctx) return;
mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
mctx.clearRect(0, 0, cssW, cssH);
const level = match.level;
const padX = 6;
const padY = 8;
const innerW = cssW - padX * 2;
const innerH = cssH - padY * 2;
const finishY = typeof level.finishLineY === 'number' ? level.finishLineY : level.zones[level.stageCount].yTop;
const yTopWorld = Math.min(finishY, level.zones[level.stageCount].yTop) - 20;
const yBotWorld = Math.max(level.startY, level.zones[0].yBottom) + 20;
const spanY = Math.max(1, yBotWorld - yTopWorld);
const mapX = function (wx) {
return padX + (wx / level.arenaWidth) * innerW;
};
const mapY = function (wy) {
return padY + ((wy - yTopWorld) / spanY) * innerH;
};
mctx.fillStyle = 'rgba(148, 163, 184, 0.24)';
mctx.strokeStyle = 'rgba(226, 232, 240, 0.34)';
mctx.lineWidth = 1;
for (let z = 0; z < level.zones.length; z++) {
const zone = level.zones[z];
const steps = 6;
mctx.beginPath();
for (let s = 0; s <= steps; s++) {
const wy = zone.yTop + (zone.yBottom - zone.yTop) * (s / steps);
const b = getZoneXBoundsAtY ? getZoneXBoundsAtY(zone, wy) : { xMin: zone.xMin, xMax: zone.xMax };
const mx = mapX(b.xMin);
const my = mapY(wy);
if (s === 0) mctx.moveTo(mx, my);
else mctx.lineTo(mx, my);
}
for (let s = steps; s >= 0; s--) {
const wy = zone.yTop + (zone.yBottom - zone.yTop) * (s / steps);
const b = getZoneXBoundsAtY ? getZoneXBoundsAtY(zone, wy) : { xMin: zone.xMin, xMax: zone.xMax };
mctx.lineTo(mapX(b.xMax), mapY(wy));
}
mctx.closePath();
mctx.fill();
mctx.stroke();
}
const colors = PLAYER_COLORS;
for (let bi = 0; bi < match.bridges.length; bi++) {
const br = match.bridges[bi];
const builtCount = br.slots.filter(function (s) { return s.ownerTeam !== null; }).length;
const lastOwned = br.slots.find(function (s) { return s.ownerTeam !== null; });
mctx.strokeStyle =
builtCount > 0 && lastOwned
? colors[lastOwned.ownerTeam] || '#94A3B8'
: 'rgba(148, 163, 184, 0.42)';
mctx.lineWidth = builtCount === br.slots.length ? 2.6 : 1.6;
mctx.beginPath();
const bSteps = 8;
for (let s = 0; s <= bSteps; s++) {
const t = s / bSteps;
const wy = br.yTop + (br.yBottom - br.yTop) * t;
const wx = getBridgeCenterXAtY ? getBridgeCenterXAtY(br, wy) : br.x;
if (s === 0) mctx.moveTo(mapX(wx), mapY(wy));
else mctx.lineTo(mapX(wx), mapY(wy));
}
mctx.stroke();
}
const fy = mapY(finishY);
mctx.strokeStyle = '#E4FF64';
mctx.lineWidth = 2;
mctx.setLineDash([3, 2]);
mctx.beginPath();
mctx.moveTo(padX, fy);
mctx.lineTo(cssW - padX, fy);
mctx.stroke();
mctx.setLineDash([]);
for (let i = match.racers.length - 1; i >= 0; i--) {
const r = match.racers[i];
const rx = mapX(r.x);
const ry = mapY(r.y);
if (r.isHuman) {
const pulse = 5.5 + Math.sin(performance.now() * 0.008) * 1.4;
mctx.beginPath();
mctx.arc(rx, ry, pulse, 0, Math.PI * 2);
mctx.fillStyle = 'rgba(200, 240, 36, 0.28)';
mctx.fill();
}
mctx.beginPath();
mctx.arc(rx, ry, r.isHuman ? 4.2 : 3.1, 0, Math.PI * 2);
mctx.fillStyle = r.color;
mctx.fill();
mctx.lineWidth = r.isHuman ? 1.5 : 1;
mctx.strokeStyle = r.freezeTimer > 0 ? '#7DD3FC' : '#FFFFFF';
mctx.stroke();
}
if (minimapPct && match.racers[0]) {
minimapPct.textContent = `${Math.round((match.racers[0].progress || 0) * 100)}%`;
}
}
function showScreen(nextScreen) {
screen = nextScreen;
lobbyOverlay.classList.toggle('hidden', nextScreen !== 'lobby');
routeMapOverlay.classList.toggle('hidden', nextScreen !== 'routemap');
pauseOverlay.classList.toggle('hidden', nextScreen !== 'paused');
podiumOverlay.classList.toggle('hidden', nextScreen !== 'podium');
if (gameMenuWrap) gameMenuWrap.classList.toggle('hidden', nextScreen !== 'playing');
if (minimapWrap) minimapWrap.classList.toggle('hidden', nextScreen !== 'playing');
setGameMenuOpen(false);
if (nextScreen !== 'podium') {
stopPodiumConfetti();
}
hudTop.classList.add('hidden');
hudBottom.classList.add('hidden');
if (nextScreen === 'playing' && match) {
sound.startAmbient(match.level.theme);
} else {
sound.stopAmbient();
}
}
function createPreviewMatch() {
const level = generateLevel({
seed: currentNode.routeSeed,
tierIndex: currentNode.localTierIndex !== undefined ? currentNode.localTierIndex : currentNode.tierIndex,
chapterNumber: currentChapter,
mirrorMap: Boolean(currentNode.mirrorMap),
difficulty,
theme: currentNode.theme,
modifier: currentNode.modifier,
});
match = createMatchState(level, {
seed: currentNode.routeSeed + 11,
difficulty,
cpuProfiles,
botSpeedMultiplier: customBotSpeed,
playerColorId: stats.playerColorId,
compoundId: stats.compoundId,
upgrades: getUpgradesState(),
});
renderer.resetEffects();
}
function startMatchForNode(node, opts) {
blurActiveElement();
sound.unlock();
isDailyRunActive = Boolean(opts && opts.isDaily);
currentNode = node;
toastDismissedWinner = false;
raceToast.classList.add('hidden');
const nemesisId = getNemesisBotId();
const level = generateLevel({
seed: node.routeSeed,
tierIndex: node.localTierIndex !== undefined ? node.localTierIndex : node.tierIndex,
chapterNumber: node.chapterNumber || currentChapter,
mirrorMap: Boolean(node.mirrorMap),
difficulty: isDailyRunActive ? 'pro' : difficulty,
theme: node.theme,
modifier: node.modifier,
});
const activeSpinPerk = isDailyRunActive ? null : pendingSpinPerk;
if (!isDailyRunActive && pendingSpinPerk) {
pendingSpinPerk = null;
syncSpinButton();
}
const cupBotMult = cupState.active ? [1.0, 1.08, 1.14][cupState.round] || 1.0 : 1.0;
match = createMatchState(level, {
seed: isDailyRunActive ? node.routeSeed + 17 : node.routeSeed + Math.floor(Math.random() * 500),
difficulty: isDailyRunActive ? 'pro' : difficulty,
cpuProfiles: isDailyRunActive ? assignComputerPlayers(createRng(node.routeSeed + 31)) : cpuProfiles,
botSpeedMultiplier: isDailyRunActive ? null : customBotSpeed,
playerColorId: stats.playerColorId,
compoundId: stats.compoundId,
upgrades: getUpgradesState(),
nemesisId,
spinPerk: activeSpinPerk,
cupBotMult,
isDuel: isDuelActive,
});
match.serviceCountdown = 1.6;
if (match.racers && match.racers[0]) {
match.racers[0].trailMode = stats.trailMode || 'classic';
}
renderer.resetEffects();
sound.setLevelTheme(node.theme);
if (sound.startAmbience) sound.startAmbience(node.theme);
hudBiomeIcon.innerHTML = BIOME_SVGS[node.theme] || '';
hudTierBadge.textContent = isDailyRunActive
? `DAILY · ${node.theme.toUpperCase()}`
: cupState.active
? `CUP ${cupState.round + 1}/3 · ${node.theme.toUpperCase()}`
: `CH.${currentChapter} · T${(node.localTierIndex !== undefined ? node.localTierIndex : node.tierIndex) + 1} · ${node.theme.toUpperCase()}`;
hudChallengeBadge.textContent = node.challengeLabel;
hudChallengeBadge.className = `challenge-pill ${
(node.localTierIndex || 0) === 3 ? 'hard' : (node.localTierIndex || 0) >= 4 ? 'extreme' : ''
}`;
hudRouteName.textContent = node.title;
hudRouteTheme.textContent = node.modifierLabel;
freezePicker.classList.add('hidden');
sound.playStart();
showScreen('playing');
}
function finishMatchToPodium() {
const standings = getStandings(match);
const humanRank =
standings.findIndex(function (r) {
return r.isHuman;
}) + 1;
stats.matches += 1;
lastHumanCleared = humanRank === 1;
const humanFinisher = standings.find(function (r) { return r.isHuman; });
const runTime = humanFinisher && humanFinisher.finishTime ? humanFinisher.finishTime : match.elapsedTime;
const upgrades = getUpgradesState();
const multLv = Math.max(0, Math.min(5, Math.floor(Number(upgrades.multiplier) || 0)));
const feverBonus = humanFinisher && humanFinisher.feverMode ? 1.5 : 1.0;
const streakMult = getDailyStreakMultiplier();
const spinPtsMult = match.pointMultiplier || 1;
if (sound.stopAmbience) sound.stopAmbience();
lastNearMissCount = humanFinisher ? humanFinisher.nearMissCount || 0 : 0;
lastBarriersBroken = humanFinisher ? humanFinisher.barriersBroken || 0 : 0;
lastAirFlips = humanFinisher ? humanFinisher.airFlips || 0 : 0;
lastDuelBonus = isDuelActive && lastHumanCleared ? 300 : 0;
const extraSkillPts = humanFinisher ? humanFinisher.bonusPoints || 0 : 0;
const basePts =
(humanFinisher ? humanFinisher.scoreCollected : 0) +
(humanFinisher ? humanFinisher.scoreBuilt : 0) * 2 +
extraSkillPts +
(lastHumanCleared ? 25 : 5);
lastEarnedPoints = Math.round(basePts * (1 + multLv * 0.2) * feverBonus * streakMult * spinPtsMult);
const localTierForGift = Math.max(0, currentNode.localTierIndex !== undefined ? currentNode.localTierIndex : currentNode.tierIndex);
lastLevelGiftPoints = lastHumanCleared ? 20 + (localTierForGift + 1) * 5 : 5;
lastWagerDelta = 0;
if (!isDailyRunActive && activeWagerPct > 0) {
const currentPts = Math.max(0, Math.floor(Number(stats.points) || 0));
const stake = Math.floor(currentPts * (activeWagerPct / 100));
const wagerMult = humanRank === 1 ? 2.5 : humanRank === 2 ? 1.2 : humanRank === 3 ? 0.5 : 0;
lastWagerDelta = Math.round(stake * wagerMult) - stake;
}
lastCupBonus = 0;
let cupDone = false;
let cupWon = false;
if (cupState.active) {
const f1Pts = [10, 7, 5, 3];
standings.forEach(function (r, idx) {
cupState.scores[r.id] = (cupState.scores[r.id] || 0) + (f1Pts[idx] || 3);
});
if (humanRank === 1) cupState.wins += 1;
if (cupState.round >= 2) {
cupDone = true;
const maxBot = Math.max(cupState.scores[1], cupState.scores[2], cupState.scores[3]);
cupWon = cupState.scores[0] >= maxBot;
if (cupWon) {
lastCupBonus = cupState.wins === 3 ? 400 : 250;
}
}
}
stats.points = Math.max(
0,
Math.floor(Number(stats.points) || 0) + lastEarnedPoints + lastLevelGiftPoints + lastWagerDelta + lastCupBonus + lastDuelBonus
);
stats.lifetimePoints = Math.max(
0,
Math.floor(Number(stats.lifetimePoints) || 0) + lastEarnedPoints + lastLevelGiftPoints + Math.max(0, lastWagerDelta) + lastCupBonus + lastDuelBonus
);
stats.totalBarriers = (Number(stats.totalBarriers) || 0) + lastBarriersBroken;
stats.totalNearMiss = (Number(stats.totalNearMiss) || 0) + lastNearMissCount;
stats.totalComboMax = (Number(stats.totalComboMax) || 0) + (humanFinisher ? humanFinisher.comboMaxCount || 0 : 0);
if (cupState.active && cupDone && cupWon) {
stats.cupWins = (Number(stats.cupWins) || 0) + 1;
}
if (humanFinisher && humanFinisher.bountyClaimed) {
stats.bountiesClaimed = (Number(stats.bountiesClaimed) || 0) + 1;
}
progressDailyQuests({
wins: lastHumanCleared ? 1 : 0,
balls: humanFinisher ? humanFinisher.scoreCollected : 0,
barriers: lastBarriersBroken,
nearmiss: lastNearMissCount,
skills: humanFinisher ? humanFinisher.skillBallsCollected || 0 : 0,
});
checkAndRenderTrophies();
renderRankTitle();
syncTrailUI();
renderDailyQuests();
spinUsedThisCycle = false;
syncSpinButton();
syncWagerUI();
if (isDailyRunActive && lastHumanCleared) {
const todayKey = getTodayKey();
if (!stats.dailyBest || stats.dailyBest.date !== todayKey || runTime < stats.dailyBest.time) {
stats.dailyBest = { date: todayKey, time: runTime };
}
}
if (!stats.nemesisLosses) stats.nemesisLosses = {};
if (standings[0] && !standings[0].isHuman) {
const winId = standings[0].id;
stats.nemesisLosses[winId] = Number(stats.nemesisLosses[winId] || 0) + 1;
}
if (lastHumanCleared) {
stats.wins += 1;
if (!isDailyRunActive) completedNodeIds.add(currentNode.id);
vibrate([40, 30, 60]);
} else {
vibrate(35);
}
const localTierIdx = Math.max(0, currentNode.localTierIndex !== undefined ? currentNode.localTierIndex : currentNode.tierIndex);
const tierProg = getTierProgress(routeMap, localTierIdx, completedNodeIds);
const waveCleared = isWaveCleared(routeMap, completedNodeIds);
const nextPlayable = getNextPlayableNode(routeMap, completedNodeIds);
const nextChInfo = getChapterInfo(currentChapter + 1, routeMapSeed);
let promotedThisMatch = false;
if (lastHumanCleared && waveCleared) {
if (currentChapter >= maxUnlockedChapter) {
maxUnlockedChapter = currentChapter + 1;
promotedThisMatch = true;
}
sound.playChapterPromotion();
if (sound.playCrowdCheer) sound.playCrowdCheer();
} else {
sound.playVictory(lastHumanCleared);
if (lastHumanCleared && sound.playCrowdCheer) sound.playCrowdCheer();
}
saveStats();
syncDailyRunButton();
if (nextPlayable) {
selectedStartTier = Math.max(0, nextPlayable.localTierIndex || 0);
}
const rankWord = ['1st', '2nd', '3rd', '4th'][humanRank - 1] || `${humanRank}th`;
if (lastHumanCleared) {
podiumBadge.textContent = waveCleared
? `PROMOTED TO CHAPTER ${currentChapter + 1}!`
: tierProg.isCleared
? 'TIER CLEARED'
: 'STAGE CLEARED';
podiumTitle.textContent = waveCleared
? `Promoted to Chapter ${currentChapter + 1}: ${nextChInfo.name}!`
: tierProg.isCleared
? `Tier ${localTierIdx + 1} Cleared! Tier ${localTierIdx + 2} Unlocked`
: `1st Place! Stage Cleared (${tierProg.cleared}/${tierProg.total})`;
podiumSub.textContent = waveCleared
? promotedThisMatch
? `You cleared all 5 tiers in Chapter ${currentChapter}! Next: ${nextChInfo.tagline}`
: `Chapter ${currentChapter} complete · Ready for ${nextChInfo.name}`
: tierProg.isCleared
? `${currentNode.title} (${currentNode.themeLabel}) · All ${tierProg.total}/${tierProg.total} stages cleared`
: `${currentNode.title} · Clear ${tierProg.total - tierProg.cleared} more stage(s) in Tier ${localTierIdx + 1} to unlock Tier ${localTierIdx + 2}`;
} else {
podiumBadge.textContent = 'STAGE NOT CLEARED';
podiumTitle.textContent = `${rankWord} Place — Place 1st to Clear`;
podiumSub.textContent = `Ch.${currentChapter} Tier ${localTierIdx + 1} Progress: ${tierProg.cleared}/${tierProg.total} cleared · Win 1st to clear this stage`;
}
const humanRacer = standings.find(function (r) {
return r.isHuman;
});
const carriedCount = humanRacer ? humanRacer.carriedBalls.length : 0;
if (podiumSummary) {
const wagerPill =
lastWagerDelta !== 0
? `<span class="podium-stat-pill">Wager: <strong>${lastWagerDelta > 0 ? '+' : ''}${lastWagerDelta} pts</strong></span>`
: '';
const cupPill = cupState.active
? `<span class="podium-stat-pill"><strong>Cup (${cupState.round + 1}/3): ${cupState.scores[0]} pts${lastCupBonus ? ` · +${lastCupBonus} Trophy!` : ''}</strong></span>`
: '';
const bonusTags =
lastNearMissCount > 0 || lastBarriersBroken > 0
? `<span class="podium-stat-pill">Close Pass: <strong>${lastNearMissCount}</strong> · Smashed: <strong>${lastBarriersBroken}</strong></span>`
: '';
const highlights = [];
if (humanRacer && humanRacer.bountyClaimed) highlights.push('Bounty Claimed');
if (lastBarriersBroken >= 1) highlights.push('Barrier Smasher');
if (lastNearMissCount >= 2) highlights.push('Close-Pass Artist');
if (humanRacer && humanRacer.comboMaxCount >= 1) highlights.push('Combo Master');
if (lastHumanCleared && humanRacer && humanRacer.feverMode) highlights.push('Fever Finisher');
const highlightHtml = highlights
.map((h) => `<span class="highlight-badge">★ ${h}</span>`)
.join('');
const grade =
humanRank === 1 && (lastBarriersBroken + lastNearMissCount + lastAirFlips >= 2 || (humanRacer && humanRacer.scoreCollected >= 18))
? 'S'
: humanRank === 1
? 'A'
: humanRank === 2
? 'B'
: 'C';
const duelPill = lastDuelBonus > 0
? `<span class="podium-stat-pill"><strong>⚔️ Boss Duel: +${lastDuelBonus} pts</strong></span>`
: '';
const airPill = lastAirFlips > 0
? `<span class="podium-stat-pill">Air Flips: <strong>${lastAirFlips}</strong></span>`
: '';
podiumSummary.innerHTML = `
<span class="grade-stamp">GRADE ${grade}</span>
<span class="podium-stat-pill">Finish: <strong>${rankWord}</strong></span>
<span class="podium-stat-pill">Carried Balls: <strong>${carriedCount}</strong></span>
<span class="podium-stat-pill">Collected: <strong>${humanRacer ? humanRacer.scoreCollected : 0}</strong></span>
<span class="podium-stat-pill">Earned: <strong>+${lastEarnedPoints} pts</strong></span>
<span class="podium-stat-pill"><strong>🎁 Level Gift: +${lastLevelGiftPoints} pts</strong></span>
${duelPill}
${airPill}
${wagerPill}
${cupPill}
${bonusTags}
${highlightHtml}
`;
}
const rankLabels = ['1st', '2nd', '3rd', '4th'];
podiumBody.innerHTML = '';
standings.forEach(function (racer, idx) {
const tr = document.createElement('tr');
if (racer.isHuman) tr.className = 'is-you';
const rankLabel = rankLabels[idx] || `${idx + 1}th`;
const label = racer.isHuman ? 'YOU' : `${racer.slotLabel} · ${racer.name}`;
const timeText = racer.finished
? formatTime(racer.finishTime)
: `${Math.round(racer.progress * 100)}%`;
tr.innerHTML = `
<td><span class="rank-pill rank-${idx + 1}">${rankLabel}</span></td>
<td>
<span class="swatch-dot" style="display:inline-block;margin-right:6px;background:${racer.color}"></span>
${label}
</td>
<td>${timeText}</td>
<td>${racer.carriedBalls.length}</td>
<td>${racer.scoreCollected}</td>
<td>${racer.scoreBuilt}</td>
`;
podiumBody.appendChild(tr);
});
const btnNextRoute = document.getElementById('btnNextRoute');
if (cupState.active && !cupDone) {
btnNextRoute.textContent = `Cup Race ${cupState.round + 2}/3 →`;
} else if (cupState.active && cupDone) {
btnNextRoute.textContent = cupWon ? '🏆 Cup Won! Play Another Cup' : 'Retry Grand Prix Cup';
} else if (!lastHumanCleared) {
btnNextRoute.textContent = 'Retry Stage to Clear';
} else if (nextPlayable) {
const nextProg = getTierProgress(
routeMap,
nextPlayable.localTierIndex || 0,
completedNodeIds
);
btnNextRoute.textContent = `Play Ch.${currentChapter} Tier ${(nextPlayable.localTierIndex || 0) + 1} (${nextProg.cleared + 1}/${nextProg.total})`;
} else {
btnNextRoute.textContent = `Enter Chapter ${currentChapter + 1}: ${nextChInfo.name}`;
}
freezePicker.classList.add('hidden');
raceToast.classList.add('hidden');
showScreen('podium');
if (ads) ads.maybeShowInterstitial('post_match', { isActiveGameplay: false });
startPodiumConfetti(lastHumanCleared);
}
function updateHud() {
if (!match) return;
const human = match.racers[0];
if (human.pendingFreezeCharges > 0) {
freezePicker.classList.remove('hidden');
freezePickerLabel.textContent =
human.pendingFreezeCharges > 1
? `FREEZE 5s (${human.pendingFreezeCharges}x) — Pick Bot:`
: 'FREEZE 5s — Pick Bot:';
for (let b = 0; b < 3; b++) {
const bot = match.racers[b + 1];
const btn = freezeBtns[b];
if (!bot || !btn) continue;
btn.disabled = bot.finished;
btn.innerHTML = `<kbd>${b + 1}</kbd><span class="swatch-dot" style="background:${bot.color}"></span><span>${bot.shortTag} · ${bot.name}${bot.finished ? ' (FIN)' : ''}</span>`;
}
} else {
freezePicker.classList.add('hidden');
}
if (hudTop.classList.contains('hidden')) return;
hudTimer.textContent = formatTime(match.elapsedTime);
hudCarried.textContent = String(human.carriedBalls.length);
if (human.dashCooldown <= 0) {
hudDashState.textContent = 'READY';
hudDashState.style.color = '#C8F024';
hudDashFill.style.width = '100%';
} else {
const pct = Math.max(0, Math.min(100, ((2.0 - human.dashCooldown) / 2.0) * 100));
hudDashState.textContent = `${human.dashCooldown.toFixed(1)}s`;
hudDashState.style.color = '#94A3B8';
hudDashFill.style.width = `${pct}%`;
}
if (human.magnetTimer > 0) {
hudMagnetCard.classList.remove('hidden');
hudMagnetTimer.textContent = `${human.magnetTimer.toFixed(1)}s`;
hudMagnetFill.style.width = `${Math.min(100, (human.magnetTimer / 5.0) * 100)}%`;
} else {
hudMagnetCard.classList.add('hidden');
}
hudSkillCountdown.textContent = `${Math.max(1, Math.ceil(match.skillSpawnTimer))}s`;
match.racers.forEach(function (racer) {
const dot = document.getElementById(`progDot${racer.id}`);
if (dot) {
dot.style.left = `${Math.round(racer.progress * 100)}%`;
dot.style.background = racer.color;
}
});
const standings = getStandings(match);
hudStandings.innerHTML = '';
standings.forEach(function (racer, idx) {
const li = document.createElement('li');
li.className = `standings-item${racer.isHuman ? ' is-you' : ''}`;
const display = racer.isHuman ? 'YOU' : `${racer.shortTag} · ${racer.name}`;
const right = racer.finished
? 'FIN'
: racer.freezeTimer > 0
? `ICE ${racer.freezeTimer.toFixed(0)}s`
: `${Math.round(racer.progress * 100)}%`;
li.innerHTML = `
<span class="standings-left">
<span>${idx + 1}.</span>
<span class="swatch-dot" style="background:${racer.color}"></span>
<span>${display}</span>
</span>
<span>${right}</span>
`;
hudStandings.appendChild(li);
});
}
function triggerFreezeBot(targetId) {
if (!match || screen !== 'playing') return;
if (applyFreezeTarget(match, 0, targetId)) {
sound.playFreezeHit();
updateHud();
}
}
function handleMatchEventsAudio() {
const activeTheme = match && match.level ? match.level.theme : 'forest';
for (let i = 0; i < match.events.length; i++) {
const ev = match.events[i];
if (ev.type === 'pickup' && ev.racerId === 0) {
if (ev.combo >= 2 && sound.playComboNote) {
sound.playComboNote(ev.combo);
} else {
sound.playPickup(ev.isGold, activeTheme);
}
vibrate(12);
} else if (ev.type === 'comboMax' && ev.racerId === 0) {
if (sound.playCrowdCheer) sound.playCrowdCheer();
showJumbotron('ON FIRE! COMBO ×8!');
vibrate([25, 15, 35]);
} else if (ev.type === 'barrierBreak' && ev.racerId === 0) {
if (sound.playBarrierBreak) sound.playBarrierBreak();
vibrate(32);
} else if (ev.type === 'nearMiss' && ev.racerId === 0) {
if (sound.playNearMiss) sound.playNearMiss();
vibrate(14);
} else if ((ev.type === 'hazardEnter' || ev.type === 'hazardHit') && ev.racerId === 0) {
if (sound.playHazard) sound.playHazard(ev.hazard);
if (ev.type === 'hazardHit') vibrate(30);
} else if (ev.type === 'shieldOn' && ev.racerId === 0) {
if (sound.playMagnet) sound.playMagnet();
vibrate(18);
} else if (ev.type === 'shieldPop') {
if (sound.playShieldPop) sound.playShieldPop();
vibrate(22);
} else if (ev.type === 'empBlast') {
if (sound.playEmp) sound.playEmp();
vibrate(45);
} else if (ev.type === 'slowTime' && ev.racerId === 0) {
if (sound.playSlowTime) sound.playSlowTime();
vibrate(28);
} else if (ev.type === 'bountyClaimed' && ev.racerId === 0) {
if (sound.playUnlockFanfare) sound.playUnlockFanfare();
showJumbotron('BOUNTY CLAIMED! +50');
vibrate([30, 15, 30]);
} else if (ev.type === 'ballShower') {
if (sound.playBallShower) sound.playBallShower();
showJumbotron('SUDDEN BALL SHOWER!');
} else if (ev.type === 'airFlip' && ev.racerId === 0) {
if (sound.playJumpLaunch) sound.playJumpLaunch();
vibrate(24);
} else if (ev.type === 'overtake' && ev.racerId === 0) {
if (sound.playOvertake) sound.playOvertake();
} else if (ev.type === 'swapPosition' && ev.racerId === 0) {
if (sound.playSwap) sound.playSwap();
showJumbotron('POSITION SWAPPED!');
vibrate([20, 15, 30]);
} else if (ev.type === 'bridgeComplete' && ev.racerId === 0) {
if (sound.playBridgeComplete) sound.playBridgeComplete();
showJumbotron('BRIDGE COMPLETE! +10');
vibrate(24);
} else if (ev.type === 'bridgeSlot' && ev.racerId === 0) {
sound.playBridgeTile(ev.bridgeStyle, activeTheme);
} else if (ev.type === 'dash' && ev.racerId === 0) {
sound.playDash();
vibrate(18);
} else if (ev.type === 'driftStart' && ev.racerId === 0) {
if (sound.playSqueak) sound.playSqueak();
} else if ((ev.type === 'snapBoost' || ev.type === 'serviceAce') && ev.racerId === 0) {
sound.playBoost();
vibrate(25);
} else if (ev.type === 'boost' && ev.racerId === 0) {
sound.playBoost();
vibrate(22);
} else if (ev.type === 'magnet' && ev.racerId === 0) {
sound.playMagnet();
vibrate(20);
} else if (ev.type === 'freezeReady' && ev.racerId === 0) {
sound.playFreezeReady();
vibrate([25, 20, 25]);
} else if (ev.type === 'freezeApplied') {
sound.playFreezeHit();
vibrate(30);
} else if (ev.type === 'bump') {
sound.playBump();
if (ev.racerId === 0 || ev.byId === 0) vibrate(42);
if (ev.stolen && ev.byId === 0 && sound.playCrowdCheer) sound.playCrowdCheer();
} else if (ev.type === 'zoneEnter' && ev.racerId === 0) {
sound.playZoneClear();
vibrate(28);
}
}
}
function readHumanInput() {
let moveX = 0;
let moveY = 0;
const sens = typeof stats.sensitivity === 'number' && Number.isFinite(stats.sensitivity) ? stats.sensitivity : 1.0;
if (keys['KeyW'] || keys['ArrowUp']) moveY -= 1;
if (keys['KeyS'] || keys['ArrowDown']) moveY += 1;
if (keys['KeyA'] || keys['ArrowLeft']) moveX -= 1;
if (keys['KeyD'] || keys['ArrowRight']) moveX += 1;
if (moveX === 0 && moveY === 0 && pointerDrag.active) {
const dx = pointerDrag.currX - pointerDrag.startX;
const dy = pointerDrag.currY - pointerDrag.startY;
const dist = Math.hypot(dx, dy);
if (dist > 8) {
const pull = Math.min(1, (dist / 42) * sens);
moveX = (dx / dist) * pull;
moveY = (dy / dist) * pull;
}
} else if (moveX !== 0 || moveY !== 0) {
const mag = Math.hypot(moveX, moveY) || 1;
const scaled = Math.min(1, sens);
moveX = (moveX / mag) * scaled;
moveY = (moveY / mag) * scaled;
}
const dash = dashQueued;
dashQueued = false;
return { moveX, moveY, dash };
}
window.addEventListener('keydown', function (e) {
sound.unlock();
keys[e.code] = true;
if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
if (screen === 'playing') {
e.preventDefault();
if (match && match.serviceCountdown > 0 && triggerServiceAce) {
const osc = 0.5 + 0.5 * Math.sin(match.elapsedTime * 7.5);
triggerServiceAce(match, osc);
return;
}
dashQueued = true;
}
}
if (e.code === 'KeyP' || e.code === 'Escape') {
if (e.code === 'Escape' && gameMenuPopover && !gameMenuPopover.classList.contains('hidden')) {
setGameMenuOpen(false);
return;
}
if (screen === 'playing') {
showScreen('paused');
} else if (screen === 'paused') {
showScreen('playing');
}
}
if (e.code === 'KeyR' && (screen === 'playing' || screen === 'paused')) {
startMatchForNode(currentNode);
}
if (screen === 'playing' && match && match.racers[0].pendingFreezeCharges > 0) {
if (e.code === 'Digit1' || e.code === 'Numpad1') triggerFreezeBot(1);
if (e.code === 'Digit2' || e.code === 'Numpad2') triggerFreezeBot(2);
if (e.code === 'Digit3' || e.code === 'Numpad3') triggerFreezeBot(3);
}
});
window.addEventListener('keyup', function (e) {
keys[e.code] = false;
});
window.addEventListener('pointerdown', function () {
sound.unlock();
}, { passive: true });
canvas.addEventListener('pointerdown', function (e) {
if (screen !== 'playing') return;
sound.unlock();
if (match && match.serviceCountdown > 0 && triggerServiceAce) {
const osc = 0.5 + 0.5 * Math.sin(match.elapsedTime * 7.5);
triggerServiceAce(match, osc);
return;
}
if (e.button === 2) {
dashQueued = true;
return;
}
pointerDrag.active = true;
pointerDrag.startX = e.clientX;
pointerDrag.startY = e.clientY;
pointerDrag.currX = e.clientX;
pointerDrag.currY = e.clientY;
});
window.addEventListener('pointermove', function (e) {
if (!pointerDrag.active) return;
pointerDrag.currX = e.clientX;
pointerDrag.currY = e.clientY;
});
window.addEventListener('pointerup', function () {
pointerDrag.active = false;
});
canvas.addEventListener('contextmenu', function (e) {
e.preventDefault();
});
freezeBtns.forEach(function (btn, idx) {
if (!btn) return;
btn.addEventListener('click', function () {
blurActiveElement();
triggerFreezeBot(idx + 1);
});
});
document.getElementById('btnShuffleNames').addEventListener('click', function () {
nameSeed = Math.floor(Math.random() * 1000000) + 1;
cpuProfiles = assignComputerPlayers(createRng(nameSeed));
renderLobbyRoster();
createPreviewMatch();
});
document.getElementById('difficultyGroup').addEventListener('click', function (e) {
const btn = e.target.closest('.seg-btn');
if (!btn) return;
difficulty = btn.dataset.diff;
document.querySelectorAll('#difficultyGroup .seg-btn').forEach(function (el) {
el.classList.toggle('active', el === btn);
});
if (screen === 'lobby') createPreviewMatch();
});
if (botSpeedSlider) {
botSpeedSlider.addEventListener('input', function () {
const pct = Number(this.value);
customBotSpeed = Math.max(0.3, Math.min(1.25, pct / 100));
syncBotSpeedUI();
saveStats();
if (screen === 'lobby') createPreviewMatch();
});
}
if (btnBotSpeedAuto) {
btnBotSpeedAuto.addEventListener('click', function () {
customBotSpeed = null;
syncBotSpeedUI();
saveStats();
if (screen === 'lobby') createPreviewMatch();
});
}
if (sensitivitySlider) {
sensitivitySlider.addEventListener('input', function () {
stats.sensitivity = Math.max(0.5, Math.min(2.0, Number(this.value) / 100));
syncSensitivityUI();
saveStats();
});
}
if (btnSensitivityDefault) {
btnSensitivityDefault.addEventListener('click', function () {
stats.sensitivity = 1.0;
syncSensitivityUI();
saveStats();
});
}
if (volumeSlider) {
volumeSlider.addEventListener('input', function () {
const vol = Math.max(0, Math.min(1, Number(this.value) / 100));
stats.volume = vol;
if (sound.setVolume) sound.setVolume(vol);
syncVolumeUI();
syncMuteUI();
saveStats();
});
}
if (compoundGroup) {
compoundGroup.addEventListener('click', function (e) {
const btn = e.target.closest('.seg-btn');
if (!btn) return;
stats.compoundId = btn.dataset.comp || 'hard';
syncCompoundUI();
saveStats();
if (screen === 'lobby') createPreviewMatch();
});
}
function toggleNightMode() {
stats.nightMode = !stats.nightMode;
syncNightUI();
saveStats();
}
if (btnNightMode) {
btnNightMode.addEventListener('click', toggleNightMode);
}
if (menuNight) {
menuNight.addEventListener('click', function () {
blurActiveElement();
toggleNightMode();
});
}
if (btnDailyGift) {
btnDailyGift.addEventListener('click', function () {
const today = getTodayKey();
if (stats.dailyGiftDate === today) return;
const reward = getNextDailyGiftReward();
stats.dailyGiftDate = today;
stats.dailyGiftStreak = Math.max(1, (Number(stats.dailyGiftStreak) || 0) + 1);
stats.points = Math.max(0, Math.floor(Number(stats.points) || 0)) + reward;
saveStats();
sound.unlock();
sound.playVictory(true);
syncDailyGiftUI();
renderUpgradesShop();
});
}
if (btnCloseSheet) {
btnCloseSheet.addEventListener('click', function () {
closeLobbySheet();
});
}
if (lobbyTabs && lobbyTabs.querySelectorAll) {
lobbyTabs.querySelectorAll('.lobby-tab-btn').forEach(function (btn) {
btn.addEventListener('click', function () {
setLobbyTab(btn.dataset.tab || 'race');
});
});
}
if (trailGroup && trailGroup.querySelectorAll) {
trailGroup.querySelectorAll('.seg-btn').forEach(function (btn) {
btn.addEventListener('click', function () {
const id = btn.dataset.trail;
const def = TRAIL_DEFS.find((t) => t.id === id);
if (!def || !isTrailUnlocked(def)) return;
stats.trailMode = id;
saveStats();
syncTrailUI();
});
});
}
if (btnOpenTrophies) {
btnOpenTrophies.addEventListener('click', function () {
checkAndRenderTrophies();
if (trophiesOverlay) trophiesOverlay.classList.remove('hidden');
});
}
if (btnCloseTrophies) {
btnCloseTrophies.addEventListener('click', function () {
if (trophiesOverlay) trophiesOverlay.classList.add('hidden');
});
}
if (btnOpenSpin) {
btnOpenSpin.addEventListener('click', function () {
if (spinUsedThisCycle || pendingSpinPerk) return;
sound.unlock();
drawSpinWheel();
if (spinResultText) spinResultText.textContent = 'Ready to spin!';
if (btnSpinNow) btnSpinNow.disabled = false;
if (spinOverlay) spinOverlay.classList.remove('hidden');
});
}
if (btnSpinNow) {
btnSpinNow.addEventListener('click', function () {
if (spinRunning || spinUsedThisCycle || pendingSpinPerk) return;
sound.unlock();
btnSpinNow.disabled = true;
spinAnimSpeed = 0.42 + Math.random() * 0.24;
spinLastSlice = -1;
spinRunning = true;
stepSpinAnimation();
});
}
if (btnCloseSpin) {
btnCloseSpin.addEventListener('click', function () {
if (spinRunning) return;
if (spinOverlay) spinOverlay.classList.add('hidden');
});
}
if (wagerGroup && wagerGroup.querySelectorAll) {
wagerGroup.querySelectorAll('.seg-btn').forEach(function (btn) {
btn.addEventListener('click', function () {
activeWagerPct = Number(btn.dataset.wager) || 0;
syncWagerUI();
});
});
}
if (btnStartDuel) {
btnStartDuel.addEventListener('click', function () {
cupState.active = false;
isDuelActive = true;
const duelNode = {
id: 'boss-duel',
routeSeed: routeMapSeed + 777,
localTierIndex: 4,
tierIndex: 4,
chapterNumber: currentChapter,
theme: 'fire',
themeLabel: 'Fire Arena',
title: '1v1 Nemesis Boss Duel',
modifier: 'balanced',
modifierLabel: '1v1 Showdown · +300 pts',
challengeLabel: 'BOSS DUEL',
mirrorMap: false,
};
startMatchForNode(duelNode);
showJumbotron('1v1 BOSS DUEL!');
});
}
if (btnStartCup) {
btnStartCup.addEventListener('click', function () {
isDuelActive = false;
cupState.active = true;
cupState.round = 0;
cupState.scores = [0, 0, 0, 0];
cupState.wins = 0;
startMatchForNode(makeCupNode(0));
});
}
document.getElementById('btnPlayQuick').addEventListener('click', function () {
isDuelActive = false;
cupState.active = false;
const tierIdx = isTierUnlocked(routeMap, selectedStartTier, completedNodeIds)
? selectedStartTier
: 0;
const tierNodes = routeMap.tiers[tierIdx];
const targetNode =
tierNodes.find((n) => !completedNodeIds.has(n.id)) || tierNodes[0];
startMatchForNode(targetNode);
});
if (btnDailyRun) {
btnDailyRun.addEventListener('click', function () {
isDuelActive = false;
cupState.active = false;
const todayKey = getTodayKey();
const seed = Number(todayKey) * 13 + 7;
const themes = ['forest', 'beach', 'desert', 'ice', 'fire'];
const theme = themes[seed % themes.length];
const dailyNode = {
id: `daily-${todayKey}`,
routeSeed: seed,
localTierIndex: 3,
tierIndex: 3,
chapterNumber: 1,
theme,
title: `Daily Grand Slam (${todayKey})`,
modifier: 'balanced',
modifierLabel: 'Seeded Daily Run',
challengeLabel: 'Daily',
mirrorMap: seed % 2 === 1,
};
startMatchForNode(dailyNode, { isDaily: true });
});
}
document.getElementById('btnOpenRouteMap').addEventListener('click', function () {
routeMapReturnScreen = 'lobby';
renderRouteMap();
showScreen('routemap');
});
devGithubLink.addEventListener('click', function (e) {
const existing = (DEVELOPER_GITHUB_URL || stats.githubUrl || '').trim();
if (existing) {
return;
}
e.preventDefault();
const entered = window.prompt(
'Enter your GitHub profile URL or username (e.g. https://github.com/yourname):',
''
);
if (!entered || !entered.trim()) return;
let url = entered.trim();
if (!/^https?:\/\//i.test(url)) {
url = `https://github.com/${url.replace(/^@/, '').replace(/^github\.com\//i, '')}`;
}
stats.githubUrl = url;
saveStats();
renderGithubLink();
});
function switchToChapter(targetChapter) {
currentChapter = Math.max(1, targetChapter);
if (currentChapter > maxUnlockedChapter) maxUnlockedChapter = currentChapter;
routeMap = generateRouteMap(routeMapSeed, 0, currentChapter);
currentNode = getNextPlayableNode(routeMap, completedNodeIds) || routeMap.tiers[0][0];
selectedStartTier = Math.max(0, currentNode.localTierIndex || 0);
saveStats();
renderLobbyBiomes();
createPreviewMatch();
}
btnWavePrev.addEventListener('click', function () {
if (currentChapter <= 1) return;
switchToChapter(currentChapter - 1);
renderRouteMap();
});
btnWaveNext.addEventListener('click', function () {
const canAdvance =
isWaveCleared(routeMap, completedNodeIds) || currentChapter < maxUnlockedChapter;
if (!canAdvance) return;
switchToChapter(currentChapter + 1);
renderRouteMap();
});
document.getElementById('btnNewRoutes').addEventListener('click', function () {
routeMapSeed = Math.floor(Math.random() * 1000000) + 1;
routeMap = generateRouteMap(routeMapSeed, 0, currentChapter);
currentNode = getNextPlayableNode(routeMap, completedNodeIds) || routeMap.tiers[0][0];
saveStats();
renderRouteMap();
});
document.getElementById('btnResetProgress').addEventListener('click', function () {
completedNodeIds = new Set();
currentChapter = 1;
maxUnlockedChapter = 1;
selectedStartTier = 0;
routeMapSeed = Math.floor(Math.random() * 1000000) + 1;
routeMap = generateRouteMap(routeMapSeed, 0, currentChapter);
currentNode = routeMap.tiers[0][0];
saveStats();
renderLobbyBiomes();
createPreviewMatch();
renderRouteMap();
});
document.getElementById('btnCloseRouteMap').addEventListener('click', function () {
if (routeMapReturnScreen === 'lobby') {
renderLobbyBiomes();
}
showScreen(routeMapReturnScreen);
});
document.getElementById('btnMute').addEventListener('click', function () {
blurActiveElement();
sound.setMuted(!sound.isMuted());
syncMuteUI();
if (!sound.isMuted() && screen === 'playing' && match) {
sound.startAmbient(match.level.theme);
}
});
if (btnGameMenu) {
btnGameMenu.addEventListener('click', function (e) {
e.stopPropagation();
blurActiveElement();
const willOpen = gameMenuPopover.classList.contains('hidden');
syncMuteUI();
setGameMenuOpen(willOpen);
});
}
if (gameMenuPopover) {
gameMenuPopover.addEventListener('click', function (e) {
e.stopPropagation();
});
}
window.addEventListener('click', function () {
if (gameMenuPopover && !gameMenuPopover.classList.contains('hidden')) {
setGameMenuOpen(false);
}
});
document.getElementById('menuPause').addEventListener('click', function () {
blurActiveElement();
showScreen('paused');
});
document.getElementById('menuRestart').addEventListener('click', function () {
startMatchForNode(currentNode);
});
document.getElementById('menuRoutes').addEventListener('click', function () {
routeMapReturnScreen = 'playing';
renderRouteMap();
showScreen('routemap');
});
document.getElementById('menuMute').addEventListener('click', function () {
blurActiveElement();
sound.setMuted(!sound.isMuted());
syncMuteUI();
if (!sound.isMuted() && screen === 'playing' && match) {
sound.startAmbient(match.level.theme);
}
});
document.getElementById('menuLobby').addEventListener('click', function () {
renderLobbyBiomes();
renderLobbyRoster();
showScreen('lobby');
});
document.getElementById('btnOpenRoutesHud').addEventListener('click', function () {
routeMapReturnScreen = 'playing';
renderRouteMap();
showScreen('routemap');
});
document.getElementById('btnPause').addEventListener('click', function () {
blurActiveElement();
showScreen('paused');
});
document.getElementById('btnRestartHud').addEventListener('click', function () {
startMatchForNode(currentNode);
});
document.getElementById('btnResume').addEventListener('click', function () {
blurActiveElement();
showScreen('playing');
});
document.getElementById('btnPauseRestart').addEventListener('click', function () {
startMatchForNode(currentNode);
});
document.getElementById('btnPauseRoutes').addEventListener('click', function () {
routeMapReturnScreen = 'paused';
renderRouteMap();
showScreen('routemap');
});
document.getElementById('btnPauseLobby').addEventListener('click', function () {
renderLobbyBiomes();
renderLobbyRoster();
showScreen('lobby');
});
document.getElementById('btnEndEarly').addEventListener('click', function () {
finishMatchToPodium();
});
document.getElementById('btnNextRoute').addEventListener('click', function () {
if (cupState.active) {
if (cupState.round < 2) {
cupState.round += 1;
startMatchForNode(makeCupNode(cupState.round));
} else {
cupState.round = 0;
cupState.scores = [0, 0, 0, 0];
cupState.wins = 0;
startMatchForNode(makeCupNode(0));
}
return;
}
if (!lastHumanCleared) {
startMatchForNode(currentNode);
return;
}
const nextPlayable = getNextPlayableNode(routeMap, completedNodeIds);
if (nextPlayable) {
startMatchForNode(nextPlayable);
} else if (isWaveCleared(routeMap, completedNodeIds)) {
switchToChapter(currentChapter + 1);
routeMapReturnScreen = 'lobby';
renderRouteMap();
showScreen('routemap');
} else {
routeMapReturnScreen = 'podium';
renderRouteMap();
showScreen('routemap');
}
});
document.getElementById('btnReplayRoute').addEventListener('click', function () {
startMatchForNode(currentNode);
});
document.getElementById('btnPodiumLobby').addEventListener('click', function () {
if (sound.stopAmbience) sound.stopAmbience();
isDuelActive = false;
cupState.active = false;
renderLobbyBiomes();
renderLobbyRoster();
renderUpgradesShop();
syncWagerUI();
syncSpinButton();
showScreen('lobby');
});
let lastTime = performance.now();
function frame(now) {
const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
lastTime = now;
if (match) {
if (screen === 'playing') {
const simDt = isPhotoFinishSlowMo && isPhotoFinishSlowMo(match) ? dt * 0.35 : dt;
const input = readHumanInput();
stepMatch(match, simDt, input);
handleMatchEventsAudio();
updateHud();
drawMinimap();
const human = match.racers[0];
if (human.finished) {
finishMatchToPodium();
}
} else if (screen === 'lobby') {
stepMatch(match, dt * 0.45, { moveX: 0, moveY: 0, dash: false });
if (match.elapsedTime > 28) {
createPreviewMatch();
}
}
renderer.render(match, dt, screen === 'playing' ? pointerDrag : null, Boolean(stats.nightMode));
}
if (screen === 'playing') {
updateActiveBuffBar();
} else if (screen === 'lobby') {
if (activeBuffBar) activeBuffBar.classList.add('hidden');
renderLockerPreview(now);
} else if (activeBuffBar) {
activeBuffBar.classList.add('hidden');
}
requestAnimationFrame(frame);
}
const hudDashCard = document.querySelector('.dash-card');
if (hudDashCard) {
hudDashCard.style.cursor = 'pointer';
hudDashCard.addEventListener('click', function () {
if (screen === 'playing') {
sound.unlock();
dashQueued = true;
}
});
}
if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
window.addEventListener('load', function () {
navigator.serviceWorker.register('./sw.js').catch(function () {});
});
}
window.__courtRushSound = sound;
if (sound.setVolume && typeof stats.volume === 'number') {
sound.setVolume(stats.volume);
}
renderGithubLink();
renderLobbyBiomes();
renderColorPicker();
renderUpgradesShop();
renderLobbyRoster();
syncBotSpeedUI();
syncSensitivityUI();
syncVolumeUI();
syncCompoundUI();
syncNightUI();
syncDailyGiftUI();
updateLoginStreak();
renderRankTitle();
syncTrailUI();
renderDailyQuests();
checkAndRenderTrophies();
syncWagerUI();
syncSpinButton();
syncMuteUI();
syncDailyRunButton();
createPreviewMatch();
showScreen('lobby');
requestAnimationFrame(frame);
})();
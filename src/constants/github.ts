// Isometric tile dimensions (2:1 ratio)
const TILE_HALF_WIDTH = 8;
const TILE_QUARTER_HEIGHT = 4;

// Number of non-zero contribution levels (1-10); level 0 is "no contributions"
const LEVEL_COUNT = 10;

// Cube wall heights per contribution level (0-10), same overall max height as the old 0-4 scale
const WALL_HEIGHTS = [0, 1.6, 3.2, 4.8, 6.4, 8, 9.6, 11.2, 12.8, 14.4, 16] as const;

// [top face, right wall, left wall] per level (0-10): paper to ink, warm greys between
const DARK_PALETTE: [string, string, string][] = [
	["#23221f", "#1c1b19", "#161513"],
	["#4a4842", "#3b3a35", "#2e2d29"],
	["#5d5a54", "#4a4843", "#3a3834"],
	["#6f6d67", "#595752", "#454440"],
	["#827f79", "#686661", "#514f4b"],
	["#95928b", "#77756f", "#5c5b56"],
	["#a7a49e", "#86837e", "#686662"],
	["#bab7b0", "#95928d", "#73716d"],
	["#cdc9c2", "#a4a19b", "#7f7d78"],
	["#dfdcd5", "#b2b0aa", "#8a8884"],
	["#f2eee7", "#c2beb9", "#96948f"],
];

const LIGHT_PALETTE: [string, string, string][] = [
	["#e3ddd2", "#ccc7bd", "#b6b1a8"],
	["#bdb6aa", "#aaa499", "#979288"],
	["#aca69b", "#9b958c", "#8a857c"],
	["#9b958b", "#8c867d", "#7c776f"],
	["#89857c", "#7b7870", "#6e6a63"],
	["#78746c", "#6c6861", "#605d56"],
	["#67645d", "#5d5a54", "#52504a"],
	["#56534d", "#4d4b45", "#45423e"],
	["#44433e", "#3d3c38", "#363632"],
	["#33322e", "#2e2d29", "#292825"],
	["#22221f", "#1f1f1c", "#1b1b19"],
];

const DARK_STROKE = "rgba(242,238,231,0.06)";
const LIGHT_STROKE = "rgba(34,34,31,0.07)";
const STROKE_WIDTH = "0.2";

// Grid layout
const GRID_PADDING = 20;
const GRID_ROWS = 7;

// Shared label font
const LABEL_FONT_FAMILY = "var(--font-geist-mono), monospace";

// Total count label
const TOTAL_LABEL_Y = 70;
const TOTAL_LABEL_FONT_SIZE = 48;
const TOTAL_LABEL_FONT_WEIGHT = "800";
const TOTAL_LABEL_FILL = "hsl(var(--foreground))";
const TOTAL_LABEL_OPACITY = 0.88;

// Sub-label ("CONTRIBUTIONS · year")
const SUBLABEL_Y = 86;
const SUBLABEL_FONT_SIZE = 8;
const SUBLABEL_FONT_WEIGHT = "500";
const SUBLABEL_OPACITY = 0.45;
const SUBLABEL_LETTER_SPACING = 3;

// Tooltip positioning
const TOOLTIP_OFFSET_X = 12;
const TOOLTIP_OFFSET_Y = 52;

export {
	DARK_PALETTE,
	DARK_STROKE,
	GRID_PADDING,
	GRID_ROWS,
	LABEL_FONT_FAMILY,
	LEVEL_COUNT,
	LIGHT_PALETTE,
	LIGHT_STROKE,
	STROKE_WIDTH,
	SUBLABEL_FONT_SIZE,
	SUBLABEL_FONT_WEIGHT,
	SUBLABEL_LETTER_SPACING,
	SUBLABEL_OPACITY,
	SUBLABEL_Y,
	TILE_HALF_WIDTH,
	TILE_QUARTER_HEIGHT,
	TOOLTIP_OFFSET_X,
	TOOLTIP_OFFSET_Y,
	TOTAL_LABEL_FILL,
	TOTAL_LABEL_FONT_SIZE,
	TOTAL_LABEL_FONT_WEIGHT,
	TOTAL_LABEL_OPACITY,
	TOTAL_LABEL_Y,
	WALL_HEIGHTS,
};

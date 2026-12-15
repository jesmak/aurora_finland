/**
 * The card's height, from its configuration alone, never from its width or its data. It is whole rows of a sections view
 * unless `height` sets it in pixels. What the rows leave over goes to the overview, the part with the map, the sky and
 * the tonight figures, and past what that has use for to the timeline.
 */
import { CHART_ROWS, shows } from "./types";
import type { AuroraCardConfig } from "./types";

type Config = Partial<AuroraCardConfig>;

/** A sections view's row and the gap between two, in pixels. */
const ROW = 56;
const ROW_GAP = 8;

/** The parts' heights in pixels, as the styles have them. The sides are the padding of a wide card and its border. */
const SIDES = 34;
const HEADER = 46;
const GAP = 12;
/** The timeline's heading and its axis, besides its plot. */
const CHART_REST = 42;

/**
 * The overview's least height, and the most it has use for. The map at its most is as wide as a 320 px card has room for
 * beside the tonight figures.
 */
function overview(config: Config): { least: number; most: number } {
    const map = shows(config, "show_map");
    const sky = shows(config, "show_sky");
    const tonight = shows(config, "show_tonight");
    if (map) {
        return { least: tonight ? (sky ? 278 : 190) : 206, most: 300 };
    }
    if (tonight) {
        return sky ? { least: 190, most: 230 } : { least: 78, most: 110 };
    }
    return sky ? { least: 92, most: 170 } : { least: 0, most: 0 };
}

function chartHeight(config: Config): number {
    return shows(config, "show_timeline") ? CHART_REST + (config.chart_rows ?? CHART_ROWS.preferred) * (ROW + ROW_GAP) : 0;
}

/** The least height the card's parts take. */
function leastHeight(config: Config): number {
    const parts = [HEADER, overview(config).least, chartHeight(config)].filter(Boolean);
    return SIDES + parts.reduce((sum, height) => sum + height, 0) + GAP * (parts.length - 1);
}

/** The card's rows in a sections view. */
export function rowsOf(config: Config): number {
    if (config.layout === "line") {
        return 1;
    }
    return Math.ceil((Math.max(config.height ?? 0, leastHeight(config)) + ROW_GAP) / (ROW + ROW_GAP));
}

/** The card's height in pixels: its rows', or outside a sections view its own `height` where that is enough. */
export function heightPx(config: Config, inSections: boolean): number {
    return config.height && !inSections && config.layout !== "line"
        ? Math.max(config.height, leastHeight(config))
        : rowsOf(config) * (ROW + ROW_GAP) - ROW_GAP;
}

/** The overview's height on a card of that height, 0 without one. */
export function overviewPx(config: Config, height: number): number {
    const { least, most } = overview(config);
    return Math.min(least + height - leastHeight(config), most);
}

export function validChartRows(rows: unknown): boolean {
    return (
        rows === undefined ||
        rows === null ||
        (Number.isInteger(rows) && Number(rows) >= CHART_ROWS.least && Number(rows) <= CHART_ROWS.most)
    );
}

export function validHeight(height: unknown): boolean {
    return height === undefined || height === null || (typeof height === "number" && Number.isFinite(height) && height > 0);
}

/** The options that no longer set the card's size, each of which a configuration may still have. */
const REMOVED_OPTIONS = ["height_mode", "max_height", "row_step"];

/** The removed options a configuration still has. */
export function removedOptions(config: object): string[] {
    return REMOVED_OPTIONS.filter((name) => name in config);
}

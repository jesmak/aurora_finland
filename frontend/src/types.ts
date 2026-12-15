import type { ActionConfig, LovelaceCardConfig } from "./hass";

/** `full` is the whole card, `line` the visibility on one row that opens the whole card. */
export type Layout = "full" | "line";
export const LAYOUTS: Layout[] = ["full", "line"];

/** `auto` is the icon of the visibility. `custom` is `icon`, and no icon when it is left out. */
export type IconMode = "auto" | "custom";
export const ICON_MODES: IconMode[] = ["auto", "custom"];

/** The height of the timeline's plot in a sections view's rows. */
export const CHART_ROWS = { least: 1, most: 8, preferred: 1 };

/** The card's parts under its header, in the order it shows them. */
export const PARTS = ["show_map", "show_sky", "show_tonight", "show_timeline"] as const;

/** What is on unless switched off. Every part but the map is, and the last two are drawn on the timeline. */
export const DEFAULTS = {
    show_map: false,
    show_sky: true,
    show_tonight: true,
    show_timeline: true,
    show_clouds: true,
    show_kp: true,
} as const;

export type Part = keyof typeof DEFAULTS;

export interface ActionsConfig {
    tap_action?: ActionConfig;
    hold_action?: ActionConfig;
    double_tap_action?: ActionConfig;
}

export interface AuroraCardConfig extends LovelaceCardConfig, ActionsConfig, Partial<Record<Part, boolean>> {
    /** The place's visibility sensor, through which the card finds the place's other sensors. */
    entity: string;
    layout?: Layout;
    /** Only spaces is no title. */
    title?: string;
    /** Left out, `custom` when there is an `icon`, otherwise `auto`. */
    icon_mode?: IconMode;
    icon?: string;
    chart_rows?: number;
    /** The card's height in pixels, for a dashboard fitted by the pixel. Set in YAML only. */
    height?: number;
}

export function shows(config: Partial<AuroraCardConfig> | undefined, part: Part): boolean {
    const value = config?.[part];
    return typeof value === "boolean" ? value : DEFAULTS[part];
}

export function iconModeOf(config: Pick<AuroraCardConfig, "icon_mode" | "icon">): IconMode {
    return config.icon_mode ?? (config.icon ? "custom" : "auto");
}

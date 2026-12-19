/**
 * A dashboard card for the aurora's visibility at one place, from the aurora_finland integration's sensors.
 *
 * A header with the visibility and where to look, and the parts switched on in the editor: a map of the stations, the
 * sky drawn with where to look, the night's clouds and Kp with the next hour's activity, and the night's activity from
 * noon to eight in the morning. Clicking the timeline, or replaying the night, holds the header, the sky and the map at
 * that moment. The line layout is the visibility on one row, which opens the whole card over itself.
 */
import { LitElement, html, nothing, svg } from "lit";
import type { PropertyValues, SVGTemplateResult, TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";

import {
    HOUR_MS,
    clearestInDark,
    cloudHours,
    darkIn,
    nightOver,
    nightWindow,
    nightsSeen,
    number,
    placeSensors,
    ratioSeries,
    rowAt,
    stateSeries,
    time,
    valueAt,
    visibilitySensors,
    isVisibility,
} from "./aurora";
import type { HistoryRow, Night, Point, Sensors, Station } from "./aurora";
import { CARD_VERSION } from "./const";
import "./editor";
import { FINLAND } from "./finland";
import { formatClock, formatHour, formatNumber, languageOf, zoneOf } from "./format";
import type { HomeAssistant } from "./hass";
import { browserLanguage, translate } from "./localize/localize";
import { lineRest, measureLine, nothingToShow, placeDialog, problem } from "./look";
import type { LineFit, LinePart } from "./look";
import { heightPx, overviewPx, removedOptions, rowsOf, validChartRows, validHeight } from "./size";
import { styles } from "./styles";
import { CHART_ROWS, ICON_MODES, LAYOUTS, iconModeOf, shows } from "./types";
import type { AuroraCardConfig } from "./types";

const TICK_MS = 60_000;
/** How long a failed read of the history waits before the next try. */
const RETRY_MS = 60_000;
/** A replay of the night takes about this long, however much of it has passed. */
const REPLAY_MS = 4_000;
const REPLAY_FRAME_MS = 50;
/** How far an arrow key moves the moment held. */
const KEY_STEP_MS = 10 * 60_000;
/** The stations' activity is read every five minutes, so a pointer or a click on the timeline moves in those steps. */
const POINT_STEP_MS = 5 * 60_000;
/** How long a tapped tooltip stays. */
const TAP_TIP_MS = 3_000;
const STATE_ICONS: Record<string, string> = { unlikely: "mdi:weather-night", possible: "mdi:aurora", likely: "mdi:aurora" };
const LEVELS = ["low", "increased", "moderate", "high", "very_high"];
/** What the whole card opened from a line doesn't take from the line's configuration. */
const LINE_OPTIONS = ["layout", "height"];

/** The map's frame in degrees, and how much narrower a degree of longitude is than one of latitude in the middle of it. */
const MAP = { west: 19.8, east: 32.2, south: 57.9, north: 70.3, narrowing: Math.cos((64 * Math.PI) / 180), margin: 4 };
/** The sky's size beside the map and the figures, and where it has more room. */
const SKY = { small: 80, map: 150, tiles: 170, narrowTiles: 130 };

interface History {
    /** Whether it has been read, and not only asked for. */
    read: boolean;
    /** What the history was read for: the window, the sensors and whether the map needs the stations'. */
    key: string;
    ratio: Point[];
    stations: Record<string, Point[]>;
    /** The dark hours the visibility sensor gave through the window. */
    nights: Night[];
    /** The clouds sensor's states through the window, for the hours its forecast has dropped. */
    clouds: HistoryRow[];
    /** The visibility sensor's states through the window, for the header and the sky at a moment held. */
    visibility: HistoryRow[];
}

interface Tip {
    title: string;
    lines: string[];
    /** Where the pointer is, from the card's top left corner. */
    x: number;
    y: number;
    /** Whether the box goes to the pointer's left. */
    left: boolean;
}

/** The visibility now, or at the moment held. */
interface Seen {
    /** `none` when the history has nothing of the moment held. */
    level: string;
    view: string;
    elevation?: number;
}

/** One of the night's figures. */
interface Figure {
    entity: string;
    /** In a column, where there is room to say which night it is of, and in a row. */
    name: string;
    short: string;
    value: string;
    word?: boolean;
    /** Beside the value in a column and under it in a row. */
    detail?: string;
    rowDetail: string;
}

export class AuroraFinlandCard extends LitElement {
    static styles = styles;

    @property({ attribute: false }) public hass?: HomeAssistant;
    @property({ attribute: false }) public layout?: string;
    @state() private config?: AuroraCardConfig;
    @state() private history?: History;
    /** The moment the card is held at, by a click on the timeline or a replay. Unset, the card shows now. */
    @state() private cursor?: number;
    @state() private tip?: Tip;
    /** Where a mouse is over the timeline, for a line there. */
    @state() private hovered?: number;
    @state() private playing = false;
    @state() private tick = 0;
    @state() private narrow = false;
    @state() private lineFit: LineFit = { rest: "words", label: true };
    private tipTimer?: ReturnType<typeof setTimeout>;
    private historyFailed = false;
    private retryAt = 0;
    /** The place's sensors and what they were looked up from, as the lookup walks the whole entity registry. */
    private found?: { from: unknown[]; sensors: Sensors };
    private ticker?: ReturnType<typeof setInterval>;
    private player?: ReturnType<typeof setInterval>;
    private observed?: Element;
    private inner?: AuroraFinlandCard;
    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measure());

    public static getConfigElement(): HTMLElement {
        return document.createElement("aurora-finland-card-editor");
    }

    /** Offers the first place there is when the card is added from the picker. */
    public static getStubConfig(hass?: HomeAssistant): Record<string, unknown> {
        return { entity: hass ? (visibilitySensors(hass)[0] ?? "") : "" };
    }

    public setConfig(config: AuroraCardConfig): void {
        const fail = (key: string, values?: Record<string, string>) => {
            throw new Error(fill(translate(browserLanguage(), `error.${key}`), values));
        };
        if (config.entity != null && typeof config.entity !== "string") {
            fail("invalid_configuration");
        }
        if (config.icon != null && typeof config.icon !== "string") {
            fail("invalid_icon");
        }
        if (config.icon_color != null && typeof config.icon_color !== "boolean") {
            fail("invalid_icon_color");
        }
        const removed = removedOptions(config);
        if (removed.length) {
            fail("removed_options", { options: removed.join(", ") });
        }
        if (!LAYOUTS.includes(config.layout ?? "full")) {
            fail("invalid_layout");
        }
        if (!ICON_MODES.includes(config.icon_mode ?? "auto")) {
            fail("invalid_icon_mode");
        }
        if (!validChartRows(config.chart_rows)) {
            fail("invalid_chart_rows");
        }
        if (!validHeight(config.height)) {
            fail("invalid_height");
        }
        // YAML reads a title such as 2026 as a number.
        this.config = {
            ...config,
            entity: config.entity ?? "",
            icon: config.icon?.trim() || undefined,
            title: config.title === undefined || config.title === null ? undefined : String(config.title),
        };
    }

    // ---- The height ----

    /** In units of 50 px, for a masonry view. */
    public getCardSize(): number {
        return Math.ceil(heightPx(this.config ?? {}, false) / 50);
    }

    /** The rows follow from the configuration, so a sections view's layout tab can't change them. */
    public getGridOptions(): Record<string, unknown> {
        const rows = rowsOf(this.config ?? {});
        return { columns: 12, min_columns: this.isLine() ? 6 : 12, max_columns: 12, rows, min_rows: rows, max_rows: rows };
    }

    // ---- The card's life ----

    public connectedCallback(): void {
        super.connectedCallback();
        this.tick++;
        this.ticker = setInterval(() => this.tick++, TICK_MS);
        window.addEventListener("keydown", this.escape);
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        clearInterval(this.ticker);
        window.removeEventListener("keydown", this.escape);
        clearTimeout(this.tipTimer);
        this.tip = undefined;
        this.hovered = undefined;
        this.release();
        // Off the page the card gets no states, so the night is read again when it comes back.
        this.history = undefined;
        this.resizes?.disconnect();
        this.observed = undefined;
        this.stopFollowing();
        // Off the page a dialog keeps its open attribute, and would come back open but no longer placed over the card.
        this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]")?.close();
    }

    protected shouldUpdate(changed: PropertyValues): boolean {
        if ([...changed.keys()].some((key) => key !== "hass") || !this.config || !this.hass) {
            return true;
        }
        const previous = changed.get("hass") as HomeAssistant | undefined;
        if (!previous) {
            return true;
        }
        const sensors = this.sensors();
        const stations = [...sensors.stations.map((station) => station.entity), ...sensors.unplaced];
        const entities = [sensors.visibility, sensors.kp, sensors.clouds, ...stations];
        return (
            entities.some((entity) => entity && previous.states[entity] !== this.hass?.states[entity]) ||
            (["entities", "devices", "locale", "language", "themes"] as const).some((key) => previous[key] !== this.hass?.[key])
        );
    }

    protected willUpdate(changed: PropertyValues): void {
        if (changed.has("hass") || changed.has("config") || changed.has("tick")) {
            this.readHistory();
            this.followLive();
        }
    }

    protected updated(changed: PropertyValues): void {
        if (this.inner && changed.has("hass")) {
            this.inner.hass = this.hass;
        }
        const card = this.renderRoot.querySelector("ha-card") ?? undefined;
        if (card !== this.observed && this.isConnected) {
            this.resizes?.disconnect();
            if (card) {
                this.resizes?.observe(card, { box: "border-box" });
            }
            this.observed = card;
        }
        this.measure();
    }

    private measure(): void {
        if (this.isLine()) {
            const fit = measureLine(this.renderRoot, this.lineFit);
            if (fit.rest !== this.lineFit.rest) {
                this.lineFit = fit;
            }
            return;
        }
        const width = this.renderRoot.querySelector<HTMLElement>("ha-card")?.offsetWidth;
        if (width) {
            this.narrow = width < 400;
        }
    }

    private isLine(): boolean {
        return this.config?.layout === "line";
    }

    // ---- Drawing ----

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass || !this.config) {
            return nothing;
        }
        const { config } = this;
        const height = heightPx(config, this.layout === "grid");
        const classes = [this.hass.themes?.darkMode ? "dark" : "", config.icon_color === false ? "" : "tinted"].join(" ");
        const card = (content: TemplateResult) => html`<ha-card class=${classes} style="height: ${height}px">${content}</ha-card>`;
        if (!((this.hass.states[config.entity]?.state ?? "") in STATE_ICONS)) {
            return card(this.trouble());
        }
        const seen = this.seen();
        if (this.isLine()) {
            return html`${card(this.line(seen))}
                <dialog
                    class="look-dialog"
                    aria-label=${this.heading() || this.text("card.title")}
                    @close=${this.wholeClosed}
                    @click=${this.wholeClicked}
                ></dialog>`;
        }
        const sensors = this.sensors();
        const now = Date.now();
        const night = nightWindow(now, zoneOf(this.hass));
        const overview = overviewPx(config, height);
        return card(
            html`<div class="card ${seen.level}">
                    ${this.header(seen)}
                    ${
                        overview
                            ? html`<div class="overview" style="height: ${overview}px">
                                  ${this.overview(sensors, seen, night, overview)}
                              </div>`
                            : nothing
                    }
                    ${shows(config, "show_timeline") ? this.timeline(sensors, night, now) : nothing}
                </div>
                ${
                    this.tip
                        ? html`<div class="look-tip ${this.tip.left ? "left" : ""}" style="left: ${this.tip.x}px; top: ${this.tip.y}px">
                              <b>${this.tip.title}</b>${this.tip.lines.map((line) => html`<div>${line}</div>`)}
                          </div>`
                        : nothing
                }`,
        );
    }

    /** The card without an estimate to show, with only its own icon and title over the reason. */
    private trouble(): TemplateResult {
        const { entity, title } = this.config!;
        const icon = iconModeOf(this.config!) === "custom" && this.config!.icon;
        const beside = this.isLine();
        const message = this.reason(entity, beside);
        if (beside) {
            return message;
        }
        const own = title?.trim();
        const header =
            icon || own
                ? html`<div class="look-header">
                      ${icon ? html`<div class="look-disc"><ha-icon .icon=${icon}></ha-icon></div>` : nothing}
                      ${own ? html`<span class="look-title" title=${own}>${own}</span>` : nothing}
                  </div>`
                : nothing;
        return html`<div class="card">${header} ${message}</div>`;
    }

    private reason(entity: string, beside: boolean): TemplateResult {
        const { states, entities } = this.hass!;
        if (!entity) {
            return problem("setup", this.text("common.choose_entity"), { beside });
        }
        if (!states[entity]) {
            return problem("missing", this.text("common.no_entity"), { ids: [entity], beside });
        }
        return isVisibility(entities?.[entity])
            ? problem("unavailable", this.text("common.unavailable"), { beside })
            : problem("missing", this.text("common.wrong_entity"), { ids: [entity], beside });
    }

    /** The visibility now, or as it was at the moment held, where the history has it. */
    private seen(): Seen {
        const entity = this.hass!.states[this.config!.entity]!;
        if (this.cursor === undefined) {
            return seenOf(entity.state, entity.attributes);
        }
        const then = rowAt(this.history?.visibility ?? [], this.cursor);
        return then && then.s in STATE_ICONS ? seenOf(then.s, then.a ?? {}) : { level: "none", view: "" };
    }

    private header(seen: Seen): TemplateResult {
        const title = this.heading();
        const where =
            seen.level === "none"
                ? ""
                : seen.view === "north" && seen.elevation !== undefined
                  ? this.text("view.north", { elevation: String(Math.round(seen.elevation)) })
                  : this.text(seen.view === "overhead" ? "view.overhead" : "view.not_visible");
        const when = this.cursor === undefined ? this.darkness("dark") : this.text("held.at", { time: this.clock(this.cursor) });
        const sub = [where, when].filter(Boolean).join(" · ");
        const level = this.text(seen.level === "none" ? "held.no_data" : `state.${seen.level}`);
        return html`<div class="top">
            <div class="head">
                <div class="look-header">
                    ${this.disc(seen.level)}
                    <span class="look-title" title=${title}>${title}</span>
                    <button class="pill" @click=${() => this.moreInfo(this.config!.entity)}>${level}</button>
                </div>
                <div class="look-sub cut" title=${sub}>${sub}</div>
            </div>
            ${
                this.hasAttribute("in-dialog")
                    ? html`<button
                          class="icon-button close"
                          title=${this.text("card.close")}
                          aria-label=${this.text("card.close")}
                          @click=${() => this.closest("dialog")?.close()}
                      >
                          <ha-icon icon="mdi:close"></ha-icon>
                      </button>`
                    : nothing
            }
        </div>`;
    }

    private disc(level: string): TemplateResult | typeof nothing {
        const icon = iconModeOf(this.config!) === "custom" ? this.config!.icon : (STATE_ICONS[level] ?? "mdi:help-circle-outline");
        return icon ? html`<div class="look-disc"><ha-icon .icon=${icon}></ha-icon></div>` : nothing;
    }

    /** A title of only spaces is none. */
    private heading(): string {
        return this.config?.title ? this.config.title.trim() : this.text("card.title");
    }

    /** The place's name, its device's, as the integration names the device after the place. */
    private placeName(): string {
        const device = this.hass!.devices?.[this.hass!.entities?.[this.config!.entity]?.device_id ?? ""];
        return device?.name_by_user || device?.name || String(this.hass!.states[this.config!.entity]?.attributes.friendly_name ?? "");
    }

    /** When it is dark, in the words of the header (`dark`) or the line (`line`). */
    private darkness(texts: "dark" | "line"): string {
        const { dark, dark_start, dark_end } = this.hass!.states[this.config!.entity]!.attributes;
        const start = time(dark_start);
        const end = time(dark_end);
        if (dark === true) {
            return end === undefined ? this.text(`${texts}.now`) : this.text(`${texts}.until`, { end: this.clock(end) });
        }
        return start === undefined ? this.text(`${texts}.light`) : this.text(`${texts}.from`, { start: this.clock(start) });
    }

    private moreInfo(entityId: string): void {
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
    }

    // ---- The map, the sky and the night's figures ----

    /** The map at the left with the sky over the figures at the right. Without the map the sky takes its place. */
    private overview(sensors: Sensors, seen: Seen, night: Night, height: number): TemplateResult {
        const map = shows(this.config, "show_map");
        const sky = shows(this.config, "show_sky");
        const tonight = shows(this.config, "show_tonight");
        const alone = (drawing: TemplateResult) => html`<div class="alone">${drawing}</div>`;
        if (!tonight) {
            return html`${map ? alone(this.map(sensors, height)) : nothing} ${sky ? alone(this.sky(seen, map ? SKY.map : height)) : nothing}`;
        }
        const figures = this.figures(sensors, night);
        if (!map && !sky) {
            return this.tiles(figures, true);
        }
        return html`${map ? this.map(sensors, height) : alone(this.sky(seen, this.narrow ? SKY.narrowTiles : SKY.tiles))}
            <div class="side">${map && sky ? this.sky(seen, SKY.small) : nothing} ${this.tiles(figures, false)}</div>`;
    }

    /** The sky seen from below: the rim is the horizon, the centre straight up, north at the top. */
    private sky({ level, view, elevation }: Seen, size: number): TemplateResult {
        const c = size / 2;
        const r = c - 12;
        const at = (angle: number) => r * (1 - angle / 90);
        let aurora: SVGTemplateResult | typeof nothing = nothing;
        if (view === "north" && elevation !== undefined) {
            const radius = at(elevation);
            const x = radius * Math.sin(1.1);
            const y = c - radius * Math.cos(1.1);
            aurora = svg`<path class="arc" d="M ${c - x} ${y} A ${radius} ${radius} 0 0 1 ${c + x} ${y}" />`;
        } else if (view === "overhead") {
            aurora = svg`<g class="over" transform="rotate(-12 ${c} ${c})">
                <ellipse cx=${c} cy=${c - r * 0.1} rx=${r * 0.85} ry=${r * 0.28} opacity="0.35" />
                <ellipse cx=${c} cy=${c + r * 0.26} rx=${r * 0.7} ry=${r * 0.12} opacity="0.55" />
            </g>`;
        }
        const label = (key: string, dx: number, dy: number) =>
            svg`<text x=${c + dx * (r + 7)} y=${c + dy * (r + 7) + 3.7}>${this.text(`compass.${key}`)}</text>`;
        return html`<svg class="sky ${level}" width=${size} height=${size} aria-hidden="true">
            <circle class="dome" cx=${c} cy=${c} r=${r} />
            <circle class="ring" cx=${c} cy=${c} r=${at(30)} />
            <circle class="ring" cx=${c} cy=${c} r=${at(60)} />
            ${aurora}
            <circle class="zenith" cx=${c} cy=${c} r="2" />
            ${label("north", 0, -1)} ${label("south", 0, 1)} ${label("east", 1, 0)} ${label("west", -1, 0)}
        </svg>`;
    }

    /** The night's clouds and highest Kp, where the place has the sensors for them, and the next hour's activity. */
    private figures(sensors: Sensors, window: Night): Figure[] {
        const visibility = this.hass!.states[this.config!.entity]!;
        const which = nightOver(Date.now(), window, visibility) ? "next" : "tonight";
        const figures: Figure[] = [];
        if (sensors.clouds) {
            const clouds = this.hass!.states[sensors.clouds];
            const mean = number(clouds?.state);
            const start = time(visibility.attributes.dark_start);
            const end = time(visibility.attributes.dark_end);
            const night = start !== undefined && end !== undefined ? { start, end } : undefined;
            const clearest = clearestInDark(cloudHours(undefined, clouds), night);
            const detail = clearest
                ? this.text("tonight.clearest", { least: String(Math.round(clearest.cover)), hour: formatHour(this.hass, clearest.at) })
                : this.text("tonight.no_clearest");
            figures.push({
                entity: sensors.clouds,
                name: this.text(`tonight.clouds_${which}`),
                short: this.text("tonight.clouds"),
                value: mean === undefined ? "–" : `${Math.round(mean)} %`,
                detail,
                rowDetail: detail,
            });
        }
        if (sensors.kp) {
            const kp = this.hass!.states[sensors.kp];
            const value = number(kp?.state);
            const start = time(kp?.attributes.start);
            const end = time(kp?.attributes.end);
            const hours =
                value === undefined || start === undefined || end === undefined
                    ? undefined
                    : this.text("tonight.kp_hours", { start: formatHour(this.hass, start), end: formatHour(this.hass, end) });
            figures.push({
                entity: sensors.kp,
                name: this.text(`tonight.kp_${which}`),
                short: this.text("tonight.kp"),
                value: value === undefined ? "–" : formatNumber(this.hass, value, 2),
                detail: hours,
                rowDetail: hours ?? "–",
            });
        }
        const level = String(visibility.attributes.next_hour_level ?? "");
        figures.push({
            entity: this.config!.entity,
            name: this.text("tonight.next_hour_long"),
            short: this.text("tonight.next_hour"),
            value: LEVELS.includes(level) ? this.text(`level.${level}`) : "–",
            word: true,
            rowDetail: this.text("tonight.at_most"),
        });
        return figures;
    }

    private tiles(figures: Figure[], row: boolean): TemplateResult {
        return html`<div class="tiles ${row ? "row" : ""}">
            ${figures.map((figure) => {
                const value = html`<span class="tile-value ${figure.word ? "word" : ""}">${figure.value}</span>`;
                return html`<button
                    class="tile"
                    title=${[figure.name, figure.value, figure.detail].filter(Boolean).join(" · ")}
                    @click=${() => this.moreInfo(figure.entity)}
                >
                    ${
                        row
                            ? html`<span class="tile-name">${figure.short}</span>${value}<span class="tile-detail"
                                      >${figure.rowDetail}</span
                                  >`
                            : html`<span class="tile-name cut">${figure.name}</span>
                                  <span class="tile-line"
                                      >${value}
                                      ${figure.detail ? html`<span class="tile-detail cut">${figure.detail}</span>` : nothing}</span
                                  >`
                    }
                </button>`;
            })}
        </div>`;
    }

    /**
     * The stations, coloured by their R-index against their lower limit at the moment shown, and the place among them.
     * Without the timeline the night is replayed from here.
     */
    private map(sensors: Sensors, height: number): TemplateResult {
        const scale = (height - 2 * MAP.margin) / (MAP.north - MAP.south);
        const x = (longitude: number) => (longitude - MAP.west) * MAP.narrowing * scale;
        const y = (latitude: number) => MAP.margin + (MAP.north - latitude) * scale;
        const width = Math.ceil(x(MAP.east));
        const outline = FINLAND.map(([longitude, latitude]) => `${x(longitude).toFixed(1)},${y(latitude).toFixed(1)}`).join(" ");
        return html`<div class="map">
            <svg width=${width} height=${height} role="img" aria-label=${this.text("map.label")}>
                <polygon class="land" points=${outline} />
                ${sensors.stations.map((station) => this.station(station, x, y))} ${this.place(x, y)}
            </svg>
            ${shows(this.config, "show_timeline") ? nothing : this.playButton("map-play")}
        </div>`;
    }

    private station(station: Station, x: (longitude: number) => number, y: (latitude: number) => number): SVGTemplateResult {
        const value =
            this.cursor === undefined
                ? number(this.hass!.states[station.entity]?.state)
                : valueAt(this.history?.stations[station.entity] ?? [], this.cursor);
        const ratio = value === undefined ? 0 : value / station.lower;
        const text =
            value === undefined
                ? this.text("map.no_reading")
                : this.text("map.station", { value: String(Math.round(value)), lower: String(station.lower) });
        const tip = (event: PointerEvent) => this.showTip(event, station.name, [text]);
        return svg`<circle class="station ${value === undefined ? "none" : ratioClass(ratio)}" cx=${x(station.longitude)}
            cy=${y(station.latitude)} r=${3 + Math.min(ratio, 2) * 2.5} opacity=${value === undefined ? 1 : 0.35 + Math.min(ratio, 1) * 0.55}
            @pointerenter=${tip} @pointerdown=${tip} @pointerleave=${this.hideTip} />`;
    }

    /** The place itself among the stations, with its activity at the moment shown. Left out when it is off the map. */
    private place(x: (longitude: number) => number, y: (latitude: number) => number): SVGTemplateResult | typeof nothing {
        const { attributes } = this.hass!.states[this.config!.entity]!;
        const latitude = number(attributes.latitude);
        const longitude = number(attributes.longitude);
        if (latitude === undefined || longitude === undefined) {
            return nothing;
        }
        if (longitude < MAP.west || longitude > MAP.east || latitude < MAP.south || latitude > MAP.north) {
            return nothing;
        }
        const ratio = this.cursor === undefined ? number(attributes.ratio) : valueAt(this.history?.ratio ?? [], this.cursor);
        const lines = ratio === undefined ? [] : [this.text("map.place", { percent: String(Math.round(ratio * 100)) })];
        const tip = (event: PointerEvent) => this.showTip(event, this.placeName(), lines);
        return svg`<g class="place" @pointerenter=${tip} @pointerdown=${tip} @pointerleave=${this.hideTip}>
            <circle cx=${x(longitude)} cy=${y(latitude)} r="5" /><circle cx=${x(longitude)} cy=${y(latitude)} r="1.6" />
        </g>`;
    }

    // ---- The timeline ----

    private timeline(sensors: Sensors, window: Night, now: number): TemplateResult {
        const { states } = this.hass!;
        const visibility = states[this.config!.entity];
        const x = (at: number) => (100 * (Math.min(Math.max(at, window.start), window.end) - window.start)) / (window.end - window.start);
        const points = (this.history?.ratio ?? []).filter((point) => point.at >= window.start && point.at <= now);
        const top = Math.max(1.6, ...points.map((point) => point.value)) * 1.12;
        const y = (value: number) => 100 - (100 * value) / top;
        const dark = darkIn([...(this.history?.nights ?? []), ...nightsSeen(undefined, visibility)], window);
        const clouds =
            shows(this.config, "show_clouds") && sensors.clouds
                ? cloudHours(this.history?.clouds, states[sensors.clouds]).filter((hour) => hour.at >= window.start && hour.at < window.end)
                : [];
        const kp = shows(this.config, "show_kp") && sensors.kp ? states[sensors.kp] : undefined;
        const peak = { start: time(kp?.attributes.start) ?? 0, end: time(kp?.attributes.end) ?? 0, value: number(kp?.state) };
        const peaks = peak.value !== undefined && peak.end > window.start && peak.start < window.end;
        const slot = (100 * HOUR_MS) / (window.end - window.start);
        // A step line, as each value holds until the next.
        const steps = points.flatMap((point, index) => {
            const next = points[index + 1]?.at ?? now;
            return [`${x(point.at).toFixed(2)},${y(point.value).toFixed(2)}`, `${x(next).toFixed(2)},${y(point.value).toFixed(2)}`];
        });
        const upright = (name: string, at: number) => svg`<line class=${name} x1=${x(at)} x2=${x(at)} y1="0" y2="100" />`;
        const moment = (event: MouseEvent) => {
            const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
            const share = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
            const at = window.start + share * (window.end - window.start);
            return Math.round(at / POINT_STEP_MS) * POINT_STEP_MS;
        };
        // A tooltip for a mouse only: a tap holds the moment instead, and a tooltip would hide it under the finger.
        const move = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") {
                return;
            }
            const at = moment(event);
            if (at === this.hovered) {
                return;
            }
            this.hovered = at;
            const activity = at <= now ? valueAt(points, at) : undefined;
            const cover = clouds.find((hour) => at >= hour.at && at < hour.at + HOUR_MS)?.cover;
            this.showTip(event, this.text("tip.time", { time: this.clock(at) }), [
                ...(activity === undefined ? [] : [this.text("tip.activity", { percent: String(Math.round(activity * 100)) })]),
                ...(cover === undefined ? [] : [this.text("tip.clouds", { percent: String(Math.round(cover)) })]),
                ...(peaks && at >= peak.start && at < peak.end
                    ? [this.text("tip.kp", { value: formatNumber(this.hass, peak.value!, 2) })]
                    : []),
            ]);
        };
        const leave = (event: PointerEvent) => {
            this.hovered = undefined;
            this.hideTip(event);
        };
        const held = this.cursor === undefined ? undefined : valueAt(points, this.cursor);
        const name =
            this.cursor === undefined
                ? this.text("timeline.title")
                : this.text("timeline.held", { percent: held === undefined ? "–" : String(Math.round(held * 100)) });
        const night = this.text(nightOver(now, window, visibility) ? "timeline.last" : "timeline.tonight");
        const when = this.cursor === undefined ? night : this.text("tip.time", { time: this.clock(this.cursor) });
        const message = points.length ? nothing : this.noActivity();
        return html`<div class="timeline">
            <div class="timeline-head">
                <span class="cut" title="${when} · ${name}"><b>${when}</b> · ${name}</span>
                ${
                    this.cursor !== undefined && !this.playing
                        ? html`<button class="look-pill" @click=${this.release}>${this.text("timeline.now")}</button>`
                        : nothing
                }
                ${shows(this.config, "show_map") ? this.playButton() : nothing}
            </div>
            <div
                class="look-plot plot"
                role="slider"
                tabindex="0"
                aria-label=${this.text("timeline.title")}
                aria-valuemin=${window.start}
                aria-valuemax=${Math.min(now, window.end)}
                aria-valuenow=${this.cursor ?? Math.min(now, window.end)}
                aria-valuetext="${when} · ${name}"
                @pointermove=${move}
                @pointerleave=${leave}
                @click=${(event: MouseEvent) => this.hold(moment(event))}
                @keydown=${this.moveAlong}
            >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    ${
                        dark
                            ? svg`<rect class="night" x=${x(dark.start)} width=${x(dark.end) - x(dark.start)} y="0" height="100" />`
                            : nothing
                    }
                    ${clouds.map((hour) => {
                        const bar = hour.cover * 0.3;
                        return svg`<rect class="cloud ${hour.at + HOUR_MS <= now ? "past" : ""}" x=${x(hour.at) + slot * 0.06}
                            width=${slot * 0.88} y=${100 - bar} height=${bar} />`;
                    })}
                    ${message === nothing ? svg`<line class="limit" x1="0" x2="100" y1=${y(1)} y2=${y(1)} />` : nothing}
                    ${
                        steps.length
                            ? svg`<polygon class="area" points="${x(points[0].at)},100 ${steps.join(" ")} ${x(now)},100" />
                                <polyline class="activity" points=${steps.join(" ")} />`
                            : nothing
                    }
                    ${now < window.end ? upright("now", now) : nothing}
                    ${this.hovered === undefined ? nothing : upright("hover", this.hovered)}
                    ${this.cursor === undefined ? nothing : upright("cursor", this.cursor)}
                </svg>
                ${peaks ? html`<i class="peak" style="left: ${x(peak.start)}%; width: ${x(peak.end) - x(peak.start)}%"></i>` : nothing}
                ${message === nothing ? html`<span class="look-plate scale" style="top: ${y(1)}%">100 %</span>` : message}
                ${
                    steps.length || clouds.length || peaks
                        ? html`<span class="look-plate look-legend">
                              ${steps.length ? html`<span><i></i>${this.text("timeline.activity")}</span>` : nothing}
                              ${clouds.length ? html`<span><i class="clouds"></i>${this.text("timeline.clouds")}</span>` : nothing}
                              ${peaks ? html`<span><i class="kp"></i>${this.text("timeline.kp")}</span>` : nothing}
                          </span>`
                        : nothing
                }
            </div>
            <div class="axis">${hoursOf(window).map((at) => html`<span style="left: ${x(at)}%">${formatHour(this.hass, at)}</span>`)}</div>
        </div>`;
    }

    /** Why the timeline has no activity, once its history has been read or has failed to be. */
    private noActivity(): TemplateResult | typeof nothing {
        // In one row's plot the text fits only beside its icon.
        const at = { middle: true, beside: (this.config!.chart_rows ?? CHART_ROWS.preferred) === 1 };
        if (this.historyFailed) {
            return nothingToShow("mdi:cloud-off-outline", this.text("timeline.failed"), at);
        }
        return this.history?.read ? nothingToShow("mdi:chart-line", this.text("timeline.empty"), at) : nothing;
    }

    private playButton(classes = ""): TemplateResult {
        const label = this.text(this.playing ? "timeline.pause" : "timeline.play");
        return html`<button class="icon-button play ${classes}" title=${label} aria-label=${label} @click=${this.togglePlay}>
            <ha-icon .icon=${this.playing ? "mdi:pause" : "mdi:play"}></ha-icon>
        </button>`;
    }

    private readonly togglePlay = (): void => {
        if (this.playing) {
            this.stop();
            return;
        }
        // From noon, or on from a moment held or paused at. The pace is the whole night's either way.
        const { start, end } = this.span();
        const step = Math.max(60_000, ((end - start) * REPLAY_FRAME_MS) / REPLAY_MS);
        this.cursor ??= start;
        this.playing = true;
        this.player = setInterval(() => {
            const next = (this.cursor ?? start) + step;
            if (next >= end) {
                this.release();
            } else {
                this.cursor = next;
            }
        }, REPLAY_FRAME_MS);
    };

    /** The part of the night shown that has gone by. */
    private span(): Night {
        const { start, end } = nightWindow(Date.now(), zoneOf(this.hass));
        return { start, end: Math.min(Date.now(), end) };
    }

    /** Holds the card at a moment gone by. One still to come lets it go. */
    private hold(at: number): void {
        this.stop();
        this.cursor = at >= Date.now() ? undefined : at;
    }

    /** The arrow keys move the moment held, from now back at first. */
    private readonly moveAlong = (event: KeyboardEvent): void => {
        const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        if (direction) {
            event.preventDefault();
            const { start, end } = this.span();
            this.hold(Math.max((this.cursor ?? end) + direction * KEY_STEP_MS, start));
        }
    };

    /** Stops a replay where it is, so the card stays held at that moment. */
    private stop(): void {
        clearInterval(this.player);
        this.player = undefined;
        this.playing = false;
    }

    /** Back to now from a moment held. */
    private readonly release = (): void => {
        this.stop();
        this.cursor = undefined;
    };

    private readonly escape = (event: KeyboardEvent): void => {
        if (event.key === "Escape" && this.cursor !== undefined) {
            this.release();
        }
    };

    /** A tip for a mouse follows it. A tapped one stays a while, as lifting the finger counts as leaving. */
    private showTip(event: PointerEvent, title: string, lines: string[]): void {
        const card = this.renderRoot.querySelector("ha-card")?.getBoundingClientRect();
        if (!card) {
            return;
        }
        const x = event.clientX - card.left;
        this.tip = { title, lines, x, y: event.clientY - card.top, left: x > card.width / 2 };
        clearTimeout(this.tipTimer);
        if (event.pointerType !== "mouse") {
            this.tipTimer = setTimeout(() => (this.tip = undefined), TAP_TIP_MS);
        }
    }

    private readonly hideTip = (event: PointerEvent): void => {
        if (event.pointerType === "mouse") {
            this.tip = undefined;
        }
    };

    // ---- The line ----

    private line(seen: Seen): TemplateResult {
        const main = this.text(`state.${seen.level}`);
        const north = seen.view === "north" && seen.elevation !== undefined;
        const elevation = String(Math.round(seen.elevation ?? 0));
        const rest: LinePart = north
            ? { long: this.text("line.north", { elevation }), short: `${elevation}°`, icon: "mdi:compass-outline" }
            : seen.view === "overhead"
              ? { long: this.text("line.overhead"), icon: "mdi:arrow-up" }
              : { long: this.darkness("line"), icon: "mdi:weather-night" };
        const label = [this.heading(), main, rest.long].filter(Boolean).join(", ");
        return html`<div
            class="look-line look-line-inset look-fit-${this.lineFit.rest} ${seen.level}"
            role="button"
            tabindex="0"
            aria-haspopup="dialog"
            aria-label=${label}
            title=${label}
            @click=${this.openWhole}
            @keydown=${(event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    this.openWhole();
                }
            }}
        >
            ${this.disc(seen.level)}
            <span class="look-line-main">${main}</span>
            ${lineRest([rest], this.lineFit)}
        </div>`;
    }

    private readonly openWhole = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>(".look-dialog");
        if (!dialog || dialog.open || !this.config) {
            return;
        }
        const inner = document.createElement("aurora-finland-card");
        inner.toggleAttribute("in-dialog", true);
        inner.setConfig(Object.fromEntries(Object.entries(this.config).filter(([key]) => !LINE_OPTIONS.includes(key))) as AuroraCardConfig);
        inner.hass = this.hass;
        this.inner = inner;
        dialog.replaceChildren(inner);
        dialog.showModal();
        this.follow();
        this.dialogResizes?.observe(dialog);
        window.addEventListener("resize", this.follow);
        window.addEventListener("scroll", this.follow, true);
        void inner.updateComplete.then(this.follow);
    };

    /** Keeps the dialog over the card through scrolls and resizes. */
    private readonly follow = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]");
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (dialog && card) {
            placeDialog(dialog, card);
        }
    };
    private readonly dialogResizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(this.follow);

    private stopFollowing(): void {
        this.dialogResizes?.disconnect();
        window.removeEventListener("resize", this.follow);
        window.removeEventListener("scroll", this.follow, true);
    }

    private readonly wholeClosed = (): void => {
        this.stopFollowing();
        this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
        this.inner = undefined;
        this.renderRoot.querySelector<HTMLElement>(".look-line")?.focus();
    };

    /** A tap on the backdrop, outside the dialog's box, closes it. */
    private readonly wholeClicked = (event: MouseEvent): void => {
        const dialog = event.currentTarget as HTMLDialogElement;
        const box = dialog.getBoundingClientRect();
        const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
        if (event.target === dialog && outside) {
            dialog.close();
        }
    };

    // ---- The sensors and their history ----

    /** The place's sensors, looked up again only when the registry or the card's sensor changes. */
    private sensors(): Sensors {
        const hass = this.hass!;
        const from = (unplaced: string[]) => [
            hass.entities,
            hass.devices,
            this.config?.entity,
            ...unplaced.map((entity) => hass.states[entity]),
        ];
        const known = this.found;
        if (known && from(known.sensors.unplaced).every((item, index) => item === known.from[index])) {
            return known.sensors;
        }
        const sensors = placeSensors(hass, this.config!.entity);
        this.found = { from: from(sensors.unplaced), sensors };
        return sensors;
    }

    /** Reads the night's history once per window, sensor and map setting. Live states are added as they come. */
    private readHistory(): void {
        const hass = this.hass;
        // The line has no use for the night, and the card it opens reads its own.
        if (!hass?.callWS || !this.config || this.isLine() || Date.now() < this.retryAt) {
            return;
        }
        if (!shows(this.config, "show_map") && !shows(this.config, "show_timeline")) {
            return;
        }
        // Without a visibility sensor the card shows only a problem, and a failed read would delay the chosen one's.
        if (!isVisibility(hass.entities?.[this.config.entity])) {
            return;
        }
        const window = nightWindow(Date.now(), zoneOf(this.hass));
        const sensors = this.sensors();
        const stations = shows(this.config, "show_map") ? sensors.stations.map((station) => station.entity) : [];
        const clouds = shows(this.config, "show_timeline") && shows(this.config, "show_clouds") ? sensors.clouds : undefined;
        const key = `${window.start}|${this.config.entity}|${clouds}|${stations.join(",")}`;
        if (this.history?.key === key) {
            return;
        }
        // A new night: a moment held in the one before is gone from the timeline.
        if (this.history && !this.history.key.startsWith(`${window.start}|`)) {
            this.release();
        }
        this.history = { read: false, key, ratio: [], stations: {}, nights: [], clouds: [], visibility: [] };
        const start = new Date(window.start).toISOString();
        const visibility = this.config.entity;
        const read = <T>(message: Record<string, unknown>) =>
            hass.callWS!<T>({ type: "history/history_during_period", start_time: start, ...message });
        Promise.all([
            read<Record<string, HistoryRow[]>>({
                entity_ids: clouds ? [visibility, clouds] : [visibility],
                minimal_response: false,
                no_attributes: false,
                significant_changes_only: false,
            }),
            stations.length
                ? read<Record<string, HistoryRow[]>>({
                      entity_ids: stations,
                      minimal_response: true,
                      no_attributes: true,
                      significant_changes_only: false,
                  })
                : Promise.resolve({} as Record<string, HistoryRow[]>),
        ]).then(
            ([ratio, states]) => {
                if (this.history?.key !== key) {
                    return;
                }
                this.historyFailed = false;
                this.history = {
                    read: true,
                    key,
                    ratio: ratioSeries(ratio[visibility], this.hass?.states[visibility]),
                    nights: nightsSeen(ratio[visibility], this.hass?.states[visibility]),
                    clouds: clouds ? (ratio[clouds] ?? []) : [],
                    visibility: ratio[visibility] ?? [],
                    stations: Object.fromEntries(
                        stations.map((entity) => [entity, stateSeries(states[entity], this.hass?.states[entity])]),
                    ),
                };
            },
            (error: unknown) => {
                if (this.history?.key !== key) {
                    return;
                }
                this.history = undefined;
                this.retryAt = Date.now() + RETRY_MS;
                // Said once, however many times it is tried again.
                if (!this.historyFailed) {
                    console.warn("aurora-finland-card: couldn't read the night's history", error);
                    this.historyFailed = true;
                }
            },
        );
    }

    /** Adds the sensors' new states to the history read, so the night keeps drawing without reading it again. */
    private followLive(): void {
        const history = this.history;
        if (!history || !this.hass || !this.config) {
            return;
        }
        const add = (points: Point[], value: number | undefined, updated: number | undefined) => {
            if (value !== undefined && updated !== undefined && (points.length === 0 || points[points.length - 1].at < updated)) {
                points.push({ at: updated, value });
            }
        };
        const visibility = this.hass.states[this.config.entity];
        const updated = time(visibility?.last_updated);
        add(history.ratio, number(visibility?.attributes.ratio), updated);
        const last = history.visibility[history.visibility.length - 1];
        if (visibility && updated !== undefined && (!last || last.lu * 1000 < updated)) {
            history.visibility.push({ s: visibility.state, a: visibility.attributes, lu: updated / 1000 });
        }
        for (const [entity, points] of Object.entries(history.stations)) {
            const station = this.hass.states[entity];
            add(points, number(station?.state), time(station?.last_updated));
        }
    }

    // ---- Texts ----

    private clock(at: number): string {
        return formatClock(this.hass, at);
    }

    /** A text in the viewer's language, with `{name}` in it replaced, so a translation can put the value where it reads right. */
    private text(key: string, values?: Record<string, string>): string {
        return fill(translate(languageOf(this.hass), key), values);
    }
}

function fill(text: string, values: Record<string, string> = {}): string {
    return text.replace(/\{(\w+)\}/g, (match, name: string) => values[name] ?? match);
}

function seenOf(level: string, attributes: Record<string, unknown>): Seen {
    return { level, view: String(attributes.view ?? ""), elevation: number(attributes.elevation) };
}

/** The colour class of an activity against the lower limit: at the limit, more likely than not, and from 0.6 a chance. */
function ratioClass(ratio: number): string {
    return ratio >= 1 ? "likely" : ratio >= 0.6 ? "possible" : "unlikely";
}

/**
 * The hours on the axis, every four from noon, and the end. A change of daylight saving time makes the night 19 or 21
 * hours, so an hour is left out where it would come closer than four to the end.
 */
function hoursOf(window: Night): number[] {
    const hours: number[] = [];
    for (let at = window.start; at + 4 * HOUR_MS <= window.end; at += 4 * HOUR_MS) {
        hours.push(at);
    }
    return [...hours, window.end];
}

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

if (!customElements.get("aurora-finland-card")) {
    console.info(
        `%c  AURORA-FINLAND-CARD \n%c  ${CARD_VERSION}    `,
        "color: lightgreen; font-weight: bold; background: black",
        "color: white; font-weight: bold; background: dimgray",
    );

    const registry = window as unknown as { customCards?: CardRegistration[] };
    registry.customCards = registry.customCards ?? [];
    registry.customCards.push({
        type: "aurora-finland-card",
        name: translate(browserLanguage(), "common.name"),
        description: translate(browserLanguage(), "common.description"),
        documentationURL: "https://github.com/jesmak/aurora_finland#card",
        preview: true,
    });
    customElements.define("aurora-finland-card", AuroraFinlandCard);
}

declare global {
    interface HTMLElementTagNameMap {
        "aurora-finland-card": AuroraFinlandCard;
    }
}

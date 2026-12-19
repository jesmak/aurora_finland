import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "../src/aurora-finland-card";
import type { AuroraFinlandCard } from "../src/aurora-finland-card";
import type { HassEntity, HomeAssistant } from "../src/hass";
import type { AuroraCardConfig } from "../src/types";

const VISIBILITY = "sensor.testikyla_visibility";
const CLOUDS = "sensor.testikyla_clouds";
const KP = "sensor.testikyla_kp";
const STATION = "sensor.etela_r_index";
const EVENING = new Date("2026-01-15T20:30:00Z");
const MORNING = new Date("2026-01-16T07:00:00Z");

function entity(entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity {
    return { entity_id, state, attributes, last_changed: "2026-01-15T20:25:00Z", last_updated: "2026-01-15T20:25:00Z" };
}

function hass(visibility: Record<string, unknown> = {}, callWS?: HomeAssistant["callWS"]): HomeAssistant {
    const states = [
        entity(VISIBILITY, "possible", {
            view: "north",
            elevation: 17,
            ratio: 0.7,
            dark: true,
            dark_start: "2026-01-15T14:40:00Z",
            dark_end: "2026-01-16T05:30:00Z",
            next_hour: 40,
            next_hour_level: "very_high",
            latitude: 61,
            longitude: 25,
            ...visibility,
        }),
        entity(CLOUDS, "100", { hours: [{ time: "2026-01-15T20:00:00Z", cloud_coverage: 100 }] }),
        entity(KP, "4.33", { start: "2026-01-15T21:00:00Z", end: "2026-01-16T00:00:00Z" }),
        entity(STATION, "30", { latitude: 60.5, longitude: 24.65, lower_limit: 60 }),
    ];
    const entry = (entity_id: string, device_id: string, translation_key: string) => ({
        entity_id,
        device_id,
        translation_key,
        platform: "aurora_finland",
    });
    return {
        language: "fi",
        locale: { language: "fi", time_zone: "server" },
        config: { time_zone: "Europe/Helsinki" },
        states: Object.fromEntries(states.map((state) => [state.entity_id, state])),
        entities: {
            [VISIBILITY]: entry(VISIBILITY, "place", "visibility"),
            [CLOUDS]: entry(CLOUDS, "place", "clouds_tonight"),
            [KP]: entry(KP, "place", "kp_tonight"),
            [STATION]: entry(STATION, "south", "r_index"),
        },
        devices: { place: { id: "place", name: "Testikylä" }, south: { id: "south", name: "Etelä", via_device_id: "place" } },
        callWS:
            callWS ??
            (vi.fn(async () => ({
                [VISIBILITY]: [
                    { s: "unlikely", a: { ratio: 0.2, view: "not_visible" }, lu: Date.parse("2026-01-15T12:00:00Z") / 1000 },
                    { s: "likely", a: { ratio: 1.4, view: "overhead" }, lu: Date.parse("2026-01-15T18:00:00Z") / 1000 },
                ],
            })) as HomeAssistant["callWS"]),
    };
}

async function draw(config: Record<string, unknown> = {}, home = hass()): Promise<AuroraFinlandCard> {
    const card = document.createElement("aurora-finland-card");
    card.setConfig({ type: "custom:aurora-finland-card", entity: VISIBILITY, show_map: true, ...config });
    card.hass = home;
    document.body.append(card);
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(0);
    await card.updateComplete;
    return card;
}

const text = (card: AuroraFinlandCard, selector: string) =>
    [...card.shadowRoot!.querySelectorAll(selector)].map((part) => part.textContent?.replace(/\s+/g, " ").trim());

const iconOf = (card: AuroraFinlandCard) =>
    (card.shadowRoot!.querySelector(".look-disc ha-icon") as unknown as { icon?: string } | null)?.icon;

beforeEach(() => {
    vi.useFakeTimers({ now: EVENING });
});

afterEach(() => {
    document.body.replaceChildren();
    vi.useRealTimers();
});

describe("what the card says", () => {
    it("has the visibility as a pill and where to look under the title", async () => {
        const card = await draw();
        expect(text(card, ".look-title, .pill, .look-sub")).toEqual([
            "Revontulet",
            "Mahdollista",
            "Pohjoisessa, noin 17° · pimeää klo 7.30 asti",
        ]);
    });

    it("has tonight's figures, with no clearest hour when every one is as cloudy", async () => {
        const card = await draw();
        expect(text(card, ".tile")).toEqual([
            "Pilvet tänä yönä 100 % selkein –",
            "Kp tänä yönä 4,33 klo 23–2",
            "Enintään 1 h sisällä Hyvin korkea",
        ]);
    });

    it("tells the night gone from the coming one in the morning", async () => {
        vi.setSystemTime(MORNING);
        const card = await draw({}, hass({ dark: false, dark_start: "2026-01-16T14:40:00Z", dark_end: "2026-01-17T05:30:00Z" }));
        expect(text(card, ".timeline-head b")).toEqual(["Viime yö"]);
        expect(text(card, ".tile-name")).toEqual(["Pilvet ensi yönä", "Kp ensi yönä", "Enintään 1 h sisällä"]);
    });

    it("keeps a figure's tile without its value", async () => {
        const home = hass({ next_hour_level: null });
        home.states[KP] = entity(KP, "unavailable");
        const card = await draw({}, home);
        expect(text(card, ".tile")).toEqual(["Pilvet tänä yönä 100 % selkein –", "Kp tänä yönä –", "Enintään 1 h sisällä –"]);
    });

    it("leaves out the tile of a sensor the place doesn't have", async () => {
        const home = hass();
        delete home.entities![CLOUDS];
        delete home.entities![KP];
        expect(text(await draw({}, home), ".tile-name")).toEqual(["Enintään 1 h sisällä"]);
    });

    it("names only what is drawn in the legend", async () => {
        const home = hass();
        home.states[KP] = entity(KP, "4.33", { start: "2026-01-16T21:00:00Z", end: "2026-01-17T00:00:00Z" });
        expect(text(await draw({}, home), ".look-legend > span")).toEqual(["aktiivisuus", "pilvet"]);
        const bare = hass({ ratio: null }, (async () => ({})) as HomeAssistant["callWS"]);
        expect(text(await draw({ show_clouds: false }, bare), ".look-legend > span")).toEqual(["Kp-huippu"]);
    });
});

describe("a problem", () => {
    it.each([
        [{ entity: undefined }, "Valitse näkyvyysarvio kortin asetuksista", []],
        [{ entity: "sensor.gone" }, "Näkyvyysarviota ei löydy", ["sensor.gone"]],
        [{ entity: KP }, "Valittu anturi ei ole näkyvyysarvio", [KP]],
        [{}, "Näkyvyysarvio ei ole juuri nyt saatavilla", []],
    ])("with %j says what it is, with the entity's ID only in its popup", async (config, message, ids) => {
        const home = hass();
        home.states[VISIBILITY] = entity(VISIBILITY, "unavailable");
        for (const layout of ["full", "line"]) {
            const card = await draw({ layout, ...config }, home);
            expect(text(card, ".look-message-words")).toEqual([message]);
            expect(text(card, ".look-ids > div")).toEqual(ids);
            expect(text(card, ".look-header, .pill, .tile, .timeline")).toEqual([]);
        }
    });

    it.each([
        [{ title: "Taivas", icon: "mdi:star" }, ["Taivas"], "mdi:star"],
        [{ title: " ", icon: "mdi:star" }, [], "mdi:star"],
        [{ title: "Taivas", icon: "mdi:star", icon_mode: "auto" }, ["Taivas"], undefined],
    ])("with %j has over it only what the settings give the header", async (config, title, icon) => {
        const card = await draw({ ...config, entity: undefined });
        expect(text(card, ".look-title")).toEqual(title);
        expect(iconOf(card)).toBe(icon);
    });
});

it("reads no history without a visibility sensor, and reads it at once when one is chosen", async () => {
    const card = await draw({ entity: undefined });
    card.setConfig({ type: "custom:aurora-finland-card", entity: KP });
    await card.updateComplete;
    expect(card.hass!.callWS).not.toHaveBeenCalled();
    card.setConfig({ type: "custom:aurora-finland-card", entity: VISIBILITY });
    await card.updateComplete;
    expect(card.hass!.callWS).toHaveBeenCalled();
});

describe("a timeline without activity", () => {
    const message = async (callWS: () => Promise<unknown>, config = {}) => {
        const home = hass({ ratio: null }, callWS as HomeAssistant["callWS"]);
        const card = await draw(config, home);
        return [text(card, ".plot .look-message-words"), card.shadowRoot!.querySelectorAll(".limit, .scale").length];
    };

    it("says so in place of the limit once its history is read, and not while it is being read", async () => {
        expect(await message(async () => ({}))).toEqual([["Ei tietoja"], 0]);
        expect(await message(() => new Promise(() => {}))).toEqual([[], 2]);
    });

    it("says that the history couldn't be read", async () => {
        vi.spyOn(console, "warn").mockImplementation(() => {});
        expect(await message(() => Promise.reject(new Error("no recorder")))).toEqual([["Historia ei ole juuri nyt saatavilla"], 0]);
    });
});

describe("the icon", () => {
    it.each([
        [{}, "mdi:aurora"],
        [{ icon: "mdi:star" }, "mdi:star"],
        [{ icon_mode: "custom" }, undefined],
    ])("%j draws %s", async (config, icon) => {
        const card = await draw(config);
        expect(iconOf(card)).toBe(icon);
    });

    it.each(["full", "line"])("has the visibility's colour in the %s layout unless it is switched off", async (layout) => {
        expect((await draw({ layout })).shadowRoot!.querySelector("ha-card.tinted")).not.toBeNull();
        expect((await draw({ layout, icon_color: false })).shadowRoot!.querySelector("ha-card.tinted")).toBeNull();
    });
});

describe("a moment held", () => {
    it("shows the visibility as it was, and Escape lets it go", async () => {
        const card = await draw();
        const plot = card.shadowRoot!.querySelector<HTMLElement>(".plot")!;
        // Noon to eight is 20 hours, so 45 % of the way is nine in the evening.
        plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
        plot.dispatchEvent(new MouseEvent("click", { clientX: 45, bubbles: true }));
        await card.updateComplete;
        expect(text(card, ".pill, .look-sub")).toEqual(["Todennäköistä", "Yläpuolella, katso ylös · tilanne klo 21.00"]);
        expect(text(card, ".timeline-head .cut")).toEqual(["klo 21.00 · aktiivisuus 140 % alarajasta"]);
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        await card.updateComplete;
        expect(text(card, ".pill")).toEqual(["Mahdollista"]);
    });

    it("moves ten minutes at a time with the arrow keys, from now back", async () => {
        const card = await draw();
        const plot = card.shadowRoot!.querySelector<HTMLElement>(".plot")!;
        const press = async (key: string) => {
            plot.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
            await card.updateComplete;
            return text(card, ".timeline-head b")[0];
        };
        expect(await press("ArrowLeft")).toBe("klo 22.20");
        expect(await press("ArrowLeft")).toBe("klo 22.10");
        expect(await press("ArrowRight")).toBe("klo 22.20");
        expect(await press("ArrowRight")).toBe("Tämä yö");
    });

    it("is pointed at by a mouse in the data's five-minute steps, drawn again only when the step changes", async () => {
        const card = await draw();
        const plot = card.shadowRoot!.querySelector<HTMLElement>(".plot")!;
        plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
        const render = vi.spyOn(card as unknown as { render: () => unknown }, "render");
        const point = async (clientX: number) => {
            plot.dispatchEvent(new PointerEvent("pointermove", { clientX, pointerType: "mouse", bubbles: true }));
            await card.updateComplete;
            return text(card, ".look-tip b")[0];
        };
        // 45.1 % of the 20 hours from noon is 21.01, and 45.15 % 21.01 too.
        expect(await point(45.1)).toBe("klo 21.00");
        const renders = render.mock.calls.length;
        expect(await point(45.15)).toBe("klo 21.00");
        expect(render.mock.calls.length).toBe(renders);
        // 21.04 is nearer 21.05.
        expect(await point(45.3)).toBe("klo 21.05");
    });

    it("is let go by a click on the hours to come", async () => {
        const card = await draw();
        const plot = card.shadowRoot!.querySelector<HTMLElement>(".plot")!;
        plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
        const click = async (clientX: number) => {
            plot.dispatchEvent(new MouseEvent("click", { clientX, bubbles: true }));
            await card.updateComplete;
            return text(card, ".timeline-head b")[0];
        };
        expect(await click(45)).toBe("klo 21.00");
        expect(await click(90)).toBe("Tämä yö");
    });

    it("holds a clicked moment in the same five-minute steps as the mouse", async () => {
        const card = await draw();
        const plot = card.shadowRoot!.querySelector<HTMLElement>(".plot")!;
        plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
        // 45.3 % of the 20 hours from noon is 21.04, held as 21.05.
        plot.dispatchEvent(new MouseEvent("click", { clientX: 45.3, bubbles: true }));
        await card.updateComplete;
        expect(text(card, ".timeline-head b")[0]).toBe("klo 21.05");
    });

    it("has no data before the history starts", async () => {
        const card = await draw();
        const plot = card.shadowRoot!.querySelector<HTMLElement>(".plot")!;
        plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
        plot.dispatchEvent(new MouseEvent("click", { clientX: 1, bubbles: true }));
        await card.updateComplete;
        expect(text(card, ".pill")).toEqual(["Ei tietoa"]);
    });

    it("replays the night to its end and back to now, from the map when there is no timeline", async () => {
        const card = await draw({ show_timeline: false });
        card.shadowRoot!.querySelector<HTMLElement>(".map-play")!.click();
        await vi.advanceTimersByTimeAsync(2000);
        await card.updateComplete;
        expect(text(card, ".look-sub")[0]).toContain("tilanne klo");
        await vi.advanceTimersByTimeAsync(3000);
        await card.updateComplete;
        expect(text(card, ".look-sub")[0]).not.toContain("tilanne klo");
    });
});

it("reads the history again a minute after it failed", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const callWS = vi.fn(async () => Promise.reject(new Error("the recorder is starting")));
    await draw({}, hass({}, callWS as HomeAssistant["callWS"]));
    const calls = callWS.mock.calls.length;
    await vi.advanceTimersByTimeAsync(30_000);
    expect(callWS).toHaveBeenCalledTimes(calls);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(callWS).toHaveBeenCalledTimes(2 * calls);
    expect(warn).toHaveBeenCalledTimes(1);
});

it("reads the history again when the card comes back to the page", async () => {
    const card = await draw();
    const callWS = vi.mocked(card.hass!.callWS!);
    const calls = callWS.mock.calls.length;
    card.remove();
    document.body.append(card);
    await card.updateComplete;
    expect(callWS).toHaveBeenCalledTimes(2 * calls);
});

it("isn't drawn again for other entities while a station is unavailable, and draws the station once it is back", async () => {
    const home = hass();
    const station = home.states[STATION];
    home.states[STATION] = entity(STATION, "unavailable");
    const card = await draw({}, home);
    const render = vi.spyOn(card as unknown as { render: () => unknown }, "render");
    card.hass = { ...home, states: { ...home.states, "light.other": entity("light.other", "on") } };
    await card.updateComplete;
    expect(render).not.toHaveBeenCalled();
    expect(card.shadowRoot!.querySelectorAll(".station")).toHaveLength(0);
    card.hass = { ...home, states: { ...home.states, [STATION]: station } };
    await card.updateComplete;
    expect(card.shadowRoot!.querySelectorAll(".station")).toHaveLength(1);
});

it("gives each part's own sensor to a tap", async () => {
    const card = await draw();
    const tapped: string[] = [];
    card.addEventListener("hass-more-info", (event) => tapped.push((event as CustomEvent).detail.entityId));
    card.shadowRoot!.querySelectorAll<HTMLElement>(".pill, .tile").forEach((part) => part.click());
    expect(tapped).toEqual([VISIBILITY, CLOUDS, KP, VISIBILITY]);
});

it("opens the whole card from the line, and closes it when it leaves the page", async () => {
    const card = await draw({ layout: "line" });
    expect(text(card, ".look-line-main, .look-rest-long")).toEqual(["Mahdollista", "Pohjoisessa, 17°"]);
    expect(card.hass!.callWS).not.toHaveBeenCalled();
    card.shadowRoot!.querySelector<HTMLElement>(".look-line")!.click();
    const dialog = card.shadowRoot!.querySelector("dialog")!;
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector("aurora-finland-card")).not.toBeNull();
    card.remove();
    expect(dialog.open).toBe(false);
});

it("refuses the removed options by name", () => {
    const card = document.createElement("aurora-finland-card");
    const config = { type: "custom:aurora-finland-card", entity: VISIBILITY };
    expect(() => card.setConfig({ ...config, height_mode: "max", row_step: "half" })).toThrow("height_mode, row_step");
});

it.each([
    [{ chart_rows: 9 }, "chart_rows"],
    [{ layout: "compact" }, "layout"],
    [{ icon_mode: "none" }, "icon_mode"],
    [{ icon_color: "red" }, "icon_color"],
    [{ icon: 5 }, "mdi:star"],
    [{ height: -1 }, "height"],
])("refuses %j and names the option", (option, name) => {
    const card = document.createElement("aurora-finland-card");
    expect(() => card.setConfig({ type: "custom:aurora-finland-card", entity: VISIBILITY, ...option } as AuroraCardConfig)).toThrow(name);
});

it.each([
    [{}, 7, 12],
    [{ show_map: true }, 8, 12],
    [{ layout: "line" as const }, 1, 6],
])("with %j is held to %i rows and at least %i columns", (option, rows, columns) => {
    const card = document.createElement("aurora-finland-card");
    card.setConfig({ type: "custom:aurora-finland-card", entity: VISIBILITY, ...option });
    expect(card.getGridOptions()).toEqual({ columns: 12, min_columns: columns, max_columns: 12, rows, min_rows: rows, max_rows: rows });
});

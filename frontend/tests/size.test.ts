import { describe, expect, it } from "vitest";

import { heightPx, overviewPx, removedOptions, rowsOf } from "../src/size";

const OFF = { show_map: false, show_sky: false, show_tonight: false, show_timeline: false };

describe("rowsOf", () => {
    it.each([
        [{ show_map: true, show_sky: true, show_tonight: true, show_timeline: true }, 8],
        [{ show_map: true, show_sky: true, show_tonight: true }, 6],
        [{ show_map: true }, 5],
        [{ show_sky: true, show_tonight: true }, 5],
        [{ show_tonight: true }, 3],
        [{ show_sky: true }, 3],
        [{ show_timeline: true }, 4],
        [{}, 2],
    ])("%j takes %i rows", (parts, rows) => {
        expect(rowsOf({ ...OFF, ...parts })).toBe(rows);
    });

    it("grows a row for each row of the chart, and by the height in pixels", () => {
        expect(rowsOf({ show_map: true, chart_rows: 3 })).toBe(10);
        expect(rowsOf({ show_map: true, height: 505 })).toBe(9);
        expect(rowsOf({ layout: "line", height: 505 })).toBe(1);
    });
});

describe("heightPx", () => {
    it("is whole rows, and the height in pixels only outside a sections view and where the parts fit in it", () => {
        expect(heightPx({ show_map: true }, true)).toBe(504);
        expect(heightPx({ show_map: true, height: 510 }, false)).toBe(510);
        expect(heightPx({ show_map: true, height: 510 }, true)).toBe(568);
        expect(heightPx({ show_map: true, height: 100 }, false)).toBe(488);
    });
});

describe("overviewPx", () => {
    it("takes what the rows leave over", () => {
        expect(overviewPx({ show_map: true }, 504)).toBe(294);
    });

    it("stops where the map would leave the figures no room beside it", () => {
        expect(overviewPx({ show_map: true }, 900)).toBe(300);
    });

    it("is nothing without its parts", () => {
        expect(overviewPx(OFF, 120)).toBe(0);
    });
});

it("names the removed options a configuration still has", () => {
    expect(removedOptions({ entity: "sensor.x", row_step: "half", height: 500, height_mode: "max" })).toEqual(["height_mode", "row_step"]);
});

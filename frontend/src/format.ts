/** Times and numbers as the user's Home Assistant writes them. */
import type { HomeAssistant } from "./hass";
import { browserLanguage } from "./localize/localize";

export function languageOf(hass: HomeAssistant | undefined): string {
    return hass?.locale?.language ?? hass?.language ?? browserLanguage();
}

/** The zone the card's times are in, undefined for the browser's own. */
export function zoneOf(hass: HomeAssistant | undefined): string | undefined {
    return hass?.locale?.time_zone === "server" ? hass.config?.time_zone : undefined;
}

/** A formatter is slow to make and the card redraws on every move of the pointer, so each kind is made once. */
const made = new Map<string, Intl.NumberFormat | Intl.DateTimeFormat>();
export function once<T extends Intl.NumberFormat | Intl.DateTimeFormat>(key: string, make: () => T): T {
    const known = made.get(key) ?? make();
    made.set(key, known);
    return known as T;
}

/** The user's choice of clock in their profile. hourCycle rather than hour12: false, which some engines turn into 24.00. */
function cycle(format: string | undefined): { hour12?: boolean; hourCycle?: "h23" } {
    switch (format) {
        case "12":
            return { hour12: true };
        case "24":
            return { hourCycle: "h23" };
        case "system":
            return new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hour12
                ? { hour12: true }
                : { hourCycle: "h23" };
        default:
            return {};
    }
}

function formatTime(hass: HomeAssistant | undefined, at: number, minutes: boolean): string {
    const language = languageOf(hass);
    const zone = zoneOf(hass);
    const format = hass?.locale?.time_format;
    return once(
        `time|${language}|${zone}|${format}|${minutes}`,
        () =>
            new Intl.DateTimeFormat(language, {
                hour: "numeric",
                ...(minutes ? { minute: "2-digit" } : {}),
                ...cycle(format),
                timeZone: zone,
            }),
    ).format(at);
}

/** A time of day, such as 16.31. */
export function formatClock(hass: HomeAssistant | undefined, at: number): string {
    return formatTime(hass, at, true);
}

/** A whole hour, such as 16, or 4 PM. */
export function formatHour(hass: HomeAssistant | undefined, at: number): string {
    return formatTime(hass, at, false);
}

export function formatNumber(hass: HomeAssistant | undefined, value: number, digits: number): string {
    const language = languageOf(hass);
    return once(`number|${language}|${digits}`, () => new Intl.NumberFormat(language, { maximumFractionDigits: digits })).format(value);
}

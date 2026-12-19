/**
 * The card's visual editor, in the order the card is read: the layout, the header, the visibility sensor, the parts and the
 * timeline's own settings. Home Assistant provides ha-form and the selectors.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";

import { visibilitySensors } from "./aurora";
import { Typing, dropdown, helperOf, layoutField, shownField, typedOnly } from "./editor-parts";
import { languageOf } from "./format";
import type { HomeAssistant } from "./hass";
import { translate } from "./localize/localize";
import { CHART_ROWS, DEFAULTS, ICON_MODES, LAYOUTS, PARTS, iconModeOf, shows } from "./types";
import type { AuroraCardConfig } from "./types";

type FormData = Record<string, unknown>;

/** Shown in the form but left out of the configuration. */
const FORM_DEFAULTS: FormData = { ...DEFAULTS, layout: "full", icon_color: true, chart_rows: CHART_ROWS.preferred };

export class AuroraFinlandCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: AuroraCardConfig = { type: "custom:aurora-finland-card", entity: "" };
    private readonly typing = new Typing(this, () => this.send());
    private sensors?: { registry: HomeAssistant["entities"]; list: string[] };

    public setConfig(config: AuroraCardConfig): void {
        this.config = { ...config };
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass) {
            return nothing;
        }
        const shown = PARTS.filter((part) => shows(this.config, part));
        return html`<ha-form
            .hass=${this.hass}
            .data=${{ ...FORM_DEFAULTS, ...this.config, icon_mode: iconModeOf(this.config), shown }}
            .schema=${this.schema(this.hass)}
            .computeLabel=${(entry: { name: string }) => this.text(`editor.${entry.name}`)}
            .computeHelper=${(entry: { name: string }) => helperOf((key) => this.text(key), entry.name, this.text("card.title"))}
            @value-changed=${this.valueChanged}
        ></ha-form>`;
    }

    private schema(hass: HomeAssistant): FormData[] {
        const text = (key: string) => this.text(key);
        const custom = iconModeOf(this.config) === "custom";
        return [
            layoutField(LAYOUTS, text),
            { name: "title", selector: { text: {} } },
            dropdown("icon_mode", ICON_MODES, text),
            ...(custom ? [{ name: "icon", selector: { icon: {} } }] : []),
            ...(custom && !this.config.icon?.trim() ? [] : [{ name: "icon_color", selector: { boolean: {} } }]),
            { name: "entity", required: true, selector: { entity: { include_entities: this.sensorList(hass) } } },
            shownField(PARTS, (part) => this.text(`editor.${part}`)),
            ...(shows(this.config, "show_timeline")
                ? [
                      { name: "chart_rows", selector: { number: { min: CHART_ROWS.least, max: CHART_ROWS.most, step: 1, mode: "box" } } },
                      { name: "show_clouds", selector: { boolean: {} } },
                      { name: "show_kp", selector: { boolean: {} } },
                  ]
                : []),
        ];
    }

    /** The visibility sensors, looked up again only when the entity registry changes, not at every state change. */
    private sensorList(hass: HomeAssistant): string[] {
        if (!this.sensors || this.sensors.registry !== hass.entities) {
            this.sensors = { registry: hass.entities, list: visibilitySensors(hass) };
        }
        return this.sensors.list;
    }

    private valueChanged(event: CustomEvent<{ value: FormData }>): void {
        event.stopPropagation();
        const { shown, ...value } = event.detail.value;
        if (Array.isArray(shown)) {
            for (const part of PARTS) {
                value[part] = shown.includes(part);
            }
        }
        // The form's values with the configuration's keys in their order, so the YAML doesn't reshuffle at every change.
        const order = [...Object.keys(this.config).filter((key) => key in value), ...Object.keys(value)];
        const config = Object.fromEntries(order.map((key) => [key, value[key]])) as AuroraCardConfig;
        // A custom icon left empty is no icon, so the mode is kept whenever it is custom. Auto is the default, and has no icon.
        if (config.icon_mode === "auto") {
            delete config.icon_mode;
            delete config.icon;
        }
        for (const [key, set] of Object.entries(config)) {
            if (set === undefined || set === null || set === "" || set === FORM_DEFAULTS[key]) {
                delete config[key];
            }
        }
        const waits = typedOnly(config, this.config, ["title", "chart_rows"]);
        this.config = config;
        this.typing.changed(waits);
    }

    private send(): void {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
    }

    private text(key: string): string {
        return translate(languageOf(this.hass), key);
    }
}

if (!customElements.get("aurora-finland-card-editor")) {
    customElements.define("aurora-finland-card-editor", AuroraFinlandCardEditor);
}

declare global {
    interface HTMLElementTagNameMap {
        "aurora-finland-card-editor": AuroraFinlandCardEditor;
    }
}

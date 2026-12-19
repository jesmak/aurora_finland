import { afterEach, expect, it } from "vitest";

import "../src/editor";
import type { HomeAssistant } from "../src/hass";

afterEach(() => document.body.replaceChildren());

it.each([
    [{}, true],
    [{ icon_mode: "custom" as const, icon: "mdi:star" }, true],
    [{ icon_mode: "custom" as const }, false],
])("with %j offers the icon's colour: %s", async (config, offered) => {
    const editor = document.createElement("aurora-finland-card-editor");
    editor.setConfig({ type: "custom:aurora-finland-card", entity: "", ...config });
    editor.hass = { states: {}, language: "fi" } as HomeAssistant;
    document.body.append(editor);
    await editor.updateComplete;
    const form = editor.shadowRoot!.querySelector("ha-form") as unknown as { schema: { name: string }[] };
    expect(form.schema.some((field) => field.name === "icon_color")).toBe(offered);
});

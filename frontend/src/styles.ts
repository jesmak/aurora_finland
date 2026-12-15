import { css } from "lit";

import { lookDialog, lookHeader, lookLine, lookPills, lookPlot, lookTip } from "./look";

export const styles = [
    lookHeader,
    lookPills,
    lookPlot,
    lookTip,
    lookLine,
    lookDialog,
    css`
        :host {
            display: block;
            --aurora-unlikely: var(--state-icon-color, #44739e);
            --aurora-possible: var(--warning-color, #ffa600);
            --aurora-likely: var(--success-color, #43a047);
            --aurora-none: var(--disabled-text-color, #888);
            --aurora-sky: color-mix(in srgb, var(--secondary-text-color) 18%, var(--card-background-color, #fff));
        }

        ha-card {
            position: relative;
            /* ha-card's own transition covers every property, so a change in the card's height would slide. */
            transition: none;
            box-sizing: border-box;
            overflow: hidden;
            container: aurora / inline-size;
        }
        ha-card.dark {
            --aurora-sky: color-mix(in srgb, var(--primary-background-color) 60%, black);
        }

        .unlikely {
            --tone: var(--aurora-unlikely);
        }
        .possible {
            --tone: var(--aurora-possible);
        }
        .likely {
            --tone: var(--aurora-likely);
        }
        .none {
            --tone: var(--aurora-none);
        }

        /* The parts' heights and gaps are what size.ts adds up. */
        .card {
            --pad: 16px;
            --look-state: var(--tone);
            box-sizing: border-box;
            height: 100%;
            padding: var(--pad);
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 12px;
        }
        /* A container query measures the card inside its border, so this is a card under 400 px. */
        @container aurora (max-width: 397px) {
            .card {
                --pad: 12px;
            }
            .card .tile {
                padding-inline: 8px;
            }
            .card .tile-value {
                font-size: 22px;
            }
            .card .tile-value.word {
                font-size: 16px;
            }
        }
        .card > * {
            flex: none;
            min-width: 0;
        }

        .cut {
            display: block;
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        button {
            font: inherit;
        }
        [role="button"] {
            cursor: pointer;
            -webkit-touch-callout: none;
            user-select: none;
        }
        .icon-button:focus-visible,
        [role="button"]:focus-visible,
        .plot:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        /* ---- The header ---- */

        .top {
            display: flex;
        }
        .head {
            flex: 1 1 auto;
            min-width: 0;
            height: 46px;
        }
        /* As high as a pill that chooses, as it takes a tap. */
        .pill {
            flex: none;
            padding: 3px 9px;
            border: 1px solid transparent;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            white-space: nowrap;
            background: color-mix(in srgb, var(--tone) 15%, transparent);
        }

        .icon-button {
            flex: none;
            display: grid;
            place-items: center;
            padding: 0;
            border: 0;
            border-radius: 50%;
            background: none;
            color: var(--secondary-text-color);
            cursor: pointer;
            --mdc-icon-size: 20px;
            line-height: 0;
        }
        .close {
            width: 40px;
            height: 40px;
            margin: -4px -8px -4px 4px;
        }

        /* ---- The map, the sky and the tonight figures ---- */

        .overview {
            display: flex;
            align-items: stretch;
            gap: 16px;
        }
        .overview svg {
            display: block;
            flex: none;
        }
        .alone {
            position: relative;
            margin: auto;
        }
        .map {
            position: relative;
            flex: none;
        }
        .side {
            flex: 1 1 0;
            min-width: 0;
            max-width: 173px;
            margin-inline-start: auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }
        .tiles {
            flex: 1 1 0;
            align-self: stretch;
            min-width: 0;
            min-height: 0;
            display: grid;
            gap: 8px;
            grid-auto-rows: minmax(0, 1fr);
        }
        /* Equally wide where every text fits, otherwise the widest takes the room it needs. */
        .tiles.row {
            grid-auto-flow: column;
            grid-auto-columns: minmax(max-content, 1fr);
        }
        .tile {
            box-sizing: border-box;
            min-width: 0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            /* 6 px above and below, so three fit in a column under the sky. */
            padding: 6px 10px;
            border-radius: 12px;
            background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            white-space: nowrap;
        }
        .tile-name,
        .tile-detail {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }
        .tile-line {
            display: flex;
            align-items: baseline;
            gap: 4px;
            line-height: 30px;
        }
        .tile-line .tile-detail {
            margin-inline-start: auto;
        }
        .tile-value {
            flex: none;
            font-size: 24px;
            line-height: 30px;
        }
        .tile-value.word {
            font-size: 18px;
        }

        svg text {
            font-family: inherit;
            font-size: 10.5px;
            fill: var(--secondary-text-color);
            text-anchor: middle;
        }
        .dome {
            fill: var(--aurora-sky);
            stroke: var(--divider-color);
        }
        .ring {
            fill: none;
            stroke: var(--secondary-text-color);
            stroke-dasharray: 2 3;
            opacity: 0.35;
        }
        .zenith {
            fill: var(--secondary-text-color);
        }
        .arc {
            fill: none;
            stroke: var(--tone);
            stroke-width: 7;
            stroke-linecap: round;
            opacity: 0.85;
        }
        .over {
            fill: var(--tone);
        }

        .land {
            fill: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
            stroke: color-mix(in srgb, var(--primary-text-color) 30%, transparent);
            stroke-width: 0.8;
        }
        .station {
            fill: var(--tone);
        }
        .place circle {
            fill: transparent;
            stroke: var(--primary-text-color);
            stroke-width: 1.5;
        }
        .place circle + circle {
            fill: var(--primary-text-color);
            stroke: none;
        }

        /* ---- The timeline ---- */

        .card > .timeline {
            flex: 1 0 auto;
            display: flex;
            flex-direction: column;
        }
        /* 24 px of its own and 8 px of the gap over it, so a button's hover stays off the plot. */
        .timeline-head {
            flex: none;
            display: flex;
            align-items: center;
            gap: 6px;
            height: 32px;
            margin-top: -8px;
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }
        .timeline-head .cut {
            flex: 1 1 auto;
        }
        .timeline-head b {
            font-weight: 500;
            color: var(--primary-text-color);
        }
        .play {
            width: 28px;
            height: 28px;
        }
        .timeline-head .play {
            margin-inline-end: -4px;
        }
        /* The sea south-east of Finland is empty of stations. */
        .map-play {
            position: absolute;
            right: 0;
            bottom: 0;
        }
        .plot {
            flex: 1 1 0;
            min-height: 64px;
            cursor: crosshair;
            /* A finger drawn sideways moves along the night, up and down it still scrolls the page. */
            touch-action: pan-y;
        }
        .plot svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
        }
        .plot line,
        .plot polyline {
            vector-effect: non-scaling-stroke;
        }
        .night {
            fill: var(--aurora-sky);
            opacity: 0.7;
        }
        .cloud {
            fill: var(--primary-text-color);
            opacity: 0.2;
        }
        .cloud.past {
            opacity: 0.1;
        }
        .limit {
            stroke: var(--secondary-text-color);
            stroke-dasharray: 4 3;
        }
        .area {
            fill: var(--aurora-likely);
            opacity: 0.16;
        }
        .activity {
            fill: none;
            stroke: var(--aurora-likely);
            stroke-width: 1.6;
        }
        .now {
            stroke: var(--primary-text-color);
            opacity: 0.6;
        }
        .hover {
            stroke: var(--secondary-text-color);
            opacity: 0.6;
        }
        .cursor {
            stroke: var(--primary-color);
            stroke-width: 1.5;
        }
        .peak {
            position: absolute;
            top: 0;
            height: 3px;
            background: var(--aurora-possible);
        }
        .plot .scale {
            left: 3px;
            transform: translateY(-50%);
        }
        .plot .look-legend {
            top: 6px;
            right: 3px;
        }
        .look-legend i {
            display: inline-block;
            width: 10px;
            height: 3px;
            margin-inline-end: 4px;
            vertical-align: middle;
            background: var(--aurora-likely);
        }
        .look-legend i.clouds {
            width: 8px;
            height: 8px;
            background: var(--secondary-text-color);
            opacity: 0.6;
        }
        .look-legend i.kp {
            background: var(--aurora-possible);
        }
        .axis {
            flex: none;
            position: relative;
            height: 18px;
            font-size: 10.5px;
            line-height: 18px;
            color: var(--secondary-text-color);
        }
        .axis span {
            position: absolute;
            transform: translateX(-50%);
            white-space: nowrap;
        }
        .axis span:first-child {
            transform: none;
        }
        .axis span:last-child {
            transform: translateX(-100%);
        }

        /* Over the pointer, to its right, or to its left on the card's right half so it stays inside the card. */
        .look-tip {
            transform: translate(10px, calc(-100% - 10px));
        }
        .look-tip.left {
            transform: translate(calc(-100% - 10px), calc(-100% - 10px));
        }
        .look-tip b {
            font-weight: 600;
        }

        .message {
            position: absolute;
            inset: 0;
            display: grid;
            place-content: center;
            padding: 12px;
            text-align: center;
            font-size: 13px;
            line-height: 18px;
            color: var(--secondary-text-color);
        }

        /* ---- The line and the whole card over it ---- */

        .look-line {
            --look-state: var(--tone);
        }
        .look-line:focus-visible {
            outline-offset: -2px;
            border-radius: var(--ha-card-border-radius, 12px);
        }
        /* As wide as the card and as high as the window lets it be. */
        .look-dialog {
            padding: 0;
            max-width: none;
            max-height: calc(100dvh - 16px);
            overflow: auto;
        }
        .look-dialog > * {
            flex: none;
            width: 100%;
        }
        /* The dialog is its card's frame. Set on the card, as the dialog's own background reads the same variable. */
        :host([in-dialog]) ha-card {
            --ha-card-border-width: 0;
            --ha-card-box-shadow: none;
            --ha-card-background: transparent;
        }

        @media (hover: hover) {
            .icon-button:hover {
                color: var(--primary-text-color);
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
            .look-line:hover,
            .tile[role="button"]:hover {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
            .pill[role="button"]:hover {
                border-color: var(--secondary-text-color);
            }
        }
    `,
];

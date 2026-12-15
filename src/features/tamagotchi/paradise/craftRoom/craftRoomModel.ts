import {fetchJson} from "../../../../global/functions.ts"
import {createAssetCache} from "../spriteAssets.ts"
import type {Frame} from "./myLabPlayback.mjs"

export const defaultColor = "grey"
export const playbackSpeeds = [0.25, 0.5, 1, 1.5, 2]
export const animationWidth = 136
export const animationHeight = 190
export const animationPlacement = {anchorX: 68, anchorY: 134}

export function restoreSlotChoices(value: unknown): Partial<Record<string, string>> {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {}
    return Object.fromEntries(Object.entries(value).filter(([slot, choice]) =>
        ["head", "face", "body"].includes(slot) && typeof choice === "string"))
}

export type Manifest = {
    toys: string[]
    iconEntries: Record<string, string>
    colors: string[]
    motionVariants: { index: number, potionName: string, icon: string }[]
    previewTickMs: number
}
type Timeline = { variants: { variant: number, frames: Frame[] }[] }

export function optionLabel(value: string) {
    return value.toLowerCase().replaceAll("-", " ").replace(/\b\w/g, letter => letter.toUpperCase())
}

type PackedTimeline = {
    layers: unknown[]
    variants: { variant: number, runs: [number, number[]][] }[]
}

export function decodeTimeline({layers, variants}: PackedTimeline): Timeline {
    return {
        variants: variants.map(({variant, runs}) => {
            const frames: Frame[] = []
            for (const [ticks, indices] of runs) {
                const frame = indices.map(index => layers[index])
                for (let tick = 0; tick < ticks; tick++) frames.push(frame)
            }
            return {variant, frames}
        })
    }
}

export const loadTimeline = createAssetCache(3, async (url, signal) =>
    decodeTimeline(await fetchJson<PackedTimeline>(url, signal)))

export function toyFilename(toy: string, potion: string, color: string, frame?: number) {
    const name = [toy, potion.toLowerCase().replace(/ potion$/, ""), color].join("_")
    return frame === undefined ? name : name + "_" + (frame + 1)
}

export function selectDecor(previous: Partial<Record<string, string>>, slot: string, slug?: string) {
    return {...previous, [slot]: previous[slot] === slug ? undefined : slug}
}

export type DecorManifest = {
    baseFile: string
    canvasSize: [number, number]
    colorOrder: string[]
    drawOrder: string[]
    decor: { name: string, slug: string, slot: string, files: Record<string, string> }[]
}

export function decorLayers(data: DecorManifest, selectedBySlot: Partial<Record<string, string>>,
                            colorBySlot: Partial<Record<string, string>>) {
    const slots = data.drawOrder.filter(slot => slot !== "planet")
    const selectedItems = slots.flatMap(slot => data.decor.filter(entry =>
        entry.slot === slot && entry.slug === selectedBySlot[slot]))
    const colorForSlot = (slot: string) => {
        const color = colorBySlot[slot]
        return color && data.colorOrder.includes(color) ? color : defaultColor
    }
    const paths = [data.baseFile, ...selectedItems.map(entry => entry.files[colorForSlot(entry.slot)])]
    return {slots, selectedItems, colorForSlot, paths}
}

import {TAMA_SPRITE_CELL_SIZE} from "../../tamaConstants.ts"

export function getSpriteScale(width: number, height: number) {
    return Math.max(1, Math.floor(TAMA_SPRITE_CELL_SIZE / Math.max(width, height)))
}

export function clampColumnWidth(width: number, minWidth: number, maxWidth: number) {
    // AG Grid rejects out-of-range requests instead of applying the nearest limit.
    return Math.min(maxWidth, Math.max(minWidth, width))
}

export const paradiseUrl = import.meta.env.BASE_URL + "paradise/"
export const spriteUrl = paradiseUrl + "sprites/"
export const iconUrl = paradiseUrl + "icons/"

export const spriteFolders = new Set(
    Object.keys(import.meta.glob("/public/paradise/sprites/*/body_tama.png"))
        .map(path => path.slice("/public/paradise/sprites/".length, -"/body_tama.png".length))
)
const tamaSprites = new Set(
    Object.keys(import.meta.glob("/public/paradise/sprites/*/sprite_field.png")).map(path => path.slice("/public/".length))
)

export function standaloneSpriteUrl(folder: string) {
    const path = `paradise/sprites/${folder}/sprite_field.png`
    return tamaSprites.has(path) ? import.meta.env.BASE_URL + path : undefined
}

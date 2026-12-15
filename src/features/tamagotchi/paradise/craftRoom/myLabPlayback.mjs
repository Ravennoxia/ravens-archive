import {createAssetCache, loadImage} from "../spriteAssets.ts"
import {fetchJson} from "../../../../global/functions.ts"

export function toySheetPath(name, entry, color) {
    return `${name}/entry-${String(entry).padStart(2, "0")}-${color}.png`
}

const loadWeeptchi = createAssetCache(1, async base => {
    /** @type {Promise<{fieldPoses: import("../poseTypes.ts").TamaPose[]}>} */
    const poses = fetchJson(new URL("weeptchi/poses.json", base).href)
    const [wee, body, eyes, mouth] = await Promise.all([
        poses,
        loadImage(new URL("weeptchi/body_field.png", base).href),
        loadImage(new URL("weeptchi/eyes_field.png", base).href),
        loadImage(new URL("weeptchi/mouth_field.png", base).href)
    ])
    return {wee, char: {body, eyes, mouth}}
})

function draw(ctx, img, f, w, h, x, y) {
    ctx.drawImage(img, f * w, 0, w, h, x, y, w, h)
}

function drawCharacter(ctx, l, wee, char) {
    const pose = wee.fieldPoses[l.fieldPoseIndex]
    // Body center in original My Lab composite is (0,-16) relative to actor.
    draw(ctx, char.body, pose.bodyFrame, 32, 32, -16, -32)
    for (const [k, v] of [["eyes", l.eyesFrame], ["mouth", l.mouthFrame]]) {
        const part = pose[k]
        if (!part || v === 32766) continue
        const f = v === 32767 ? part.frame : v
        if (f < 0 || f >= 14) throw new Error(`Invalid face override ${k}/${f}`)
        draw(ctx, char[k], f, 32, 16, -16 + part.position[0], -32 + part.position[1])
    }
}

export async function createRenderer(base, toy, color, signal) {
    signal?.throwIfAborted()
    const images = {}
    const entries = new Map(toy.spriteEntries.map(entry => [entry.entry, entry]))
    const toySheets = Promise.all(toy.spriteEntries.flatMap(e => {
        const names = e.paletteCount === 10 ? [color] : Array.from({length: e.paletteCount}, (_, i) => `palette-${i}`)
        return names.map(async n => {
            images[`${e.entry}/${n}`] = await loadImage(new URL(toySheetPath(toy.name, e.entry, n), base).href, signal)
        })
    }))
    const [{wee, char}] = await Promise.all([loadWeeptchi(base.href), toySheets])
    signal?.throwIfAborted()

    return (ctx, scene, {anchorX = ctx.canvas.width / 2, anchorY = ctx.canvas.height * 0.72} = {}) => {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
        ctx.imageSmoothingEnabled = false
        for (const l of scene.layers) {
            if (l.alpha <= 0 || l.scale <= 0) continue
            ctx.save()
            // Preserve fixed-point rounding for the raster scale.
            const rasterScale = Math.floor(Math.sqrt(Math.floor(l.scale * l.scale * 65536))) / 256
            ctx.translate(Math.floor(anchorX) + Math.floor(l.x), Math.floor(anchorY) + Math.floor(l.y))
            const flipX = l.flip === 1 || l.flip === 3
            const flipY = l.flip === 2 || l.flip === 3
            ctx.scale(flipX ? -rasterScale : rasterScale, flipY ? -rasterScale : rasterScale)
            ctx.globalAlpha = l.alpha
            if (l.kind === "toy") {
                const e = entries.get(l.entry)
                const n = e.paletteCount === 10 ? color : `palette-${l.palette}`
                draw(ctx, images[`${l.entry}/${n}`], l.frame, e.width, e.height, -e.width / 2 + e.originOffset[0], -e.height / 2 + e.originOffset[1])
            } else {
                drawCharacter(ctx, l, wee, char)
            }
            ctx.restore()
        }
    }
}

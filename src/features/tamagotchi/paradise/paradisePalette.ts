import {useEffect, useRef, useState} from "react"

export type ParadisePalette = { name: string, colors: string[] }

export function recolorFrame(pixels: Uint8ClampedArray, indices: Uint8ClampedArray, colors: string[]) {
    const output = new Uint8ClampedArray(pixels)
    const replacements = colors.slice(0, 8).map(color => Number.parseInt(color.slice(1, 7), 16))
    for (let offset = 0; offset < output.length; offset += 4) {
        const replacement = replacements[indices[offset]]
        if (!output[offset + 3] || !indices[offset + 3] || replacement === undefined) continue
        output[offset] = replacement >>> 16
        output[offset + 1] = (replacement >>> 8) & 255
        output[offset + 2] = replacement & 255
    }
    return output
}

const originalFrames = new Map<string, Promise<{ pixels: ImageData, indices: Uint8ClampedArray }>>()
const coloredFrames = new Map<string, Promise<string>>()
const visibilityCallbacks = new WeakMap<Element, (visible: boolean) => void>()
let tileObserver: IntersectionObserver | undefined

function getCachedFrame<T>(cache: Map<string, Promise<T>>, key: string, limit: number, load: () => Promise<T>) {
    const cached = cache.get(key)
    if (cached !== undefined) {
        cache.delete(key)
        cache.set(key, cached)
        return cached
    }

    const frame = load()
    cache.set(key, frame)
    if (cache.size > limit) {
        const oldest = cache.keys().next()
        if (!oldest.done) cache.delete(oldest.value)
    }
    void frame.catch(() => {
        if (cache.get(key) === frame) cache.delete(key)
    })
    return frame
}

export function useParadiseTileVisibility(enabled: boolean) {
    const tileRef = useRef<HTMLLIElement>(null)
    const [nearViewport, setNearViewport] = useState(false)
    useEffect(() => {
        const tile = tileRef.current
        if (!tile || !enabled || typeof IntersectionObserver === "undefined") return

        const observer = tileObserver ??= new IntersectionObserver(entries => {
            for (const entry of entries) {
                visibilityCallbacks.get(entry.target)?.(entry.isIntersecting)
            }
        }, {rootMargin: "160px 0px"})
        visibilityCallbacks.set(tile, setNearViewport)
        observer.observe(tile)
        return () => {
            observer.unobserve(tile)
            visibilityCallbacks.delete(tile)
            setNearViewport(false)
        }
    }, [enabled])
    return {tileRef, nearViewport: nearViewport || typeof IntersectionObserver === "undefined"}
}

async function loadImage(url: string) {
    const image = new Image()
    image.src = url
    await image.decode()
    return image
}

async function readFrame(url: string, sourceX: number, size: number) {
    const [image, mask] = await Promise.all([loadImage(url), loadImage(url.replace(/\.png$/, "_indices.png"))])
    if (mask.naturalWidth !== image.naturalWidth || mask.naturalHeight !== image.naturalHeight ||
        sourceX + size > image.naturalWidth) {
        throw new Error("Palette mask dimensions do not match the sprite sheet")
    }
    const canvas = document.createElement("canvas")
    canvas.width = size
    canvas.height = mask.naturalHeight
    const context = canvas.getContext("2d", {willReadFrequently: true})
    if (!context) throw new Error("Could not read the Paradise sprite")
    context.drawImage(image, -sourceX, 0)
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.drawImage(mask, -sourceX, 0)
    return {pixels, indices: context.getImageData(0, 0, canvas.width, canvas.height).data}
}

function getColoredFrame(url: string, palette: ParadisePalette, sourceX: number, size: number) {
    const key = JSON.stringify([url, sourceX, size])
    const colorKey = JSON.stringify([key, palette.colors])
    return getCachedFrame(coloredFrames, colorKey, 512, async () => {
        const {pixels, indices} = await getCachedFrame(originalFrames, key, 256, () => readFrame(url, sourceX, size))
        const canvas = document.createElement("canvas")
        canvas.width = pixels.width
        canvas.height = pixels.height
        const context = canvas.getContext("2d")
        if (!context) throw new Error("Could not render the Paradise sprite")
        const frame = context.createImageData(pixels.width, pixels.height)
        frame.data.set(recolorFrame(pixels.data, indices, palette.colors))
        context.putImageData(frame, 0, 0)
        return canvas.toDataURL()
    })
}

export function useParadiseFrame(url: string | undefined, palette: ParadisePalette | undefined, sourceX: number, size: number, enabled: boolean) {
    const [result, setResult] = useState<{
        source: string,
        palette: ParadisePalette,
        sourceX: number,
        size: number,
        image: string
    }>()
    const matches = result?.source === url && result?.palette === palette && result?.sourceX === sourceX && result?.size === size
    useEffect(() => {
        if (!enabled || matches || !url || !palette?.colors.length) return
        let current = true
        void getColoredFrame(url, palette, sourceX, size).then(image => {
            if (current) setResult({source: url, palette, sourceX, size, image})
        }).catch((error: unknown) => {
            if (current) console.warn("Could not load palette indices for", url, error)
        })
        return () => {
            current = false
        }
    }, [url, palette, sourceX, size, enabled, matches])

    return matches && result
        ? {src: result.image, sourceX: 0}
        : {src: url, sourceX}
}

export async function downloadParadiseSprite(
    filename: string,
    layers: { url: string, height: number, x: number, y: number, sourceX?: number, recolor?: boolean }[],
    palette: ParadisePalette | undefined,
    size: number
) {
    const images = await Promise.all(layers.map(async ({url, sourceX = 0, recolor}) => {
        if (recolor && palette?.colors.length) {
            return {image: await loadImage(await getColoredFrame(url, palette, sourceX, size)), sourceX: 0}
        }
        return {image: await loadImage(url), sourceX}
    }))
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = size
    const context = canvas.getContext("2d")
    if (!context) throw new Error("Could not export the Paradise sprite")
    layers.forEach(({height, x, y}, index) => {
        const {image, sourceX} = images[index]
        context.drawImage(image, sourceX, 0, size, height, x, y, size, height)
    })
    const link = document.createElement("a")
    link.download = filename + ".png"
    link.href = canvas.toDataURL("image/png")
    link.click()
}

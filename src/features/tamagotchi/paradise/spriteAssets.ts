// Promote reads and evict the least recently used entry.
function remember<T>(cache: Map<string, Promise<T>>, key: string, limit: number, value: Promise<T>) {
    cache.delete(key)
    cache.set(key, value)
    if (cache.size > limit) {
        const oldest = cache.keys().next()
        if (!oldest.done) cache.delete(oldest.value)
    }
    return value
}

export function getCachedAsset<T>(cache: Map<string, Promise<T>>, key: string, limit: number, load: () => Promise<T>) {
    const cached = cache.get(key)
    if (cached !== undefined) return remember(cache, key, limit, cached)
    const result = load()
    void result.catch(() => {
        if (cache.get(key) === result) cache.delete(key)
    })
    return remember(cache, key, limit, result)
}

export function createAssetCache<T>(limit: number, load: (key: string, signal?: AbortSignal) => Promise<T>) {
    const cache = new Map<string, Promise<T>>()
    return async (key: string, signal?: AbortSignal) => {
        signal?.throwIfAborted()
        // A canceled request must never reject a later caller's load of the same URL.
        if (!signal || cache.has(key)) return getCachedAsset(cache, key, limit, () => load(key))
        const value = await load(key, signal)
        signal.throwIfAborted()
        return remember(cache, key, limit, Promise.resolve(value))
    }
}

async function decodeImage(url: string, signal?: AbortSignal) {
    const image = new Image()
    const abort = () => image.removeAttribute("src")
    signal?.addEventListener("abort", abort, {once: true})
    try {
        image.src = url
        await image.decode()
        return image
    } finally {
        signal?.removeEventListener("abort", abort)
    }
}

const sheets = createAssetCache(64, decodeImage)

export function loadImage(url: string, signal?: AbortSignal) {
    return url.startsWith("data:") ? decodeImage(url, signal) : sheets(url, signal)
}

export function exportCanvas(width: number, height: number, willReadFrequently = false) {
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d", {willReadFrequently})
    if (!context) throw new Error("Could not create an export canvas")
    return {canvas, context}
}

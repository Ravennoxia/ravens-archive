import type {Frame} from "./myLabPlayback.mjs"

const clearCode = 256
const endCode = 257

function indexColors(pixels: Uint8ClampedArray, quantize = false) {
    const palette = new Uint8Array(256 * 3)
    const indices = new Uint8Array(pixels.length / 4)
    const colors = new Map<number, number>()

    for (let offset = 0; offset < pixels.length; offset += 4) {
        // GIF reserves index zero for transparency and cannot store partial alpha.
        if (pixels[offset + 3] < 128) continue
        let red = pixels[offset]
        let green = pixels[offset + 1]
        let blue = pixels[offset + 2]
        if (quantize) {
            // A 6 × 7 × 6 RGB palette leaves room for the transparent index.
            red = Math.round(Math.round(red * 5 / 255) * 255 / 5)
            green = Math.round(Math.round(green * 6 / 255) * 255 / 6)
            blue = Math.round(Math.round(blue * 5 / 255) * 255 / 5)
        }
        const key = (red << 16) | (green << 8) | blue
        let index = colors.get(key)
        if (index === undefined) {
            if (colors.size === 255) return indexColors(pixels, true)
            index = colors.size + 1
            colors.set(key, index)
            palette.set([red, green, blue], index * 3)
        }
        indices[offset / 4] = index
    }
    return {indices, palette}
}

function compressIndices(indices: Uint8Array) {
    const dictionary = new Map<number, number>()
    const bytes: number[] = []
    let nextCode = endCode + 1
    let pending = 0
    let pendingBits = 0

    function write(code: number) {
        pending |= code << pendingBits
        pendingBits += 9
        while (pendingBits >= 8) {
            bytes.push(pending & 255)
            pending >>>= 8
            pendingBits -= 8
        }
    }

    write(clearCode)
    let prefix = indices[0]
    for (let offset = 1; offset < indices.length; offset++) {
        const index = indices[offset]
        const key = prefix * 256 + index
        const code = dictionary.get(key)
        if (code !== undefined) {
            prefix = code
            continue
        }

        write(prefix)
        // Clear before the decoder would need ten-bit codes.
        if (nextCode === 511) {
            write(clearCode)
            dictionary.clear()
            nextCode = endCode + 1
        } else {
            dictionary.set(key, nextCode++)
        }
        prefix = index
    }
    write(prefix)
    write(endCode)
    if (pendingBits) bytes.push(pending)

    const blocks: number[] = [8] // LZW minimum code size for an eight-bit palette.
    for (let start = 0; start < bytes.length; start += 255) {
        const block = bytes.slice(start, start + 255)
        blocks.push(block.length, ...block)
    }
    blocks.push(0)
    return new Uint8Array(blocks)
}

type GifPixelSource = {
    canvas: {width: number, height: number}
    getImageData(x: number, y: number, width: number, height: number): {data: Uint8ClampedArray}
}

export async function encodeGif(
    context: GifPixelSource,
    frames: Frame[],
    tickMs: number,
    renderFrame: (frame: number) => void,
    signal: AbortSignal
) {
    signal.throwIfAborted()
    const {width, height} = context.canvas
    const dimensions = [width & 255, width >>> 8, height & 255, height >>> 8]
    const encoder = new TextEncoder()
    const parts: BlobPart[] = [
        encoder.encode("GIF89a"),
        new Uint8Array([...dimensions, 0xf0, 0, 0, 0, 0, 0, 0, 0, 0]),
        new Uint8Array([0x21, 0xff, 11, ...encoder.encode("NETSCAPE2.0"), 3, 1, 0, 0, 0])
    ]

    // Merge consecutive equal drawing instructions while preserving the original tick boundaries.
    const runs: number[] = []
    frames.forEach((frame, index) => {
        const previous = frames[index - 1]
        // The timeline decoder shares frame and layer objects across repeated ticks.
        if (previous !== frame && (previous?.length !== frame.length ||
            frame.some((layer, i) => layer !== previous[i]))) runs.push(index)
    })

    function encodeFrame(run: number) {
        const frame = runs[run]
        signal.throwIfAborted()
        renderFrame(frame)
        const {indices, palette} = indexColors(context.getImageData(0, 0, width, height).data)
        // Round cumulative time so fractional centiseconds do not drift over a loop.
        const end = runs[run + 1] ?? frames.length
        const delay = Math.round(end * tickMs / 10) - Math.round(frame * tickMs / 10)
        parts.push(
            // Restore the background before the next frame and use index zero as transparent.
            new Uint8Array([0x21, 0xf9, 4, 0x09, delay & 255, delay >>> 8, 0, 0]),
            new Uint8Array([0x2c, 0, 0, 0, 0, ...dimensions, 0x87]),
            palette,
            compressIndices(indices)
        )
    }

    async function encodeBatch(start: number): Promise<void> {
        const end = Math.min(start + 8, runs.length)
        for (let run = start; run < end; run++) encodeFrame(run)
        if (end - start < 8) return

        // Yield to the browser so cancellation can interrupt long exports.
        await new Promise(resolve => setTimeout(resolve, 0))
        signal.throwIfAborted()
        if (end < runs.length) await encodeBatch(end)
    }

    await encodeBatch(0)
    signal.throwIfAborted()
    parts.push(new Uint8Array([0x3b]))
    return new Blob(parts, {type: "image/gif"})
}

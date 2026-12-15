import assert from "node:assert/strict"
import {Buffer} from "node:buffer"
import {readFileSync} from "node:fs"
import test from "node:test"
import {mockBrowser, mockImage} from "../browserMocks.mjs"
import {createPlayback} from "./myLabInterpreter.mjs"
import {createRenderer, toySheetPath} from "../../../src/features/tamagotchi/paradise/craftRoom/myLabPlayback.mjs"

import {
    animationHeight,
    animationPlacement,
    animationWidth,
    decodeTimeline,
    decorLayers,
    defaultColor,
    loadTimeline,
    optionLabel,
    playbackSpeeds,
    restoreSlotChoices,
    selectDecor,
    toyFilename
} from "../../../src/features/tamagotchi/paradise/craftRoom/craftRoomModel.ts"
import {startPlayback} from "../../../src/features/tamagotchi/paradise/craftRoom/playbackClock.ts"
import {encodeGif} from "../../../src/features/tamagotchi/paradise/craftRoom/encodeGif.ts"
import {shouldCopyAsset} from "../../../scripts/build-copy-public-assets.mjs"
import {scriptsByToy, sheetInfo} from "./myLabPlayback.mjs"

const assets = new URL("../../../public/paradise/outside-toys/", import.meta.url)
const readJSON = path => JSON.parse(readFileSync(new URL(path, assets), "utf8"))
const manifest = readJSON("manifest.json")
const {toys} = readJSON("animations.json")
const validationToys = toys.map(toy => ({
    ...toy,
    variants: scriptsByToy[toy.name],
    spriteEntries: toy.spriteEntries.map(sheet => {
        const info = sheetInfo[toy.name].find(item => item.entry === sheet.entry)
        assert.ok(info, toy.name + "/" + sheet.entry)
        return {...sheet, ...info}
    })
}))

function pngSize(url) {
    const bytes = readFileSync(url)
    assert.equal(bytes.readBigUInt64BE(0), 0x89504e470d0a1a0an)
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]
}

test("the 50 precomputed timelines match the supplied playback interpreter", () => {
    assert.equal(manifest.toys.length, 10)
    assert.equal(manifest.colors.length, 10)
    assert.equal(manifest.motionVariants.length, 5)
    assert.deepEqual([...manifest.toys].sort(), toys.map(toy => toy.name).sort())
    for (const toy of validationToys) {
        const {variants} = decodeTimeline(readJSON(`timelines/${toy.name}.json`))
        assert.deepEqual(variants.map(variant => variant.variant).sort(),
            manifest.motionVariants.map(variant => variant.index).sort())
        for (const {variant, frames} of variants) {
            const playback = createPlayback(toy, variant)
            assert.ok(frames.length)
            for (const layers of frames) {
                const expected = playback.step().layers.map(({id, script, z, ...layer}) => layer)
                assert.deepEqual(expected, layers, `${toy.name}/${variant}/${playback.tick}`)
            }
            assert.equal(playback.finished, false, `${toy.name}/${variant} ends before the terminal tick`)
            assert.equal(playback.step().finished, true, `${toy.name}/${variant} ends on the next tick`)
        }
    }
})

test("published craft, fixed and effect sheets retain their dimensions and PNG contents", async () => {
    const expected = {
        "craft-color": "4690baf84301bcf75c455e1e5882d3a45e46db8a223054e66a699d8e31ae0663",
        fixed: "2431a0dea5b23a80adeb419f5ee983eb76dac4e0edefef9c98a0c626a9c45ae9",
        effect: "d81d5cba60ffeec0705ad2927b9ea3ec993cbfcfc9b924f0276ca393359d2d18"
    }
    for (const [mode, digest] of Object.entries(expected)) {
        const sheets = []
        for (const toy of validationToys) {
            for (const sheet of toy.spriteEntries.filter(entry => entry.paletteMode === mode)) {
                const colors = mode === "craft-color" ? manifest.colors :
                    Array.from({length: sheet.paletteCount}, (_, index) => "palette-" + index)
                assert.equal(colors.length, sheet.paletteCount)
                for (const color of colors) {
                    const path = new URL(toySheetPath(toy.name, sheet.entry, color), assets)
                    assert.deepEqual(pngSize(path), [sheet.width * sheet.frameCount, sheet.height])
                    sheets.push(readFileSync(path))
                }
            }
        }
        const bytes = Uint8Array.from(Buffer.concat(sheets))
        const hash = await crypto.subtle.digest("SHA-256", bytes)
        assert.equal(Buffer.from(hash).toString("hex"), digest)
    }
})

test("gallery thumbnails use the published toy sheets", () => {
    for (const name of manifest.toys) {
        const entry = manifest.iconEntries[name]
        for (const color of manifest.colors) {
            const [width, height] = pngSize(new URL(toySheetPath(name, entry, color), assets))
            assert.equal(width, name === "doll" ? 32 : 64, `${name}/${color}`)
            assert.equal(height, 64, `${name}/${color}`)
        }
    }
})

test("the renderer uses the three Weeptchi sheets packaged with the toys", () => {
    const {fieldPoses} = readJSON("weeptchi/poses.json")
    const used = new Set(toys.flatMap(({name}) => readJSON(`timelines/${name}.json`).layers
        .filter(layer => layer.kind === "character").map(layer => layer.fieldPoseIndex)))
    assert.deepEqual(used, new Set(fieldPoses.keys()))
    for (const layer of ["body", "eyes", "mouth"]) {
        const [width, height] = pngSize(new URL(`weeptchi/${layer}_field.png`, assets))
        assert.equal(height, layer === "body" ? 32 : 16)
        assert.equal(width, (layer === "body" ? 24 : 14) * 32)
    }
})

test("the supplied renderer draws every frame of all 500 combinations with valid sheet references", async context => {
    context.mock.method(globalThis, "fetch", async url => new Response(readFileSync(new URL(url))))
    const imageSizes = new Map()
    mockBrowser(context, {
        Image: mockImage((url, image) => {
            if (!imageSizes.has(url)) imageSizes.set(url, pngSize(new URL(url)))
            const [width, height] = imageSizes.get(url)
            assert.ok(width > 0)
            Object.assign(image, {url, width, height})
        })
    })

    let activeFrame
    let saved = 0
    let draws = 0
    let position
    let scale
    const drawingContext = {
        globalAlpha: 1,
        imageSmoothingEnabled: true,
        canvas: {width: animationWidth, height: animationHeight},
        clearRect() {
            draws = 0
        },
        save() {
            saved++
        },
        restore() {
            saved--
        },
        translate(x, y) {
            position = [x, y]
        },
        scale(x, y) {
            scale = [x, y]
        },
        drawImage(image, x, y, width, height, dx, dy, dw, dh) {
            assert.equal(saved, 1, activeFrame)
            assert.equal(this.imageSmoothingEnabled, false, activeFrame)
            assert.ok(x >= 0 && y >= 0 && x + width <= image.width && y + height <= image.height,
                `${activeFrame}: invalid crop in ${image.url}`)
            assert.ok(Number.isFinite(dx) && Number.isFinite(dy), activeFrame)
            assert.equal(dw, width, activeFrame)
            assert.equal(dh, height, activeFrame)
            const horizontal = [dx, dx + dw].map(value => position[0] + value * scale[0])
            const vertical = [dy, dy + dh].map(value => position[1] + value * scale[1])
            assert.ok(horizontal.every(value => value >= 0 && value <= this.canvas.width), activeFrame)
            assert.ok(vertical.every(value => value >= 0 && value <= this.canvas.height), activeFrame)
            draws++
        }
    }

    let combinations = 0
    for (const toy of toys) {
        const {variants} = decodeTimeline(readJSON(`timelines/${toy.name}.json`))
        for (const color of manifest.colors) {
            const render = await createRenderer(assets, toy, color)
            for (const {variant, frames} of variants) {
                let drewSomething = false
                frames.forEach((layers, tick) => {
                    activeFrame = `${toy.name}/${color}/${variant}/${tick}`
                    render(drawingContext, {layers}, animationPlacement)
                    assert.equal(saved, 0, activeFrame)
                    drewSomething ||= draws > 0
                })
                assert.ok(drewSomething, activeFrame)
                combinations++
            }
        }
    }
    assert.equal(combinations, 500)
})

test("gallery order, potions, default color and export filenames", () => {
    assert.deepEqual(manifest.toys, ["pole", "panda-car", "doll", "hot-air-balloon", "fountain",
        "swing", "obstacle-course", "coffee-cup-ride", "ferris-wheel", "waterfall"])
    assert.deepEqual(manifest.colors, ["red", "orange", "yellow", "green", "turquoise", "blue", "purple", "pink", "grey", "white"])
    assert.equal(defaultColor, "grey")
    assert.equal(optionLabel("hot-air-balloon"), "Hot Air Balloon")
    assert.equal(optionLabel("DANCING POTION"), "Dancing Potion")
    assert.deepEqual(manifest.motionVariants.map(entry => entry.index), [3, 2, 0, 1, 4])
    for (const {icon, potionName} of manifest.motionVariants) {
        assert.ok(pngSize(new URL(icon, assets)).every(size => size > 0))
        assert.equal(icon, "potions/" + potionName.split(" ")[0].toLowerCase() + ".png")
    }
    assert.equal(toyFilename("pole", "DANCING POTION", "grey"), "pole_dancing_grey")
    assert.equal(toyFilename("pole", "DANCING POTION", "grey", 0), "pole_dancing_grey_1")
})

test("decor restores one item per slot, layers in ROM order and clears only the requested slot", () => {
    const data = readJSON("../decor/decor.json")
    assert.deepEqual(data.colorOrder, manifest.colors)
    assert.deepEqual(data.drawOrder, ["planet", "head", "face", "body"])
    assert.deepEqual(restoreSlotChoices({head: "hat", face: 7, other: "bad"}), {head: "hat"})
    assert.deepEqual(restoreSlotChoices(null), {})
    const size = path => pngSize(new URL("../decor/" + path, assets))
    assert.deepEqual(size(data.baseFile), data.canvasSize)
    let items = {}
    for (const entry of data.decor) {
        for (const color of manifest.colors) {
            assert.deepEqual(size(entry.files[color]), data.canvasSize)
        }
        items = selectDecor(items, entry.slot, entry.slug)
        assert.equal(items[entry.slot], entry.slug)
    }
    const colors = {body: "red", face: "unavailable", head: "blue"}
    const {paths, slots} = decorLayers(data, items, colors)
    assert.deepEqual(slots, ["head", "face", "body"])
    assert.deepEqual(paths, [data.baseFile, ...slots.map((slot, index) => {
        size(slot + ".png")
        return data.decor.find(entry => entry.slug === items[slot]).files[["blue", "grey", "red"][index]]
    })])
    for (const cleared of [selectDecor(items, "face"), selectDecor(items, "face", items.face)]) {
        assert.deepEqual(decorLayers(data, cleared, colors).paths, [paths[0], paths[1], paths[3]])
    }
})

test("timeline cache reuses a revisited toy and does not retain cancelled requests", async context => {
    const fetch = context.mock.method(globalThis, "fetch", async url => new Response(readFileSync(new URL(url))))
    const load = (name, signal = new AbortController().signal) =>
        loadTimeline(new URL("timelines/" + name + ".json", assets).href, signal)
    await assert.rejects(load("pole", AbortSignal.abort()), {name: "AbortError"})
    const pole = await load("pole")
    await load("doll")
    assert.equal(await load("pole"), pole)
    await load("swing")
    await load("waterfall")
    assert.equal(await load("pole"), pole)
    await load("doll")
    assert.equal(fetch.mock.callCount(), 5)
})

test("playback loops at each speed, seeks, pauses, restarts and cancels pending frames", context => {
    const pending = new Map()
    let id = 0
    globalThis.requestAnimationFrame = draw => {
        pending.set(++id, draw)
        return id
    }
    globalThis.cancelAnimationFrame = key => pending.delete(key)
    context.after(() => {
        delete globalThis.requestAnimationFrame
        delete globalThis.cancelAnimationFrame
    })

    function step(time) {
        assert.equal(pending.size, 1)
        const [key, draw] = pending.entries().next().value
        pending.delete(key)
        draw(time)
    }

    for (const speed of playbackSpeeds) {
        const frames = []
        const draw = frame => {
            frames.push(frame)
            return true
        }
        const tick = manifest.previewTickMs / speed
        const position = {current: 0}
        const playing = startPlayback(position, 4, true, tick, draw)
        step(0)
        step(tick)
        step(4 * tick)
        playing.seek(3)
        assert.equal(pending.size, 0)
        const paused = startPlayback(position, 4, false, tick, draw)
        step(5000)
        assert.equal(pending.size, 0)
        paused.stop()
        const restarted = startPlayback({current: 0}, 4, true, tick, draw)
        step(6000)
        restarted.stop()
        assert.deepEqual(frames, [0, 1, 0, 3, 3, 0])
        assert.equal(pending.size, 0)
    }
})

test("GIF export merges repeats, loops, preserves timing and supports cancellation", async () => {
    const canvas = {
        canvas: {width: 2, height: 1},
        getImageData: () => ({data: Uint8ClampedArray.of(10, 20, 30, 255, 0, 0, 0, 0)})
    }
    const drawn = []
    const gif = await encodeGif(canvas, [[1], [1], [2]], 50, index => drawn.push(index), new AbortController().signal)
    assert.equal(gif.type, "image/gif")
    const bytes = Buffer.from(await gif.arrayBuffer())
    assert.equal(new TextDecoder().decode(bytes.subarray(0, 6)), "GIF89a")
    assert.ok(bytes.includes("NETSCAPE2.0"))
    assert.equal(bytes.at(-1), 0x3b)
    assert.deepEqual(drawn, [0, 2])
    const control = Buffer.from([0x21, 0xf9, 4, 9])
    const first = bytes.indexOf(control)
    const second = bytes.indexOf(control, first + 1)
    assert.equal(bytes.readUInt16LE(first + 4), 10)
    assert.equal(bytes.readUInt16LE(second + 4), 5)
    const controller = new AbortController()
    const frames = Array.from({length: 30}, (_, i) => [i])
    const task = encodeGif(canvas, frames, 50, index => drawn.push(index), controller.signal)
    const count = drawn.length
    controller.abort()
    await assert.rejects(task, {name: "AbortError"})
    assert.equal(drawn.length, count)
    assert.ok(count < frames.length)
})

test("static animation files contain only playback properties and retain every tick", () => {
    const {fieldPoses} = readJSON("weeptchi/poses.json")
    let ticks = 0
    for (const {name, spriteEntries} of toys) {
        for (const sheet of spriteEntries) {
            assert.deepEqual(Object.keys(sheet).sort(), ["entry", "height", "originOffset", "paletteCount", "width"])
        }
        const path = "timelines/" + name + ".json"
        assert.ok(shouldCopyAsset("paradise/outside-toys/" + path))
        const packed = readJSON(path)
        const decoded = decodeTimeline(packed)
        assert.ok(JSON.stringify(packed).length < JSON.stringify(decoded).length)
        for (const layer of packed.layers) {
            const common = ["x", "y", "kind", "flip", "scale", "alpha"]
            const specific = layer.kind === "character"
                ? ["fieldPoseIndex", "eyesFrame", "mouthFrame"] : ["entry", "frame", "palette"]
            assert.deepEqual(Object.keys(layer).sort(), [...common, ...specific].sort())
            if (layer.kind === "character") assert.ok(fieldPoses[layer.fieldPoseIndex])
        }
        for (const {frames} of decoded.variants) ticks += frames.length
    }
    assert.equal(ticks, 7345)
})

test("switching colors and back reuses decoded toy sheets", async context => {
    const decoded = new Map()
    mockBrowser(context, {
        Image: mockImage(src => {
            decoded.set(src, (decoded.get(src) ?? 0) + 1)
        })
    })
    const base = new URL("https://example.test/ravens-archive/paradise/outside-toys/")
    let attempts = 0
    context.mock.method(globalThis, "fetch", async () => {
        if (++attempts === 1) return new Response(null, {status: 503})
        return Response.json(readJSON("weeptchi/poses.json"))
    })
    const toy = toys.find(entry => entry.name === "pole")
    await assert.rejects(createRenderer(base, toy, "grey"), /503/)
    for (const color of ["red", "grey", "red"]) {
        await createRenderer(base, toy, color, new AbortController().signal)
    }
    assert.equal(attempts, 2)
    assert.equal(decoded.get(new URL(toySheetPath("pole", 0, "red"), base).href), 1)
    assert.equal(decoded.get(new URL(toySheetPath("pole", 0, "grey"), base).href), 1)
    assert.ok([...decoded.values()].every(count => count === 1))
    await assert.rejects(createRenderer(base, toy, "pink", AbortSignal.abort()), {name: "AbortError"})
})

// Decode the GIF's local palette and nine-bit LZW stream independently of the encoder.
function decodeFirstFrame(bytes) {
    const descriptor = bytes.indexOf(Buffer.from([0x21, 0xf9, 4])) + 8
    assert.equal(bytes[descriptor], 0x2c)
    const palette = bytes.subarray(descriptor + 10, descriptor + 10 + 768)
    let offset = descriptor + 10 + palette.length
    assert.equal(bytes[offset++], 8)
    const stream = []
    while (bytes[offset]) {
        const length = bytes[offset++]
        stream.push(...bytes.subarray(offset, offset + length))
        offset += length
    }
    const pixels = []
    let table, previous, clears = 0
    for (let bit = 0; bit + 9 <= stream.length * 8; bit += 9) {
        const byte = bit >> 3
        const code = ((stream[byte] | stream[byte + 1] << 8) >> (bit % 8)) & 511
        if (code === 256) {
            clears++
            table = Array.from({length: 258}, (_, index) => [index])
            previous = undefined
            continue
        }
        if (code === 257) return {pixels, clears}
        assert.ok(code <= table.length)
        const sequence = table[code] ?? [...previous, previous[0]]
        if (previous) table.push([...previous, sequence[0]])
        for (const index of sequence) {
            pixels.push(...palette.subarray(index * 3, index * 3 + 3), index ? 255 : 0)
        }
        previous = sequence
    }
    assert.fail("Missing GIF end code")
}

test("GIF pixels round trip through dictionary clears, quantization and transparency", async () => {
    for (const quantize of [false, true]) {
        const pixels = []
        const expected = []
        for (let i = 0; i < 4096; i++) {
            const rgb = quantize ? [i % 256, i >> 4, (i * 43) % 256] : [i % 211, 7, 3]
            const transparent = i % 31 === 0
            pixels.push(...rgb, transparent ? 0 : 255)
            const color = rgb.map((value, channel) => {
                const levels = channel === 1 ? 6 : 5
                return quantize ? Math.round(Math.round(value * levels / 255) * 255 / levels) : value
            })
            expected.push(...(transparent ? [0, 0, 0, 0] : [...color, 255]))
        }
        const canvas = {canvas: {width: 64, height: 64}, getImageData: () => ({data: Uint8ClampedArray.from(pixels)})}
        const blob = await encodeGif(canvas, [[1]], 50, () => {
        }, new AbortController().signal)
        const {pixels: decoded, clears} = decodeFirstFrame(Buffer.from(await blob.arrayBuffer()))
        assert.ok(clears > 1)
        assert.deepEqual(decoded, expected)
    }
})

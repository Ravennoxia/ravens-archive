import assert from "node:assert/strict"
import {flushReact, hookRoot, mockBrowser, mockImage} from "../browserMocks.mjs"
import {readFileSync} from "node:fs"
import {test} from "node:test"
import {useSpriteFrames} from "../../../src/features/tamagotchi/paradise/onlineLab/useSpriteFrames.ts"
import {PARADISE_FIELDS, PARADISE_STAGE_FILTER_OPTIONS as stages} from "../../../src/features/tamagotchi/tamaConstants.ts"
import {
    fieldPoseCount,
    filterParadiseCharacters,
    getFaceFrameOptions,
    getFieldGroups,
    getInspection,
    getPoseLayers,
    getPoseSprite,
    getSelectedDevice,
    getSpriteFolder,
    poseCount,
    restoreFaceFrames,
    restoreInspection,
    restoreOptions,
    restorePose,
    restoreSelection,
    sameInspection
} from "../../../src/features/tamagotchi/paradise/onlineLab/onlineLabModel.ts"
import {
    downloadParadiseSprite,
    recolorFrame,
    useParadiseFrame,
    useParadiseTileVisibility
} from "../../../src/features/tamagotchi/paradise/onlineLab/onlineLabPalette.ts"

const root = new URL("../../../public/paradise/", import.meta.url)
const readJson = name => JSON.parse(readFileSync(new URL(name, root), "utf8"))
/** @typedef {import("../../../src/features/tamagotchi/paradise/onlineLab/onlineLabModel.ts").ParadiseCharacter} ParadiseCharacter */
/** @type {ParadiseCharacter[]} */
const characters = readJson("tamagotchi.json")
const palettes = readJson("palettes.json")
const spriteFolders = new Set(characters.map(getSpriteFolder))
const spriteUrl = "/paradise/sprites/"
/** @type {Array<{kind: "tama" | "field", size: number, count: number}>} */
const spriteFormats = [
    {kind: "tama", size: 64, count: poseCount},
    {kind: "field", size: 32, count: fieldPoseCount}
]

/**
 * @param {string} name
 * @param {Record<string, number>} [field]
 * @param {Partial<ParadiseCharacter>} [overrides]
 * @returns {ParadiseCharacter}
 */
function characterFixture(name, field = {}, overrides = {}) {
    return {
        name, field, stage: stages.adult, myLab: false, secret: false,
        tamaPoses: [], fieldPoses: [],
        ...overrides
    }
}

test("saved Tama and field poses accept only their own integer ranges", () => {
    assert.equal(restorePose(poseCount), poseCount)
    assert.equal(restorePose(fieldPoseCount), 1)
    assert.equal(restorePose(fieldPoseCount, fieldPoseCount), fieldPoseCount)
    for (const invalid of [0, -1, 1.5, 25, "2", null, undefined, {}, NaN, Infinity]) {
        assert.equal(restorePose(invalid, fieldPoseCount), 1)
    }
})

test("saved filters discard unknown values and preserve a deliberate empty selection", () => {
    assert.deepEqual(restoreOptions(["Sky", "Sky", null, "Unknown", "Land"], PARADISE_FIELDS, ["Water"]), ["Sky", "Land"])
    assert.deepEqual(restoreOptions([], PARADISE_FIELDS, ["Water"]), [])
    assert.deepEqual(restoreOptions({}, PARADISE_FIELDS, ["Water"]), ["Water"])
})

test("saved character selections and inspections validate the body or sprite", () => {
    const [eyes, tama] = spriteFolders
    assert.deepEqual(restoreSelection({eyes}, spriteFolders), {eyes})
    assert.deepEqual(restoreSelection({tama}, spriteFolders), {tama})
    assert.equal(restoreSelection({eyes: "missing"}, spriteFolders), undefined)
    assert.deepEqual(restoreInspection({body: tama, field: "Land", eyeFolder: eyes, pose: 9}, spriteFolders),
        {body: tama, field: "Land", eyeFolder: eyes})
    assert.equal(restoreInspection({body: tama}, spriteFolders), undefined)
})

test("device presets require exactly their fields regardless of selection order", () => {
    assert.equal(getSelectedDevice(["Tama", "Cosmic", "Paradise"]), "Neon Planets")
    assert.equal(getSelectedDevice(["Forest", "Land", "Water"]), "Jade Forest")
    assert.equal(getSelectedDevice(["Ice", "Tropical", "Forest"]), "Tropics / Glacier")
    assert.equal(getSelectedDevice(["Cosmic", "Paradise"]), undefined)
})

test("main grid groups duplicates and sorts field rows and members independently", () => {
    const first = characterFixture("First", {land: 1, paradise: 3})
    const second = characterFixture("Second", {land: 2, forest: 4, tropical: 3})
    const third = characterFixture("Third")
    const entries = [second, first, third]
    const groups = fields => getFieldGroups(entries, fields, false).map(group => [group.field, group.characters])
    assert.deepEqual(groups(PARADISE_FIELDS), [
        ["Land", [first, second]], ["Forest", [second]], ["Tropical", [second]], ["Paradise", [first]], ["No field", [third]]
    ])
    assert.deepEqual(groups(["Paradise"]), [["Paradise", [first]], ["No field", [second, third]]])
    assert.deepEqual(getFieldGroups(entries, PARADISE_FIELDS, true).flatMap(group => group.characters), [first, second, third])
    assert.deepEqual(entries, [second, first, third])
})

test("Eyes stays adult-only and the Tama picker honors stage and My Lab rules", () => {
    /** @type {ParadiseCharacter["tamaPoses"]} */
    const tamaPoses = [{bodyFrame: 0, eyes: {frame: 0, position: [0, 0]}, mouth: null}]
    const adult = characterFixture("Adult", {land: 1}, {tamaPoses})
    const secret = characterFixture("Secret", {land: 2}, {tamaPoses, secret: true})
    const lab = characterFixture("Lab", {land: 3}, {tamaPoses, myLab: true})
    const kid = characterFixture("Kid", {cosmic: 1}, {tamaPoses, stage: stages.kid})
    const bb = characterFixture("BBMarutchi", {land: 4}, {tamaPoses, stage: stages.baby})
    const entries = [adult, secret, lab, kid, bb]
    const available = new Set(entries.map(getSpriteFolder))
    const filtered = filterParadiseCharacters(entries, available, ["Land"], [stages.adult], false, false)
    assert.deepEqual(filtered.visibleCharacters, [adult])
    assert.deepEqual(filtered.eyeCharacters, [adult, secret])
    assert.deepEqual(filtered.tamaChoices, [adult])
    const neon = filterParadiseCharacters(entries, available, ["Cosmic", "Paradise", "Tama"],
        [stages.adult, stages.secret, stages.kid], true, true)
    assert.deepEqual(neon.visibleCharacters, [kid])
    assert.deepEqual(neon.tamaChoices, [adult, secret, lab, kid])
    assert.deepEqual(neon.eyeCharacters, [adult, secret, lab])
    assert.deepEqual(filterParadiseCharacters(entries, available, ["Land"], [stages.bbmarutchi], false, false).tamaChoices, [bb])
})

test("comparison tiles carry the selected body and the eye donor into inspection", () => {
    const donor = characterFixture("Eye Donor", {water: 1})
    const body = characterFixture("Body", {land: 2, paradise: 3})
    const palette = palettes[1]
    const detail = getInspection(donor, "Water", 4, body, undefined, palette)
    assert.deepEqual(detail, {body, field: "Land, Paradise", pose: 4, eyeFolder: "eye-donor", palette})
    assert.ok(sameInspection(detail, {...detail}))
    assert.equal(sameInspection(detail, {...detail, pose: 5}), false)
    assert.equal(sameInspection(detail, {...detail, eyeFolder: undefined}), false)
    assert.equal(sameInspection(undefined, detail), false)
})

test("Tama and field previews use matching layer positions, offsets, and eye donor assets", () => {
    const body = characters.find(character => character.tamaPoses[1].eyes && character.fieldPoses[1].mouth)
    assert.ok(body)
    for (const {kind, size} of spriteFormats) {
        const sprite = getPoseSprite(body, kind, 2, spriteUrl, "eye-donor")
        const pose = body[kind + "Poses"][1]
        assert.equal(sprite.size, size)
        assert.equal(sprite.body.url, spriteUrl + getSpriteFolder(body) + `/body_${kind}.png`)
        assert.equal(sprite.body.sourceX, pose.bodyFrame * size)
        assert.equal(sprite.body.recolor, true)
        for (const layer of ["mouth", "eyes"]) {
            if (!pose[layer]) {
                assert.equal(sprite[layer], null)
                continue
            }
            assert.deepEqual([sprite[layer].x, sprite[layer].y], pose[layer].position)
            assert.equal(sprite[layer].height, size / 2)
            assert.equal(sprite[layer].sourceX, pose[layer].frame * size)
            assert.equal(sprite[layer].recolor, layer === "mouth")
        }
        if (sprite.eyes) assert.equal(sprite.eyes.url, spriteUrl + `eye-donor/eyes_${kind}.png`)
    }
})

test("recoloring follows indices independently and preserves transparency, fixed RGB, and source data", () => {
    const original = Uint8ClampedArray.from([
        9, 9, 9, 255, 9, 9, 9, 128, 9, 9, 9, 255, 9, 9, 9, 0, 9, 9, 9, 255
    ])
    const indices = Uint8ClampedArray.from([0, 0, 0, 255, 7, 0, 0, 255, 8, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 0])
    const colors = ["#010203", "#000000", "#000000", "#000000", "#000000", "#000000", "#000000", "#aabbcc", "#ffffff"]
    const before = original.slice()
    const expected = Uint8ClampedArray.from([
        1, 2, 3, 255, 170, 187, 204, 128, 9, 9, 9, 255, 9, 9, 9, 0, 9, 9, 9, 255
    ])
    assert.deepEqual(recolorFrame(original, indices, colors), expected)
    assert.deepEqual(recolorFrame(original, indices, []), before)
    for (const palette of palettes) recolorFrame(original, indices, palette.colors)
    assert.deepEqual(recolorFrame(original, indices, colors), expected)
    assert.deepEqual(original, before)
})

test("Download facial frames keep body anchors and survive poses that hide those layers", () => {
    const body = characterFixture("Test", {}, {
        tamaPoses: [
            {
                bodyFrame: 0, eyes: {frame: 0, position: [1, 4]},
                mouth: {frame: 2, position: [2, 8]}
            },
            {bodyFrame: 1, eyes: null, mouth: null},
            {
                bodyFrame: 2, eyes: {frame: 12, position: [3, 5]},
                mouth: {frame: 5, position: [4, 9]}
            }
        ]
    })
    const saved = restoreFaceFrames({eyes: 3, mouth: 5})
    assert.deepEqual(getFaceFrameOptions("tama", "eyes", body.tamaPoses[0].eyes),
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    assert.deepEqual(getFaceFrameOptions("tama", "eyes", body.tamaPoses[1].eyes), [])
    const sprite = pose => getPoseSprite(body, "tama", pose, spriteUrl, undefined, saved)
    assert.deepEqual([sprite(1).eyes.sourceX, sprite(1).eyes.x, sprite(1).eyes.y], [192, 1, 4])
    assert.deepEqual([sprite(1).mouth.sourceX, sprite(1).mouth.x, sprite(1).mouth.y], [320, 2, 8])
    assert.equal(sprite(2).eyes, null)
    assert.equal(sprite(2).mouth, null)
    assert.equal(sprite(3).eyes.frame, 15)
    assert.equal(sprite(3).mouth.frame, 5)
    assert.deepEqual(saved, {eyes: 3, mouth: 5})
    const initialDownload = getPoseSprite(body, "tama", 3, spriteUrl, undefined, {})
    assert.deepEqual([initialDownload.eyes.frame, initialDownload.mouth.frame], [12, 5])
    const restored = restoreFaceFrames({eyes: 0, mouth: 2})
    const poseSpecific = getPoseSprite(body, "tama", 3, spriteUrl, undefined, restored)
    assert.deepEqual([poseSpecific.eyes.frame, poseSpecific.mouth.frame], [12, 2])
    assert.equal(getPoseSprite(body, "tama", 1, spriteUrl, undefined, {eyes: 12}).eyes.frame, 0)
    assert.equal(getPoseSprite(body, "tama", 1, spriteUrl, undefined, {eyes: 11}).eyes.frame, 11)
    const fixedEyes = getPoseSprite(body, "tama", 1, spriteUrl, undefined, {eyes: 3})
    assert.deepEqual([fixedEyes.eyes.frame, fixedEyes.mouth.frame], [3, 2])
    const settingsPose = getPoseSprite(body, "tama", 3, spriteUrl)
    assert.deepEqual([settingsPose.eyes.frame, settingsPose.mouth.frame], [12, 5])
    assert.equal(getPoseSprite(body, "tama", 1, spriteUrl, undefined, {eyes: 21}).eyes.frame, 0)
    assert.deepEqual(restoreFaceFrames({eyes: -1, mouth: "5"}), {eyes: undefined, mouth: undefined})
})

test("every shipped palette has valid replacement colors", () => {
    assert.equal(palettes.filter(palette => palette.colors.length === 0).length, 1)
    assert.equal(new Set(palettes.map(palette => palette.name)).size, palettes.length)
    for (const palette of palettes.filter(palette => palette.colors.length)) {
        assert.ok(palette.colors.length >= 8, palette.name)
        for (const color of palette.colors.slice(0, 8)) assert.match(color, /^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i, palette.name)
    }
})

function pngSize(path) {
    const bytes = readFileSync(new URL(path, root))
    assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", path)
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]
}

for (const {kind, size, count} of spriteFormats) {
    test(`all ${kind} poses reference valid sprite frames and matching PNG masks`, () => {
        assert.equal(spriteFolders.size, characters.length)
        let minimumEyeFrames = Infinity
        let maximumReferencedEye = -1
        for (const character of characters) {
            const folder = "sprites/" + getSpriteFolder(character) + "/"
            const poses = character[kind + "Poses"]
            assert.equal(poses.length, count, character.name)
            assert.deepEqual(pngSize(folder + "sprite_" + kind + ".png"), [size, size])
            for (const layer of ["body", "mouth", "eyes"]) {
                const file = folder + layer + "_" + kind
                const [width, height] = pngSize(file + ".png")
                assert.equal(height, layer === "body" ? size : size / 2, file)
                assert.ok(width >= size && width % size === 0, file)
                if (layer !== "eyes") assert.deepEqual(pngSize(file + "_indices.png"), [width, height])
                else minimumEyeFrames = Math.min(minimumEyeFrames, width / size)
                for (const pose of poses) {
                    if (layer !== "body" && pose[layer] === null) continue
                    const frame = layer === "body" ? pose.bodyFrame : pose[layer].frame
                    assert.ok(Number.isInteger(frame) && frame >= 0 && frame < width / size, file + " frame " + frame)
                    if (layer === "eyes") maximumReferencedEye = Math.max(maximumReferencedEye, frame)
                    if (layer !== "body") {
                        assert.equal(pose[layer].position.length, 2, file)
                        assert.ok(pose[layer].position.every(Number.isInteger), file)
                    }
                }
            }
        }
        assert.ok(maximumReferencedEye < minimumEyeFrames, "Any eye donor must support each referenced eye frame")
    })
}

test("PNG export draws layers in order with the original frame offsets and native dimensions", async context => {
    const calls = []
    const canvas = {
        width: 0, height: 0,
        getContext: () => ({drawImage: (image, ...args) => calls.push([image.src, ...args])}),
        toDataURL: type => "data:" + type
    }
    let downloadClicks = 0
    const link = {
        click: () => {
            downloadClicks++
        }
    }
    mockBrowser(context, {
        document: {createElement: name => name === "canvas" ? canvas : link},
        Image: mockImage()
    })
    await downloadParadiseSprite("body_original_eyes_field", getPoseLayers({
        body: {url: "body_field.png", height: 32, x: 0, y: 0, sourceX: 64, recolor: true},
        mouth: {url: "mouth_field.png", height: 16, x: -1, y: 7, sourceX: 32, recolor: true},
        eyes: {url: "eyes_field.png", height: 16, x: 1, y: 5, sourceX: 0, recolor: false}
    }), undefined, 32)
    assert.deepEqual([canvas.width, canvas.height], [32, 32])
    assert.deepEqual(calls, [
        ["body_field.png", 64, 0, 32, 32, 0, 0, 32, 32],
        ["eyes_field.png", 0, 0, 32, 16, 1, 5, 32, 16],
        ["mouth_field.png", 32, 0, 32, 16, -1, 7, 32, 16]
    ])
    assert.equal(link.download, "body_original_eyes_field.png")
    assert.equal(link.href, "data:image/png")
    assert.equal(downloadClicks, 1)
})

test("recolored exports crop the requested frame and reuse original pixels across palette changes", async context => {
    const decoded = []
    const draws = []
    const colors = []
    mockBrowser(context, {
        Image: mockImage(src => {
            decoded.push(src)
        }),
        document: {
            createElement: name => {
                if (name === "a") return {
                    click() {
                    }
                }
                let source = ""
                return {
                    getContext: () => ({
                        drawImage: (image, ...args) => {
                            source = image.src
                            draws.push([source, ...args])
                        },
                        clearRect() {
                        },
                        getImageData: () => ({
                            width: 32, height: 32,
                            data: Uint8ClampedArray.from(source.endsWith("_indices.png") ? [0, 0, 0, 255] : [1, 2, 3, 255])
                        }),
                        createImageData: () => ({data: new Uint8ClampedArray(4)}),
                        putImageData: frame => colors.push([...frame.data])
                    }),
                    toDataURL: () => "data:image/png"
                }
            }
        }
    })
    const layers = [{url: "cache-test/layer.png", height: 32, x: 0, y: 0, sourceX: 64, recolor: true}]
    const first = {name: "First", colors: ["#abcdef"]}
    const second = {name: "Second", colors: ["#112233"]}
    for (const palette of [first, second, first]) {
        await downloadParadiseSprite("cache-test", layers, palette, 32)
    }
    assert.deepEqual(decoded.filter(url => !url.startsWith("data:")), [
        "cache-test/layer.png", "cache-test/layer_indices.png"
    ])
    assert.deepEqual(draws.slice(0, 3), [
        ["cache-test/layer.png", -64, 0],
        ["cache-test/layer_indices.png", -64, 0],
        ["data:image/png", 0, 0, 32, 32, 0, 0, 32, 32]
    ])
    assert.deepEqual(colors, [[171, 205, 239, 255], [17, 34, 51, 255]])
})

test("all front and side expression overrides map independently and survive hidden poses", () => {
    /** @type {Array<["tama" | "field", "eyes" | "mouth", number[], number[]]>} */
    const mappings = [
        ["tama", "eyes", [13, 14, 15, 16, 20, 18, 19, 20, 13, 14, 17, 15], [1, 2, 3, 4, 11, 6, 7, 8]],
        ["tama", "mouth", [11, 12, 13, 14, 15, 16, 17, 18, 11, 12], [1, 2, 3, 4, 5, 6, 7, 8]],
        ["field", "eyes", [7, 8, 9, 10, 13, 14], [1, 2, 3, 4, 5, 1, 5, 6]],
        ["field", "mouth", [8, 9, 10, 11, 12, 13, 14], [1, 2, 3, 4, 5, 6, 7]]
    ]
    for (const [kind, layer, front, side] of mappings) {
        /**
         * @param {number} frame
         * @returns {ParadiseCharacter["tamaPoses"][number]}
         */
        function pose(frame) {
            const part = {frame, position: /** @type {[number, number]} */ ([3, 5])}
            if (layer === "eyes") return {bodyFrame: 0, eyes: part, mouth: null}
            return {bodyFrame: 0, eyes: null, mouth: part}
        }
        const poses = [pose(0), pose(front.length), {bodyFrame: 0, eyes: null, mouth: null}]
        const character = characterFixture("Mapped", {}, kind === "tama" ? {tamaPoses: poses} : {fieldPoses: poses})
        const resolve = (number, override, donor = undefined) =>
            getPoseSprite(character, kind, number, spriteUrl, donor, override)[layer]
        for (const [orientation, group] of [front, side].entries()) {
            const offset = orientation === 0 ? 0 : front.length
            const number = orientation + 1
            const options = getFaceFrameOptions(kind, layer, poses[number - 1][layer])
            assert.deepEqual(options, group.map((_, index) => index + offset))
            for (const [index, mapped] of group.entries()) {
                const frame = offset + index
                const override = Object.freeze({[layer]: frame})
                assert.equal(resolve(number, override).frame, frame)
                assert.equal(resolve(3, override), null)
                const other = resolve(3 - number, override, "donor")
                assert.deepEqual([other.frame, other.x, other.y], [mapped - 1, 3, 5])
                assert.equal(resolve(number, override, "donor").frame, frame)
                assert.equal(resolve(number, {}).frame, offset)
            }
        }
    }
})

test("saved settings restore explicit frame zero and persist resets", async context => {
    const storage = new Map()
    mockBrowser(context, {
        localStorage: {
            getItem: key => storage.get(key) ?? null,
            setItem: (key, value) => storage.set(key, value)
        }
    })
    const mount = () => hookRoot(context, () => ({
        tama: useSpriteFrames("tama"), field: useSpriteFrames("field")
    }))
    const initial = mount()
    await initial.render()
    for (const frames of Object.values(initial.value)) {
        assert.equal(frames.pose, 1)
        assert.deepEqual(frames.faceFrames, {})
    }
    await flushReact(async () => {
        initial.value.tama.onPoseChange(4)
        initial.value.tama.setFaceFrames({eyes: 0, mouth: 4})
        initial.value.field.onPoseChange(24)
    })
    await initial.unmount()
    const restored = mount()
    await restored.render()
    const {tama, field} = restored.value
    assert.deepEqual(tama.faceFrames, {eyes: 0, mouth: 4})
    assert.equal(tama.pose, 4)
    assert.equal(field.pose, 24)
    assert.equal(field.faceFrames.eyes, undefined)
    await flushReact(async () => tama.setFaceFrames({}))
    assert.equal(storage.get("paradise.downloadFace"), "{}")
    assert.equal(restored.value.tama.pose, 4)
    await restored.unmount()
})

test("viewport observation defers palette loading and recovers after a missing mask", async context => {
    const tile = /** @type {HTMLLIElement} */ ({})
    let notify, loads = 0
    const observed = []
    const unobserved = []
    const observe = target => observed.push(target)
    const unobserve = target => unobserved.push(target)
    const warnings = context.mock.method(console, "warn", () => {
    })
    mockBrowser(context, {
        IntersectionObserver: class {
            constructor(callback) {
                notify = visible => callback([{target: tile, isIntersecting: visible}])
                Object.assign(this, {observe, unobserve})
            }
        },
        Image: mockImage(src => {
            loads++
            if (src.endsWith("_indices.png") && loads === 2) throw Error("missing")
        }),
        document: {
            createElement: () => ({
                getContext: () => ({
                    drawImage() {
                    }, clearRect() {
                    }, putImageData() {
                    },
                    getImageData: () => ({width: 32, height: 32, data: Uint8ClampedArray.of(0, 0, 0, 255)}),
                    createImageData: () => ({data: new Uint8ClampedArray(4)})
                }),
                toDataURL: () => "data:image/png,recolored"
            })
        }
    })
    const palette = {name: "Test", colors: ["#abcdef"]}
    const hook = hookRoot(context, () => {
        const {tileRef, nearViewport} = useParadiseTileVisibility(true)
        tileRef.current = tile
        return useParadiseFrame("lazy/body.png", palette, 32, 32, nearViewport)
    })
    await hook.render()
    assert.deepEqual(observed, [tile])
    assert.equal(loads, 0)
    await flushReact(async () => notify(true))
    assert.equal(warnings.mock.callCount(), 1)
    assert.deepEqual(hook.value, {src: "lazy/body.png", sourceX: 32})
    await flushReact(async () => notify(false))
    await flushReact(async () => notify(true))
    assert.deepEqual(hook.value, {src: "data:image/png,recolored", sourceX: 0})
    assert.equal(loads, 3)
    await hook.unmount()
    assert.deepEqual(unobserved, [tile])
})

test("invalid palette mask sizes fail before drawing or saving", async context => {
    mockBrowser(context, {
        Image: mockImage((src, image) => {
            Object.assign(image, {naturalWidth: src.endsWith("_indices.png") ? 32 : 64})
        })
    })
    const layer = {url: "invalid/body.png", x: 0, y: 0, height: 32, recolor: true}
    await assert.rejects(downloadParadiseSprite("invalid", [layer], palettes.find(p => p.colors.length), 32),
        /Palette mask dimensions/)
})

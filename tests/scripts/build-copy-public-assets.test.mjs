import assert from "node:assert/strict"
import fs, {readFileSync} from "node:fs"
import {join} from "node:path"
import test from "node:test"
import {copyPublicAssets, shouldCopyAsset} from "../../scripts/build-copy-public-assets.mjs"

test("Vite copies public entries recursively with the sprite filter", context => {
    const copies = []
    context.mock.method(fs, "readdirSync", dir => {
        assert.equal(dir, "public")
        return ["paradise", "favicon.ico"]
    })
    context.mock.method(fs, "cpSync", (source, destination, options) => {
        assert.equal(options.recursive, true)
        const sprite = join("public", "paradise", "sprites", "weeptchi")
        assert.equal(options.filter(join(sprite, "eyes_tama_indices.png")), false)
        assert.equal(options.filter(join(sprite, "body_tama_indices.png")), true)
        copies.push([source, destination])
    })
    const plugin = copyPublicAssets()
    plugin.configResolved({publicDir: "public"})
    plugin.writeBundle({dir: "dist"})
    assert.deepEqual(copies, [
        [join("public", "paradise"), join("dist", "paradise")],
        [join("public", "favicon.ico"), join("dist", "favicon.ico")]
    ])
})

test("production keeps required masks and thumbnails and filters unused sheets", () => {
    for (const name of ["body_tama_indices", "mouth_field_indices", "eyes_tama", "sprite_field"]) {
        assert.ok(shouldCopyAsset("paradise/sprites/weeptchi/" + name + ".png"))
    }
    for (const name of ["eyes_tama_indices", "eyes_field_indices", "sprite_tama"]) {
        assert.ok(!shouldCopyAsset("paradise/sprites/weeptchi/" + name + ".png"))
    }
    assert.ok(shouldCopyAsset("paradise/outside-toys/pole/entry-00-red.png"))
    const homepage = readFileSync(new URL("../../src/features/homepage/HomePage.tsx", import.meta.url), "utf8")
    const references = [...homepage.matchAll(/import\.meta\.env\.BASE_URL \+ "([^"]+)"/g)]
    assert.ok(references.length)
    for (const [, path] of references) {
        assert.ok(shouldCopyAsset(path))
        assert.ok(readFileSync(new URL("../../public/" + path, import.meta.url)).length, path)
    }
})

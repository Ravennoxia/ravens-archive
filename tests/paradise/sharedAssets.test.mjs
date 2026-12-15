import assert from "node:assert/strict"
import {test} from "node:test"
import {flushReact, hookRoot, mockBrowser, mockImage} from "./browserMocks.mjs"
import {useSpriteDownload} from "../../src/features/tamagotchi/paradise/useSpriteDownload.ts"
import {createAssetCache, loadImage} from "../../src/features/tamagotchi/paradise/spriteAssets.ts"
import {useAsset, useJson} from "../../src/features/tamagotchi/paradise/paradiseAssets.ts"

test("image decoding shares pending work and allows retries after a failure", async context => {
    let calls = 0
    mockBrowser(context, {
        Image: mockImage(() => {
            if (++calls === 1) throw Error("unavailable")
        })
    })
    const path = "retry/body_tama.png"
    await assert.rejects(loadImage(path), /unavailable/)
    const [first, second] = await Promise.all([loadImage(path), loadImage(path)])
    assert.equal(first, second)
    assert.equal(await loadImage(path), first)
    assert.equal(calls, 2)
})

test("downloads clear errors on selection changes, ignore stale failures and abort on unmount", async context => {
    const errors = context.mock.method(console, "error", () => {
    })
    const hook = hookRoot(context, useSpriteDownload)
    await hook.render("pole")
    await flushReact(async () => hook.value.save(async () => {
        throw Error("failed export")
    }))
    assert.equal(hook.value.failed, true)
    await hook.render("swing")
    assert.equal(hook.value.failed, false)

    async function start() {
        const gate = Promise.withResolvers()
        const pending = {finish: () => gate.resolve(undefined)}
        await flushReact(async () => {
            pending.task = hook.value.save(async signal => {
                pending.signal = signal
                await gate.promise
                signal.throwIfAborted()
                throw Error("stale export")
            })
        })
        return pending
    }
    const first = await start()
    assert.equal(hook.value.saving, true)
    await hook.render("waterfall")
    assert.equal(first.signal.aborted, true)
    first.finish()
    await first.task
    assert.equal(hook.value.failed, false)
    assert.equal(hook.value.saving, false)
    const second = await start()
    await hook.unmount()
    assert.equal(second.signal.aborted, true)
    second.finish()
    await second.task
    assert.equal(errors.mock.callCount(), 1)
})

test("switching assets ignores late loads and aborts the previous request", async context => {
    const requests = new Map()
    const load = (key, signal) => new Promise(resolve => requests.set(key, {signal, resolve}))
    const hook = hookRoot(context, key => useAsset(key, load))
    await hook.render("red")
    await hook.render("grey")
    assert.equal(requests.get("red").signal.aborted, true)
    await flushReact(async () => requests.get("grey").resolve("current"))
    await flushReact(async () => requests.get("red").resolve("old"))
    assert.equal(hook.value.data, "current")
    await hook.unmount()
    assert.equal(requests.get("grey").signal.aborted, true)
})

test("metadata survives switching tabs and failures can be retried", async context => {
    const errors = context.mock.method(console, "error", () => {
    })
    const fetch = context.mock.method(globalThis, "fetch", async url => {
        if (url === "retry" && fetch.mock.callCount() < 2) return new Response(null, {status: 404})
        return Response.json({url})
    })
    const hook = hookRoot(context, useJson)
    await hook.render("retry")
    assert.equal(hook.value.failed, true)
    await hook.render("decor")
    await hook.render("retry")
    assert.deepEqual(hook.value.data, {url: "retry"})
    await hook.unmount()
    const other = hookRoot(context, useJson)
    await other.render("decor")
    assert.deepEqual(other.value.data, {url: "decor"})
    assert.equal(fetch.mock.callCount(), 3)
    assert.equal(errors.mock.callCount(), 1)
    await other.unmount()
})

test("aborted asset loads never overwrite newer results", async () => {
    const pending = Promise.withResolvers()
    let calls = 0
    const load = createAssetCache(1, () => ++calls === 1 ? pending.promise : Promise.resolve("new"))
    const controller = new AbortController()
    const old = load("same", controller.signal)
    controller.abort()
    assert.equal(await load("same"), "new")
    pending.resolve("old")
    await assert.rejects(old, {name: "AbortError"})
    assert.equal(await load("same"), "new")
    assert.equal(calls, 2)
})

test("download hook permits one active export and returns to idle after success", async context => {
    const hook = hookRoot(context, useSpriteDownload)
    await hook.render("animation")
    let calls = 0
    const exportFile = async () => {
        calls++
    }
    await flushReact(async () => {
        await Promise.all([hook.value.save(exportFile), hook.value.save(exportFile)])
    })
    assert.equal(calls, 1)
    assert.equal(hook.value.saving, false)
    assert.equal(hook.value.failed, false)
    await hook.unmount()
})

test("aborting an image removes its source and a fresh request can decode it", async context => {
    const decoding = Promise.withResolvers()
    const removed = []
    const removeAttribute = name => {
        removed.push(name)
        decoding.resolve(undefined)
    }
    mockBrowser(context, {Image: mockImage(() => decoding.promise, removeAttribute)})
    const controller = new AbortController()
    const pending = loadImage("abort/body.png", controller.signal)
    controller.abort()
    await assert.rejects(pending, {name: "AbortError"})
    assert.deepEqual(removed, ["src"])
    assert.equal((await loadImage("abort/body.png")).src, "abort/body.png")
})

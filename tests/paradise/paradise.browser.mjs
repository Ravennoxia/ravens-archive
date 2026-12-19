// Served by Vite only. Keep the app's settings and downloads inside the test frame.
import {ROUTES} from "../../src/global/constants.ts"

const find = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))

function assert(ok, message) {
    if (!ok) throw new Error(message)
}

async function until(check, label) {
    const end = performance.now() + 15000
    async function poll() {
        const result = check()
        if (result) return result
        assert(performance.now() < end, "Timed out waiting for " + label)
        await paint()
        return poll()
    }
    return poll()
}

const waitFor = selector => until(() => find(selector), selector)

async function click(selector) {
    const target = await waitFor(selector)
    assert(!target.disabled, "Disabled: " + selector)
    target.click()
    await paint()
}

async function slide(input, value) {
    assert(input && !input.disabled, "Slider unavailable")
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, value)
    input.dispatchEvent(new Event("input", {bubbles: true}))
    await paint()
}

async function navigate(path) {
    history.pushState(null, "", import.meta.env.BASE_URL + path.slice(1))
    dispatchEvent(new PopStateEvent("popstate"))
    await paint()
}

async function tab(index) {
    const button = all(".my-lab-tabs [role=tab]")[index]
    button.dispatchEvent(new MouseEvent("mousedown", {button: 0, bubbles: true}))
    await until(() => button.getAttribute("aria-selected") === "true", button.textContent)
}

const downloads = []

async function exportedImage(name) {
    await until(() => downloads.some(item => item.name === name), name)
    const image = new Image()
    image.src = downloads.find(item => item.name === name).url
    await image.decode()
    return image
}

function comparePixels(source, layers, size) {
    function pixels(images) {
        const canvas = document.createElement("canvas")
        canvas.width = size[0]
        canvas.height = size[1]
        const context = canvas.getContext("2d")
        for (const layer of images) context.drawImage(layer, 0, 0)
        return context.getImageData(0, 0, canvas.width, canvas.height).data
    }

    assert(source.naturalWidth === size[0] && source.naturalHeight === size[1], "Export dimensions")
    const expected = pixels(layers)
    const actual = pixels([source])
    assert(expected.some(value => value > 0), "Empty preview")
    assert(expected.every((value, i) => value === actual[i]), "Preview and export pixels differ")
}

async function navigation() {
    await click(".nav-menu-toggle")
    const menu = await waitFor(".nav-content")
    const trigger = find(".nav-menu-toggle")
    const icon = trigger.querySelector("svg")
    const pointer = {bubbles: true, cancelable: true, pointerType: "mouse", button: 0}
    icon.dispatchEvent(new PointerEvent("pointerdown", pointer))
    trigger.focus()
    await paint()
    assert(find(".nav-content") === menu, "Pressing the trigger must not dismiss the menu")
    icon.dispatchEvent(new PointerEvent("pointerup", pointer))
    await click(".nav-menu-toggle")
    assert(find(".nav-content") === menu, "Repeated press keeps the menu mounted")
    for (const [category, names] of [["Paradise", ["Online Lab", "My Lab Craft Room"]],
        ["Uni", ["Outfit Planner", "Room Planner"]]]) {
        const group = find(`.nav-group[aria-label="${category}"]`)
        const left = group.querySelector(".nav-sub-label").getBoundingClientRect().left
        const links = [...group.querySelectorAll("a")]
        assert(links.length === 2 && links.every((link, i) =>
            link.textContent === names[i] && link.getBoundingClientRect().left > left), category + " links")
    }
    menu.querySelector("a").focus()
    document.activeElement.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}))
    await until(() => !find(".nav-content"), "Menu dismissal")
}

async function onlineLab() {
    const panel = "#paradise-filters-panel"
    const sliders = prefix => all(prefix + " input[type=range]")
    const settings = () => sliders(panel)
    const preview = () => sliders(".paradise-inspection-download")
    const values = inputs => inputs.map(input => input.getAttribute("aria-valuetext")).join(",")
    await waitFor(panel + " input[type=range]")
    assert(values(settings()) === "1,1,1", "Initial frames")
    await click("#paradise-my-lab")
    await click(panel + " input[type=radio][value='Jade Forest']")
    await click("#paradise-tama-tab")
    await waitFor("#paradise-tama-panel .paradise-gallery img")
    assert(all("#paradise-tama-panel .paradise-gallery img").every(img =>
        img.src.endsWith("/sprite_field.png")), "Picker must use standalone sprites")
    await click("#paradise-tama-panel .paradise-gallery button")
    await click("#paradise-filters-tab")
    await slide(settings()[0], 4)
    for (const input of settings().slice(1)) {
        assert(input.value === input.getAttribute("aria-valuetext"), "Thumb follows front frame")
    }
    await slide(settings()[1], 5)
    await slide(settings()[2], 2)
    await slide(settings()[0], 14)
    assert(settings().slice(1).every(input => input.disabled), "Hidden layers disabled")
    await slide(settings()[0], 4)
    assert(values(settings()) === "4,5,2", "Remember overrides")
    await click(".paradise-character-tile button")
    await until(() => preview().length === 6, "Tama and Field sliders")
    assert(values(preview().slice(0, 3)) === values(settings()), "Settings to Download")
    await slide(preview()[1], 7)
    await slide(preview()[3], 8)
    assert(values(settings()) === "4,7,2", "Download to Settings and independent Field pose")
    await click("#paradise-color-tab")
    await click(".paradise-palette-tile")
    find(".paradise-character-tile").scrollIntoView({block: "center"})
    await until(() => find(".paradise-character-tile img[src^='data:']"), "Visible recolored sprite")
    await navigate(ROUTES.myLabCraftRoom)
    await waitFor(".my-lab-tabs")
    await navigate(ROUTES.paradise)
    await waitFor(".paradise-palette-tile[aria-pressed=true]")
    await click("#paradise-filters-tab")
    assert(find("#paradise-my-lab").checked, "My Lab preference")
    assert(find(panel + " input[type=radio]:checked").value === "Jade Forest", "Device preference")
    assert(values(settings()) === "4,7,2", "Restored Tama frames")
    await click("#paradise-download-tab")
    assert(preview()[3].value === "8", "Restored Field pose")
    find("#paradise-reset-form").requestSubmit()
    await paint()
    assert(values(settings()) === "1,1,1" && !find("#paradise-my-lab").checked, "Reset")
    await click("#paradise-eyes-tab")
    await click("#paradise-eyes-panel .paradise-gallery button")
    assert(find("#paradise-eyes-panel .paradise-gallery button[aria-pressed=true]"), "Eye donor")
}

async function toys() {
    await navigate(ROUTES.myLabCraftRoom)
    await waitFor(".my-lab-frame-slider")
    await click("button[aria-label=Pause]")
    await click("[aria-label=Toy] button:nth-child(2)")
    await click("[aria-label='Movement potion'] button:first-child")
    await click("[aria-label='Toy color'] button[aria-label=Blue]")
    const slider = await waitFor(".my-lab-frame-slider")
    await click("summary[aria-label^='Playback speed']")
    await click("details[open] button:last-child")
    assert(find(".my-lab-playback summary").textContent === "2×", "Speed selection")
    await slide(slider, 3)
    await click("summary[aria-label=Download]")
    await click("details[open] button:first-child")
    comparePixels(await exportedImage("panda-car_dancing_blue_4.png"), [find(".my-lab-stage canvas")], [136, 190])
    await click("button[aria-label=Restart]")
    assert(find(".my-lab-frame-slider").value === "0", "Restart")
    await click("summary[aria-label=Download]")
    await click("details[open] button:last-child")
    await exportedImage("panda-car_dancing_blue.gif")
    await click("button[aria-label=Play]")
    await until(() => find(".my-lab-frame-slider").value !== "0", "Playback")
    await slide(find(".my-lab-frame-slider"), find(".my-lab-frame-slider").value === "5" ? 6 : 5)
    assert(find("button[aria-label=Play]"), "Seeking pauses playback")
}

async function decor(frame) {
    await tab(1)
    await waitFor(".my-lab-decor-slot")
    async function selectDecor(i, color) {
        const section = ".my-lab-decor-galleries section:nth-child(" + (i + 1) + ") "
        await click(section + ".my-lab-tile")
        await click(section + "[aria-label=" + color + "]")
    }
    await selectDecor(0, "Red")
    await selectDecor(1, "Orange")
    await selectDecor(2, "Pink")
    const layers = all(".my-lab-decor img")
    assert(layers.length === 4, "Planet and three layers")
    await Promise.all(layers.map(img => img.decode()))
    await click(".my-lab-decor-layout > button")
    comparePixels(await exportedImage("my-lab-decor.png"), layers, [96, 96])
    async function checkLayout(width, direction) {
        frame.width = width
        await until(() => getComputedStyle(find(".my-lab-decor-galleries")).flexDirection === direction, direction)
        const tile = find(".my-lab-tile")
        assert(tile.offsetWidth === tile.offsetHeight, "Square tiles")
        async function background(theme) {
            document.documentElement.dataset.theme = theme
            await paint()
            return getComputedStyle(tile).backgroundColor
        }
        const light = await background("light")
        const dark = await background("dark")
        assert(light !== dark, "Theme colors")
    }
    await checkLayout(1600, "row")
    await checkLayout(390, "column")
    await tab(0)
    await waitFor(".my-lab-frame-slider")
    assert(find("[aria-label=Toy] button:nth-child(2)[aria-pressed=true]"), "Saved toy")
    assert(find("[aria-label='Movement potion'] button:first-child[aria-pressed=true]"), "Saved potion")
    assert(find("[aria-label='Toy color'] [aria-label=Blue][aria-pressed=true]"), "Saved color")
    assert(find(".my-lab-playback summary").textContent === "2×", "Saved speed")
    await tab(1)
    await waitFor(".my-lab-decor-slot")
    await navigate(ROUTES.paradise)
    await waitFor(".paradise-galleries")
    await navigate(ROUTES.myLabCraftRoom)
    await waitFor(".my-lab-decor-slot")
    assert(all(".my-lab-decor img").length === 4 && all(".my-lab-decor img").every((img, i) => img.src === layers[i].src), "Saved tab, items and colors")
    await click(".my-lab-decor-slot .my-lab-tile[aria-pressed=true]")
    assert(all(".my-lab-decor img").length === 3, "Toggle one item off")
    await click("[aria-label='Clear Face slot']")
    assert(all(".my-lab-decor img").length === 2, "Clear one slot")
}

async function downloadItems(frame) {
    const tile = ".paradise-download-item"
    const selected = tile + "[aria-pressed=true]"
    const count = () => find("[aria-label='Selected download items']")?.textContent
    const reset = "button[form=paradise-download-reset]"
    const dialog = ".paradise-download-reset-dialog"

    await navigate(ROUTES.paradiseDownloadItems)
    await waitFor(tile)
    assert(all(".paradise-download-source").map(heading => heading.textContent).join(", ") === "My Lab, Lab, Researcher",
        "Download galleries are ordered by source")
    assert(all(tile).length === 85, "All catalog items are displayed")
    assert(find(tile).textContent.trim() === "Bonnet", "My Lab labels omit Homemade")
    assert(count() === "0/40", "Initial download count")
    await find(tile + " img").decode()

    await click(tile)
    await until(() => count() === "1/40", "selected download count")
    await navigate(ROUTES.home)
    await navigate(ROUTES.paradiseDownloadItems)
    await until(() => find(selected) && count() === "1/40", "saved download selection")

    await click(reset)
    assert(find(dialog + "[open] p")?.textContent.trim() === "Are you sure you want to reset your selection?",
        "Reset asks for confirmation")
    await click(dialog + " button:last-child")
    assert(!find(dialog + "[open]") && find(selected) && count() === "1/40", "No preserves the selection")

    await click(reset)
    await click(dialog + " button:first-child")
    await until(() => !find(selected) && count() === "0/40", "cleared download selection")
    await navigate(ROUTES.home)
    await navigate(ROUTES.paradiseDownloadItems)
    await waitFor(tile)
    assert(!find(selected) && count() === "0/40", "Reset clears the saved selection")

    const originalWidth = frame.width
    try {
        frame.width = "375"
        const content = find(".paradise-download-content")
        await until(() => content.clientWidth <= 375 && all(".paradise-download-line").some(line => line.children.length > 1),
            "narrow download gallery")
        await paint()
        assert(content.scrollWidth <= content.clientWidth, "Download gallery fits a narrow screen")
        for (const section of all(".paradise-download-tiles")) {
            const lengths = [...section.children].map(line => line.children.length)
            assert(Math.max(...lengths) - Math.min(...lengths) <= 1, "Wrapped download rows are balanced")
        }
        const credit = find(".paradise-download-page cite")
        const creditTop = credit.getBoundingClientRect().top
        content.scrollTop = content.scrollHeight
        await paint()
        assert(content.scrollTop > 0 && credit.getBoundingClientRect().top === creditTop,
            "Credit remains in place while the download gallery scrolls")
    } finally {
        frame.width = originalWidth
    }
}

async function raisableCharacters(frame) {
    const header = ".tama-name-header"
    const sprite = ".tama-device-sprite-slot img"
    const width = () => find(header)?.getBoundingClientRect().width
    const originalWidth = frame.width

    await navigate(ROUTES.tamaTable)
    await until(() => width() === 138, "desktop name column width")
    const image = await until(() => {
        const element = find(sprite)
        return element?.naturalWidth && element.width ? element : null
    }, "loaded device sprite")
    const scale = Math.floor(72 / Math.max(image.naturalWidth, image.naturalHeight))
    assert(image.width === image.naturalWidth * scale && image.height === image.naturalHeight * scale,
        "Device sprites use whole-number scaling")
    assert(getComputedStyle(image).imageRendering === "pixelated", "Device sprites use pixelated rendering")
    assert(find(".cite-planner time")?.dateTime === "2026-12-19", "Raisable Characters credit has an updated date")

    try {
        await navigate(ROUTES.home)
        frame.width = "375"
        await until(() => innerWidth <= 375, "phone viewport")
        await paint()
        await navigate(ROUTES.tamaTable)
        await until(() => width() === 74, "phone name column width")
        const portrait = await waitFor(".tama-name-portrait")
        const name = portrait.closest("a").querySelector(".tama-name-text")
        assert(name.getBoundingClientRect().top >= portrait.getBoundingClientRect().bottom, "Name appears below portrait")
        find(header + " .ag-header-cell-resize").dispatchEvent(new MouseEvent("dblclick", {bubbles: true}))
        await until(() => width() > 74 && width() <= 175, "auto-sized name column")
    } finally {
        frame.width = originalWidth
    }
}

async function run(frame) {
    const results = frame.ownerDocument.querySelector("pre")
    const values = new Map()
    Object.defineProperty(window, "localStorage", {
        value: {
            getItem: key => values.get(key) ?? null,
            setItem: (key, value) => values.set(key, String(value)),
            removeItem: key => values.delete(key)
        }
    })
    HTMLAnchorElement.prototype.click = function () {
        downloads.push({name: this.download, url: this.href})
    }
    try {
        history.replaceState(null, "", import.meta.env.BASE_URL + ROUTES.paradise.slice(1))
        await import("../../src/Main.tsx")
        async function runCheck(check) {
            results.textContent += "\nRunning " + check.name
            await check(frame)
            results.textContent += " — passed"
        }
        await runCheck(navigation)
        await runCheck(onlineLab)
        await runCheck(toys)
        await runCheck(decor)
        await runCheck(downloadItems)
        await runCheck(raisableCharacters)
        results.textContent += "\nAll browser tests passed"
    } catch (error) {
        results.textContent += "\nFailed: " + error.stack
        throw error
    }
}

if (window.frameElement && location.search === "?fixture") {
    await run(window.frameElement)
} else {
    document.body.innerHTML = "<pre>Paradise browser tests</pre><iframe title=\"Test app\" width=\"1280\" height=\"800\" src=\"?fixture\"></iframe>"
}

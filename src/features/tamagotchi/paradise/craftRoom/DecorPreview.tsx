import {useStoredSetting} from "../../../../global/useStoredSetting.ts"
import {downloadCanvasPng} from "../../../../global/download.ts"
import {exportCanvas, loadImage} from "../spriteAssets.ts"
import {useJson} from "../paradiseAssets.ts"
import {useSpriteDownload} from "../useSpriteDownload.ts"
import {ColorSwatches} from "./ColorSwatches.tsx"
import {decorLayers, type DecorManifest, optionLabel, restoreSlotChoices, selectDecor} from "./craftRoomModel.ts"

const decorBase = new URL(import.meta.env.BASE_URL + "paradise/decor/", window.location.origin)

// Visible bounds within each 96 × 96 decor sheet, shared across its colors.
const decorBounds: Record<string, [number, number, number, number]> = {
    "homemade-beard": [17, 43, 29, 31],
    "homemade-bonnet": [24, 16, 57, 60],
    "homemade-bow": [32, 18, 29, 19],
    "homemade-glasses": [23, 31, 35, 25],
    "homemade-knit-hat": [31, 8, 38, 28],
    "homemade-pacifier": [21, 43, 20, 19],
    "homemade-plush": [41, 58, 19, 19],
    "homemade-poo-hat": [30, 2, 39, 32],
    "homemade-scarf": [25, 45, 50, 35],
    "homemade-wig": [19, 16, 64, 44]
}

export default function DecorPreview() {
    const {data, failed} = useJson<DecorManifest>(new URL("decor.json", decorBase).href)
    const [selectedBySlot, setSelectedBySlot] = useStoredSetting("my-lab.decor.items", {}, restoreSlotChoices)
    const [colorBySlot, setColorBySlot] = useStoredSetting("my-lab.decor.colors", {}, restoreSlotChoices)
    const download = useSpriteDownload(JSON.stringify([selectedBySlot, colorBySlot]))

    if (!data) {
        return <p className="my-lab-status" role={failed ? "alert" : "status"}>
            {failed ? "Could not load decor." : "Loading decor…"}
        </p>
    }

    const {slots, selectedItems, colorForSlot, paths} = decorLayers(data, selectedBySlot, colorBySlot)
    const decorDescription = selectedItems.map(entry =>
        [colorForSlot(entry.slot), entry.name.replace(/^Homemade /, "")].join(" ")
    ).join(", ")
    const previewLabel = decorDescription ? `Planet wearing ${decorDescription}` : "Planet without decor"

    async function downloadPreview(signal: AbortSignal) {
        if (!data) return
        const [width, height] = data.canvasSize
        const {canvas, context} = exportCanvas(width, height)
        const layers = await Promise.all(paths.map(path => loadImage(new URL(path, decorBase).href, signal)))
        signal.throwIfAborted()
        for (const layer of layers) context.drawImage(layer, 0, 0)
        downloadCanvasPng(canvas, "my-lab-decor")
    }

    return (
        <div className="my-lab-craft-room my-lab-decor-layout">
            <div className="my-lab-stage my-lab-decor gallery-item-background"
                 role="img" aria-label={previewLabel}>
                <img src={new URL(paths[0], decorBase).href} alt="" style={{zIndex: 0}}/>
                {selectedItems.map((entry, index) => (
                    <img key={entry.slug} src={new URL(paths[index + 1], decorBase).href} alt=""
                         style={{zIndex: data.drawOrder.indexOf(entry.slot)}}/>
                ))}
            </div>
            <div className="my-lab-decor-galleries gallery my-lab-tile-gallery">
                {slots.map(slot => (
                    <section key={slot} aria-labelledby={`my-lab-decor-${slot}`}>
                        <div className="my-lab-decor-slot">
                            <button type="button" className="gallery-item my-lab-decor-category"
                                    aria-label={`Clear ${optionLabel(slot)} slot`}
                                    onClick={() => setSelectedBySlot(previous => selectDecor(previous, slot))}>
                                <img src={new URL(`${slot}.png`, decorBase).href} alt=""/>
                                <span id={`my-lab-decor-${slot}`}>{optionLabel(slot)}</span>
                            </button>
                            {data.decor.filter(entry => entry.slot === slot).map(entry => {
                                const [x, y, width, height] = decorBounds[entry.slug] ?? [0, 0, 96, 96]
                                return (
                                    <button key={entry.slug} type="button" className="gallery-item my-lab-tile"
                                            aria-pressed={entry.slug === selectedBySlot[slot]}
                                            onClick={() => setSelectedBySlot(previous => selectDecor(previous, slot, entry.slug))}>
                                        <span className="my-lab-decor-thumbnail" style={{width, height}}>
                                            <img src={new URL(entry.files[colorForSlot(slot)], decorBase).href} alt=""
                                                 style={{left: -x, top: -y}}/>
                                        </span>
                                        <span>{entry.name.replace(/^Homemade /, "")}</span>
                                    </button>
                                )
                            })}
                        </div>
                        <ColorSwatches colors={data.colorOrder} selected={colorForSlot(slot)}
                                       label={`${optionLabel(slot)} color`}
                                       onSelect={color => setColorBySlot(previous => ({...previous, [slot]: color}))}/>
                    </section>
                ))}
            </div>
            <button type="button"
                    disabled={download.saving}
                    onClick={() => void download.save(downloadPreview)}>Download Image
            </button>
            {download.failed && <p role="alert">Could not download the planet preview.</p>}
        </div>
    )
}

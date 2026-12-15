import {type ReactNode, type RefObject, useCallback, useEffect, useRef, useState} from "react"
import {DownloadIcon, PauseIcon, PlayIcon, ResetIcon} from "@radix-ui/react-icons"
import {useStoredSetting} from "../../../../global/useStoredSetting.ts"
import {downloadCanvasPng, downloadFile} from "../../../../global/download.ts"
import {fetchJson} from "../../../../global/functions.ts"
import {createRenderer, type Frame, type Renderer, type Toy} from "./myLabPlayback.mjs"
import {createAssetCache, exportCanvas} from "../spriteAssets.ts"
import {useAsset} from "../paradiseAssets.ts"
import {useSpriteDownload} from "../useSpriteDownload.ts"
import {startPlayback} from "./playbackClock.ts"
import {ToyGallery} from "./ToyGallery.tsx"
import {
    animationHeight,
    animationPlacement,
    animationWidth,
    defaultColor,
    loadTimeline,
    type Manifest,
    playbackSpeeds,
    toyFilename
} from "./craftRoomModel.ts"

const assetBase = new URL(import.meta.env.BASE_URL + "paradise/outside-toys/", window.location.origin)

const loadToys = createAssetCache(1, async (base, signal) => {
    const [manifest, {toys}] = await Promise.all([
        fetchJson<Manifest>(new URL("manifest.json", base).href, signal),
        fetchJson<{ toys: Toy[] }>(new URL("animations.json", base).href, signal)
    ])
    return {manifest, toys}
})

function PlaybackDropdown({label, trigger, options, onSelect, disabled}: {
    label: string
    trigger: ReactNode
    options: { value: string, label: string, selected?: boolean }[]
    onSelect: (value: string) => void
    disabled?: boolean
}) {
    const menu = useRef<HTMLDetailsElement>(null)
    const summary = useRef<HTMLElement>(null)

    function close() {
        if (menu.current) menu.current.open = false
    }

    useEffect(() => {
        const details = menu.current
        if (!details) return

        function handleEscape(event: KeyboardEvent) {
            if (event.key !== "Escape" || !details?.open) return
            event.stopPropagation()
            details.open = false
            summary.current?.focus()
        }

        details.addEventListener("keydown", handleEscape)
        return () => details.removeEventListener("keydown", handleEscape)
    }, [disabled])

    if (disabled) return <button type="button" aria-label={label} disabled>{trigger}</button>

    return (
        <details ref={menu} className="my-lab-playback-dropdown"
                 onBlur={event => {
                     if (!event.currentTarget.contains(event.relatedTarget)) close()
                 }}>
            <summary ref={summary} aria-label={label} title={label}>{trigger}</summary>
            <div className="my-lab-playback-options">
                {options.map(option => (
                    <button key={option.value} type="button" aria-pressed={option.selected}
                            onClick={() => {
                                close()
                                summary.current?.focus()
                                onSelect(option.value)
                            }}>
                        {option.label}
                    </button>
                ))}
            </div>
        </details>
    )
}

function AnimationCanvas({frames, render, playing, tickMs, onSeek, slider}: {
    frames: Frame[]
    render: Renderer
    playing: boolean
    tickMs: number
    onSeek: () => void
    slider: RefObject<HTMLInputElement | null>
}) {
    const canvas = useRef<HTMLCanvasElement>(null)
    const seek = useRef<(frame: number) => void>(null)
    const position = useRef(0)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        const context = canvas.current?.getContext("2d")
        const frameSlider = slider.current
        if (!context) {
            setFailed(true)
            return
        }

        let drawnFrame = -1

        const drawFrame = (frame: number) => {
            try {
                if (frame !== drawnFrame) {
                    render(context, {layers: frames[frame]}, animationPlacement)
                    drawnFrame = frame
                    if (frameSlider) frameSlider.valueAsNumber = frame
                }
                return true
            } catch (error) {
                console.error(error)
                setFailed(true)
                return false
            }
        }

        const playback = startPlayback(position, frames.length, playing, tickMs, drawFrame)
        seek.current = playback.seek
        return () => {
            seek.current = null
            playback.stop()
        }
    }, [frames, render, playing, tickMs, slider])

    if (failed) {
        return <div className="my-lab-stage gallery-item-background">
            <p role="alert">Could not draw this animation.</p>
        </div>
    }

    return (
        <>
            <div className="my-lab-stage gallery-item-background">
                <canvas ref={canvas} width={animationWidth} height={animationHeight}
                        aria-label="Weeptchi playing with the selected toy">
                    Weeptchi playing with the selected toy
                </canvas>
            </div>
            <input ref={slider} type="range" className="my-lab-frame-slider" defaultValue={0}
                   min={0} max={frames.length - 1} step={1} aria-label="Animation frame"
                   onChange={event => {
                       seek.current?.(event.currentTarget.valueAsNumber)
                       onSeek()
                   }}/>
        </>
    )
}

async function exportToy(kind: "frame" | "animation", signal: AbortSignal, {
    frames, draw, tickMs, frame, name
}: {frames: Frame[], draw: Renderer, tickMs: number, frame: number, name: string}) {

    const {canvas, context} = exportCanvas(animationWidth, animationHeight, kind === "animation")
    const renderFrame = (index: number) => draw(context, {layers: frames[index]}, animationPlacement)
    if (kind === "animation") {
        const {encodeGif} = await import("./encodeGif.ts")
        const blob = await encodeGif(context, frames, tickMs, renderFrame, signal)
        signal.throwIfAborted()
        downloadFile(blob, name + ".gif")
    } else {
        renderFrame(frame)
        downloadCanvasPng(canvas, name)
    }
}

function useToySettings() {
    const [toyName, setToyName] = useStoredSetting("my-lab.toys.toy", "", value =>
        typeof value === "string" ? value : "")
    const [colorName, setColorName] = useStoredSetting("my-lab.toys.color", defaultColor, value =>
        typeof value === "string" ? value : defaultColor)
    const [potion, setPotion] = useStoredSetting("my-lab.toys.potion", 0, value =>
        typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 4 ? value : 0)
    const [speed, setSpeed] = useStoredSetting("my-lab.toys.speed", 1, value =>
        typeof value === "number" && playbackSpeeds.includes(value) ? value : 1)
    const [playing, setPlaying] = useStoredSetting("my-lab.toys.playing", true, value => value !== false)
    return {toyName, setToyName, colorName, setColorName, potion, setPotion, speed, setSpeed, playing, setPlaying}
}

function useToyAnimation(data: Awaited<ReturnType<typeof loadToys>> | undefined, toyName: string, colorName: string, potion: number) {
    const selectedToy = data?.manifest.toys.includes(toyName) ? toyName : data?.manifest.toys[0] ?? ""
    const color = data?.manifest.colors.includes(colorName) ? colorName : defaultColor
    const toy = data?.toys.find(item => item.name === selectedToy)
    const timeline = useAsset(selectedToy ? new URL(`timelines/${selectedToy}.json`, assetBase).href : "", loadTimeline)
    const loadRenderer = useCallback(async (_key: string, signal: AbortSignal) => {
        if (!toy) throw new Error("Missing toy")
        return createRenderer(assetBase, toy, color, signal)
    }, [toy, color])
    const renderer = useAsset(toy ? `${selectedToy}/${color}` : "", loadRenderer)
    const frames = timeline.data?.variants.find(variant => variant.variant === potion)?.frames
    const draw = renderer.data
    const ready = Boolean(frames?.length && draw)
    const failed = !toy || timeline.failed || renderer.failed || (timeline.data && !frames?.length)
    return {selectedToy, color, frames, draw, ready, failed}
}

export default function OutsideToys() {
    const {data, failed: loadFailed} = useAsset(assetBase.href, loadToys)
    const {toyName, setToyName, colorName, setColorName, potion, setPotion, speed, setSpeed, playing, setPlaying} = useToySettings()
    const [restart, setRestart] = useState(0)
    const slider = useRef<HTMLInputElement>(null)

    const {selectedToy, color, frames, draw, ready, failed} = useToyAnimation(data, toyName, colorName, potion)
    const download = useSpriteDownload(`${selectedToy}/${color}/${potion}/${speed}/${restart}`)

    if (!data) {
        return <p className="my-lab-status" role={loadFailed ? "alert" : "status"}>
            {loadFailed ? "Could not load My Lab Craft Room." : "Loading My Lab Craft Room…"}
        </p>
    }

    function saveToy(kind: "frame" | "animation") {
        const variant = data?.manifest.motionVariants.find(entry => entry.index === potion)
        if (!data || !variant || !draw || !frames?.length) return

        const frame = slider.current?.valueAsNumber ?? 0
        const name = toyFilename(selectedToy, variant.potionName, color, kind === "frame" ? frame : undefined)
        const tickMs = data.manifest.previewTickMs / speed
        void download.save(signal => exportToy(kind, signal, {frames, draw, tickMs, frame, name}))
    }

    return (
        <div className="my-lab-craft-room my-lab-outside-toys">
            <div className="my-lab-playback">
                <div className="my-lab-playback-preview">
                    {frames?.length && draw ? (
                        <AnimationCanvas key={`${selectedToy}/${color}/${potion}/${restart}`}
                                         frames={frames} render={draw} playing={playing}
                                         tickMs={data.manifest.previewTickMs / speed} onSeek={() => setPlaying(false)}
                                         slider={slider}/>
                    ) : (
                        <div className="my-lab-stage gallery-item-background" aria-busy={!failed}>
                            <p role={failed ? "alert" : "status"}>
                                {failed ? "Could not load this animation." : "Loading animation…"}
                            </p>
                        </div>
                    )}
                </div>
                <div className="my-lab-controls my-lab-playback-controls">
                    <button type="button" disabled={!ready} onClick={() => setPlaying(value => !value)}
                            aria-label={playing ? "Pause" : "Play"} title={playing ? "Pause" : "Play"}>
                        {playing ? <PauseIcon/> : <PlayIcon/>}
                    </button>
                    <button type="button" disabled={!ready} onClick={() => setRestart(value => value + 1)}
                            aria-label="Restart" title="Restart">
                        <ResetIcon/>
                    </button>
                    <PlaybackDropdown label={`Playback speed: ${speed}×`} trigger={`${speed}×`}
                                      options={playbackSpeeds.map(value => ({
                                          value: String(value), label: `${value}×`, selected: value === speed
                                      }))} onSelect={value => setSpeed(Number(value))}/>
                    <PlaybackDropdown label="Download" trigger={<DownloadIcon/>}
                                      disabled={!ready || download.saving}
                                      options={[{value: "frame", label: "Frame"}, {
                                          value: "animation",
                                          label: "Animation"
                                      }]}
                                      onSelect={kind => {
                                          if (kind === "frame" || kind === "animation") saveToy(kind)
                                      }}/>
                </div>
            </div>
            {download.saving && <output>Preparing download…</output>}
            {download.failed && <p role="alert">Could not download the animation or frame.</p>}
            <ToyGallery manifest={data.manifest} assetBase={assetBase} selectedToy={selectedToy}
                        color={color} potion={potion} setToyName={setToyName}
                        setColorName={setColorName} setPotion={setPotion}/>
        </div>
    )
}

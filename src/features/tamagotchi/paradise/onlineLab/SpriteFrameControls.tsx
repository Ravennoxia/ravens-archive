import {useId} from "react"
import {ArrowLeftIcon, ArrowRightIcon, CircleBackslashIcon} from "@radix-ui/react-icons"
import {getFaceFrameOptions, type getPoseSprite} from "./onlineLabModel.ts"
import type {SpriteFrameProps} from "./useSpriteFrames.ts"

function SpriteFrameSetting({
                                label, frame, max, onChange, displayFrame = frame, disabled = false,
                                onReset = () => onChange(1), showReset = frame !== 1
                            }: {
    label: string, frame: number, max: number, onChange: (frame: number) => void, displayFrame?: number | string,
    disabled?: boolean, onReset?: () => void, showReset?: boolean
}) {
    const id = useId()
    return (
        <>
            <label htmlFor={id}><strong>{label}:</strong></label>
            <div className={"filter-row paradise-frame-setting"}>
                <output htmlFor={id}>{displayFrame}</output>
                <button type="button"
                        aria-label={`Previous ${label.toLowerCase()} frame`}
                        disabled={disabled || frame === 1}
                        onClick={() => onChange(frame - 1)}><ArrowLeftIcon aria-hidden={true}/></button>
                <button type="button"
                        aria-label={`Next ${label.toLowerCase()} frame`}
                        disabled={disabled || frame === max}
                        onClick={() => onChange(frame + 1)}><ArrowRightIcon aria-hidden={true}/></button>
                <input id={id} type="range" min={1} max={max} step={1} value={frame} disabled={disabled}
                       aria-valuetext={String(displayFrame)}
                       onChange={event => onChange(event.currentTarget.valueAsNumber)}/>
                <button
                    type="button"
                    aria-label={`Reset ${label.toLowerCase()} frame`}
                    disabled={disabled}
                    style={{visibility: showReset && !disabled ? undefined : "hidden"}}
                    onClick={onReset}
                >
                    <CircleBackslashIcon aria-hidden={true}/>
                </button>
            </div>
        </>
    )
}

export function SpriteFrameControls({sprite, kind, pose, onPoseChange, faceFrames, setFaceFrames}: SpriteFrameProps & {
    sprite: ReturnType<typeof getPoseSprite>
}) {
    const {poses} = sprite
    return (
        <>
            <SpriteFrameSetting label={"Body"} frame={pose} max={poses.length}
                                displayFrame={sprite.body.frame + 1} onChange={onPoseChange}/>
            {(["eyes", "mouth"] as const).map(name => {
                const layer = poses[pose - 1][name]
                const frames = getFaceFrameOptions(kind, name, layer)
                const displayedFrame = sprite[name]?.frame
                return <SpriteFrameSetting key={name} label={name === "eyes" ? "Eyes" : "Mouth"}
                                           frame={displayedFrame === undefined ? 1 : frames.indexOf(displayedFrame) + 1}
                                           max={Math.max(1, frames.length)}
                                           displayFrame={displayedFrame === undefined ? "—" : displayedFrame + 1}
                                           disabled={frames.length <= 1}
                                           showReset={faceFrames[name] !== undefined}
                                           onReset={() => setFaceFrames(previous => ({...previous, [name]: undefined}))}
                                           onChange={index => setFaceFrames(previous => ({
                                               ...previous,
                                               [name]: frames[index - 1]
                                           }))}/>
            })}
        </>
    )
}

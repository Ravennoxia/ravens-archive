import {
    fieldOptions,
    getAssetSlug,
    getPoseLayers,
    getPoseSprite,
    getSpriteFolder,
    type ParadiseCharacter,
    type ParadiseInspection
} from "./onlineLabModel.ts"
import {downloadParadiseSprite, type ParadisePalette} from "./onlineLabPalette.ts"
import {iconUrl, spriteFolders, spriteUrl, standaloneSpriteUrl} from "./onlineLabSprites.ts"
import {ParadiseTile, ParadiseTileTooltip} from "./OnlineLabGallery.tsx"
import {SpriteFrameControls} from "./SpriteFrameControls.tsx"
import {useSpriteDownload} from "../useSpriteDownload.ts"
import type {SpriteFrameProps} from "./useSpriteFrames.ts"

export function OnlineLabDetails({inspection, characters, palettes, tamaFrames, fieldFrames}: {
    inspection: ParadiseInspection
    characters: ParadiseCharacter[]
    palettes: ParadisePalette[]
    tamaFrames: SpriteFrameProps
    fieldFrames: SpriteFrameProps
}) {
    const {body, field, eyeFolder, palette} = inspection
    const folder = getSpriteFolder(body)
    const eyes = eyeFolder ?? folder
    const eyeCharacter = body.tamaPoses.some(entry => entry.eyes) ? characters.find(character => getSpriteFolder(character) === eyes) : undefined
    const color = palette?.name ?? body.color ?? "Original"
    const colorSwatch = (palette ?? palettes.find(entry => entry.name === color))?.colors[3]
    const parents = characters.filter(character => character.color === color)

    return (
        <div className={"paradise-inspection-content"}>
            <dl className={"paradise-inspection-data"}>
                <dt>Body:</dt>
                <dd><ParadiseDetailSprite character={body}/>{body.name}</dd>
                <dt>Field:</dt>
                <dd>
                    {field.split(", ").map(name => (
                        <span className={"paradise-inspection-value"} key={name}>
                            {name in fieldOptions && (
                                <img src={iconUrl + name.toLowerCase() + ".webp"} alt={""} width={16} height={16}/>
                            )}
                            {name}
                        </span>
                    ))}
                </dd>
                <dt>Eyes:</dt>
                <dd>{eyeCharacter ? <>
                    <ParadiseDetailSprite character={eyeCharacter}/>{eyeCharacter.name}</> : "None"}</dd>
                <dt>Color:</dt>
                <dd>
                    {colorSwatch &&
                        <span className={"paradise-inspection-swatch"} style={{backgroundColor: colorSwatch}}/>}
                    {color}
                </dd>
                <dt>Color parents:</dt>
                <dd>
                    {parents.length ? parents.map(character => (
                        <span className={"paradise-inspection-value"} key={character.name}>
                            <ParadiseDetailSprite character={character}/>
                            {character.name}
                        </span>
                    )) : "None listed"}
                </dd>
            </dl>
            {[tamaFrames, fieldFrames].map(frames => (
                <ParadiseDownloadPreview key={frames.kind} {...frames} body={body} eyeFolder={eyeFolder}
                                         palette={palette} color={color}/>
            ))}
        </div>
    )
}

function ParadiseDownloadPreview({
                                     body,
                                     eyeFolder,
                                     palette,
                                     color,
                                     kind,
                                     pose,
                                     onPoseChange,
                                     faceFrames,
                                     setFaceFrames
                                 }: SpriteFrameProps & {
    body: ParadiseCharacter
    eyeFolder?: string
    palette?: ParadisePalette
    color: string
}) {
    const download = useSpriteDownload(JSON.stringify([kind, body.name, eyeFolder, color, pose, faceFrames]))
    const sprite = getPoseSprite(body, kind, pose, spriteUrl, eyeFolder, faceFrames)
    const {size, folder, eyeSource, eyes} = sprite
    const label = kind === "field" ? "Field" : "Tama"

    async function handleDownload(signal: AbortSignal) {
        const layers = getPoseLayers(sprite)
        const frameNumbers = [sprite.body, sprite.eyes, sprite.mouth].map(layer => layer ? layer.frame + 1 : 0)
        const filename = [folder, getAssetSlug(color), eyes ? eyeSource : "none", kind, ...frameNumbers].join("_")
        await downloadParadiseSprite(filename, layers, palette, size, signal)
    }

    return (
        <div className={"paradise-inspection-download"}>
            <ParadiseTileTooltip as={"ul"} className={"paradise-inspection-preview"} aria-label={`${label} preview`}>
                <ParadiseTile character={body}
                              selectedEyeSprite={eyeFolder}
                              palette={palette}
                              pose={pose}
                              kind={kind}
                              faceFrames={faceFrames}/>
            </ParadiseTileTooltip>
            <SpriteFrameControls sprite={sprite} kind={kind} pose={pose} onPoseChange={onPoseChange}
                                 faceFrames={faceFrames} setFaceFrames={setFaceFrames}/>
            <button type="button" className={"gallery-item-background paradise-download-button"}
                    disabled={download.saving} onClick={() => void download.save(handleDownload)}>
                {download.saving ? "Preparing" : "Download"}<br/>{label} sprite
            </button>
            {download.failed && <p role={"alert"}>Could not download the {label.toLowerCase()} sprite.</p>}
        </div>
    )
}

function ParadiseDetailSprite({character}: { character: ParadiseCharacter }) {
    const folder = getSpriteFolder(character)
    if (!spriteFolders.has(folder)) return null
    const standalone = standaloneSpriteUrl(folder)
    const size = standalone ? 32 : 64
    return (
        <span className={"paradise-inspection-icon"} aria-hidden={true}>
            <img
                src={standalone ?? spriteUrl + folder + "/body_tama.png"}
                alt={""}
                width={size}
                height={size}
                style={{transform: `scale(${16 / size})`}}
            />
        </span>
    )
}

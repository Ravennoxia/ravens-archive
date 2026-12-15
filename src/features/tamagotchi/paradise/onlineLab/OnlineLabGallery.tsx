import {memo, type MouseEvent, type ReactNode, useLayoutEffect, useMemo, useState} from "react"
import {createPortal} from "react-dom"
import {getPortalRoot} from "../../../../global/functions.ts"
import useTooltip from "../../../../global/useTooltip.ts"
import {
    type FaceFrames,
    fieldOptions,
    getFieldGroups,
    getInspection,
    getPoseLayers,
    getPoseSprite,
    getSpriteFolder,
    type ParadiseCharacter,
    type ParadiseInspection,
    sameInspection
} from "./onlineLabModel.ts"
import {type ParadisePalette, useParadiseFrame, useParadiseTileVisibility} from "./onlineLabPalette.ts"
import {iconUrl, spriteFolders, spriteUrl, standaloneSpriteUrl} from "./onlineLabSprites.ts"

export const ParadiseFieldRows = memo(function ParadiseFieldRows({
                                                                     characters,
                                                                     selectedFields,
                                                                     selectedEyeSprite,
                                                                     palette,
                                                                     stackHeadings,
                                                                     onSelectEyes,
                                                                     onSelectTama,
                                                                     selectedTama,
                                                                     comparisonTama,
                                                                     activeInspection,
                                                                     onInspect,
                                                                     faceFrames,
                                                                     pose = 1
                                                                 }: {
    characters: ParadiseCharacter[]
    selectedFields: readonly string[]
    selectedEyeSprite?: string
    palette?: ParadisePalette
    stackHeadings: boolean
    onSelectEyes?: (sprite: string) => void
    onSelectTama?: (character: ParadiseCharacter) => void
    selectedTama?: ParadiseCharacter
    comparisonTama?: ParadiseCharacter
    activeInspection?: ParadiseInspection
    faceFrames?: FaceFrames
    pose?: number
    onInspect?: (inspection: ParadiseInspection) => void
}) {
    const unique = Boolean(onSelectEyes || onSelectTama || comparisonTama)
    const groups = useMemo(() => getFieldGroups(characters, selectedFields, unique), [characters, selectedFields, unique])
    if (groups.length === 0) {
        return null
    }

    const FieldHeading = onSelectEyes || onSelectTama ? "h3" : "h2"

    return (
        <ParadiseTileTooltip className={stackHeadings ? "paradise-field-rows paradise-fields-stacked" : "paradise-field-rows"}>
            {groups.map(({field, characters: group}) => (
                <section className={"paradise-field-group"} key={field}>
                    <FieldHeading className={"paradise-field-heading"}>
                        {field in fieldOptions && (
                            <img src={iconUrl + field.toLowerCase() + ".webp"} alt={""} width={16} height={16}/>
                        )}
                        {field}
                    </FieldHeading>
                    <ul className={"gallery paradise-gallery"} aria-label={field}>
                        {group.map(character => {
                            const detail = onInspect && getInspection(character, field, pose, comparisonTama, selectedEyeSprite, palette)
                            const folder = getSpriteFolder(character)
                            let pick: ParadiseTilePick | undefined
                            if (onSelectEyes) {
                                pick = {
                                    label: `Use ${character.name}'s eyes`,
                                    selected: selectedEyeSprite === folder,
                                    onClick: () => onSelectEyes(folder),
                                    centerEyes: true
                                }
                            } else if (onSelectTama) {
                                pick = {
                                    label: `Select ${character.name}`,
                                    selected: selectedTama === character,
                                    onClick: () => onSelectTama(character)
                                }
                            }
                            return (
                                <ParadiseTile
                                    key={character.name}
                                    character={comparisonTama ?? character}
                                    selectedEyeSprite={comparisonTama ? getSpriteFolder(character) : selectedEyeSprite}
                                    tooltipName={comparisonTama ? character.name : undefined}
                                    palette={palette}
                                    pose={pose}
                                    faceFrames={faceFrames}
                                    inspected={detail ? sameInspection(activeInspection, detail) : undefined}
                                    onInspect={onInspect && detail ? () => onInspect(detail) : undefined}
                                    pick={pick}
                                />
                            )
                        })}
                    </ul>
                </section>
            ))}
        </ParadiseTileTooltip>
    )
})

export function ParadiseTileTooltip({as: Container = "div", children, ...props}: {
    as?: "div" | "ul"
    className: string
    "aria-label"?: string
    children: ReactNode
}) {
    const [hoveredTile, setHoveredTile] = useState<{ element: HTMLElement, name: string }>()
    const {showTooltip, tooltipPosition, targetRef, tooltipRef, handleMouseEnter, handleMouseLeave} =
        useTooltip({horizontalCenter: true, positionKey: hoveredTile})
    const portalRoot = hoveredTile && getPortalRoot()

    useLayoutEffect(() => {
        if (!hoveredTile || (hoveredTile.element.isConnected &&
            hoveredTile.element.dataset.tamaTooltip === hoveredTile.name)) return

        const frame = requestAnimationFrame(() => {
            if (targetRef.current !== hoveredTile.element) return
            targetRef.current = null
            setHoveredTile(undefined)
            handleMouseLeave()
        })
        return () => cancelAnimationFrame(frame)
    }, [children, hoveredTile, handleMouseLeave, targetRef])

    function handleMouseOver(event: MouseEvent<HTMLElement>) {
        const tile = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-tama-tooltip]") : null
        const name = tile?.dataset.tamaTooltip
        if (!tile || !name || !event.currentTarget.contains(tile) || tile === targetRef.current) return

        targetRef.current = tile
        setHoveredTile({element: tile, name})
        handleMouseEnter(event)
    }

    function handleMouseOut(event: MouseEvent<HTMLElement>) {
        const tile = targetRef.current
        if (!tile || !(event.target instanceof Node) || !tile.contains(event.target) ||
            (event.relatedTarget instanceof Node && tile.contains(event.relatedTarget))) return

        targetRef.current = null
        setHoveredTile(undefined)
        handleMouseLeave()
    }

    return (
        <Container {...props} onMouseOver={handleMouseOver} onMouseOut={handleMouseOut}>
            {children}
            {portalRoot && createPortal(
                <div
                    ref={tooltipRef}
                    role={"tooltip"}
                    className={"tooltip-css"}
                    style={{
                        position: "fixed",
                        ...tooltipPosition,
                        visibility: showTooltip ? "visible" : "hidden",
                        pointerEvents: "none"
                    }}
                >
                    {hoveredTile.name}
                </div>,
                portalRoot
            )}
        </Container>
    )
}

type ParadiseTilePick = { label: string, selected: boolean, onClick: () => void, centerEyes?: boolean }

export function ParadiseTile({
                                 character,
                                 selectedEyeSprite,
                                 tooltipName = character.name,
                                 palette,
                                 pick,
                                 inspected,
                                 onInspect,
                                 pose = 1,
                                 kind = "tama",
                                 faceFrames
                             }: {
    character: ParadiseCharacter
    selectedEyeSprite?: string
    tooltipName?: string
    palette?: ParadisePalette
    pick?: ParadiseTilePick
    inspected?: boolean
    pose?: number
    kind?: "tama" | "field"
    faceFrames?: FaceFrames
    onInspect?: () => void
}) {
    const {name} = character
    const folder = getSpriteFolder(character)
    const hasSprite = spriteFolders.has(folder)
    const standalone = pick && !pick.centerEyes ? standaloneSpriteUrl(folder) : undefined
    const {
        tileRef,
        nearViewport
    } = useParadiseTileVisibility(Boolean(hasSprite && !standalone && palette?.colors.length))
    const eyeSuffix = tooltipName === name ? "" : ` with ${tooltipName}'s eyes`

    const sprite = hasSprite ? (
                <ParadiseTileSprite character={character} kind={kind} pose={pose} palette={palette} pick={pick}
                                    selectedEyeSprite={selectedEyeSprite} tooltipName={tooltipName}
                                    faceFrames={faceFrames} nearViewport={nearViewport}/>
    ) : <span className={"paradise-missing-sprite"}>{name}</span>

    return (
        <li
            className={pick ? "gallery-item paradise-eye-tile" : "gallery-item paradise-character-tile"}
            ref={tileRef}
            data-tama-tooltip={tooltipName}
        >
            {standalone ? (
                <div className="paradise-sprite paradise-standalone-sprite" aria-hidden="true">
                    <img src={standalone} alt="" width={32} height={32} loading="lazy"/>
                </div>
            ) : sprite}
            {pick && (
                <button
                    type="button"
                    className={"paradise-eye-select"}
                    aria-label={pick.label}
                    aria-pressed={pick.selected}
                    onClick={pick.onClick}
                />
            )}
            {onInspect && hasSprite && (
                <button
                    type="button"
                    className={"paradise-eye-select"}
                    aria-label={`View details for ${name}${eyeSuffix}`}
                    aria-pressed={inspected}
                    onClick={onInspect}
                />
            )}
        </li>
    )
}

function ParadiseTileSprite({
                                character,
                                kind,
                                pose,
                                palette,
                                pick,
                                selectedEyeSprite,
                                tooltipName,
                                faceFrames,
                                nearViewport
                            }: {
    character: ParadiseCharacter
    kind: "tama" | "field"
    pose: number
    palette?: ParadisePalette
    pick?: ParadiseTilePick
    selectedEyeSprite?: string
    tooltipName: string
    faceFrames?: FaceFrames
    nearViewport: boolean
}) {
    const eyePreview = Boolean(pick?.centerEyes)
    const {
        size,
        body,
        mouth,
        eyes
    } = getPoseSprite(character, kind, pose, spriteUrl, eyePreview ? undefined : selectedEyeSprite, faceFrames)
    const bodyFrame = useParadiseFrame(body.url, palette, body.sourceX, size, nearViewport)
    const mouthFrame = useParadiseFrame(mouth?.url, palette, mouth?.sourceX ?? 0, size, nearViewport)
    const centeredEyes = eyePreview ? eyes : null
    const bodyLeft = -(centeredEyes?.x ?? 0)
    const bodyTop = centeredEyes ? 16 - centeredEyes.y : 0
    const layers = getPoseLayers({
        body: {...body, ...bodyFrame},
        eyes: eyes && {...eyes, src: eyes.url},
        mouth: mouth && {...mouth, ...mouthFrame}
    })

    return (
        <div
            className={kind === "field" ? "paradise-sprite paradise-standalone-sprite" : "paradise-sprite"}
            role={"img"}
            aria-label={tooltipName}
            aria-hidden={Boolean(pick) || undefined}
        >
            {layers.map(layer => (
                <img
                    key={layer.name}
                    src={layer.src}
                    alt={""}
                    width={size}
                    height={layer.height}
                    loading={"lazy"}
                    style={{
                        left: bodyLeft + layer.x,
                        top: bodyTop + layer.y,
                        objectPosition: `${-layer.sourceX}px 0`
                    }}
                />
            ))}
        </div>
    )
}

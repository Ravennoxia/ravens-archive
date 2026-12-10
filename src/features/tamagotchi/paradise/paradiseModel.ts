import {PARADISE_DEVICE_FIELDS, PARADISE_FIELDS, PARADISE_STAGE_FILTER_OPTIONS} from "../tamaConstants.ts"
import {checkFilterPasses} from "../tamaFilterFunctions.ts"
import type {ParadisePalette} from "./paradisePalette.ts"

export type ParadiseCharacter = {
    name: string
    field: Record<string, number>
    stage: string
    myLab: boolean
    secret: boolean
    color?: string
    tamaPoses: TamaPose[]
    fieldPoses: TamaPose[]
}

type PoseLayer = { frame: number, position: [number, number] }
type TamaPose = { bodyFrame: number, eyes: PoseLayer | null, mouth: PoseLayer | null }
export type FaceFrames = { eyes?: number, mouth?: number }
export const poseCount = 20
export const fieldPoseCount = 24

export type ParadiseInspection = {
    body: ParadiseCharacter
    field: string
    eyeFolder?: string
    pose: number
    palette?: ParadisePalette
}

export type ParadiseSelection = { eyes: string } | { tama: string }
export type StoredInspection = { body: string, field: string, eyeFolder?: string }

export function storedRecord(value: unknown): Record<string, unknown> {
    return value !== null && typeof value === "object" ? value as Record<string, unknown> : {}
}

export function storedString(value: unknown) {
    return typeof value === "string" ? value : undefined
}

export function restoreOptions(value: unknown, allowed: readonly string[], fallback: string[]) {
    return Array.isArray(value)
        ? Array.from(new Set(value.filter((option): option is string => typeof option === "string" && allowed.includes(option))))
        : fallback
}

export function restorePose(value: unknown, max = poseCount) {
    return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= max ? value : 1
}

export function restoreSelection(value: unknown, spriteFolders: ReadonlySet<string>): ParadiseSelection | undefined {
    const stored = storedRecord(value)
    const eyes = storedString(stored.eyes)
    const tama = storedString(stored.tama)
    if (eyes && spriteFolders.has(eyes)) return {eyes}
    if (tama && spriteFolders.has(tama)) return {tama}
    return undefined
}

export function restoreInspection(value: unknown, spriteFolders: ReadonlySet<string>): StoredInspection | undefined {
    const stored = storedRecord(value)
    const body = storedString(stored.body)
    const field = storedString(stored.field)
    if (!body || !field || !spriteFolders.has(body)) return undefined
    return {body, field, eyeFolder: storedString(stored.eyeFolder)}
}

export const fieldOptions = Object.fromEntries(PARADISE_FIELDS.map(fieldName => [fieldName, fieldName]))

const fieldByKey = new Map<string, string>(PARADISE_FIELDS.map(field => [field.toLowerCase(), field]))

export function getSpriteFolder(character: ParadiseCharacter) {
    return getAssetSlug(character.name)
}

export function getAssetSlug(name: string) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export function getCharacterFields(character: ParadiseCharacter) {
    return Object.keys(character.field).flatMap(key => fieldByKey.get(key) ?? [])
}

export function getFieldGroups(characters: ParadiseCharacter[], fields: readonly string[], unique: boolean) {
    const groups = new Map<string, ParadiseCharacter[]>(PARADISE_FIELDS.map(field => [field, []]))
    const unassigned: ParadiseCharacter[] = []
    for (const character of characters) {
        const matching = getCharacterFields(character).filter(field => fields.includes(field))
        if (!matching.length) unassigned.push(character)
        for (const field of unique ? matching.slice(0, 1) : matching) {
            groups.get(field)?.push(character)
        }
    }
    groups.set("No field", unassigned)
    return Array.from(groups).filter(([, group]) => group.length > 0).map(([field, group]) => {
        const key = field.toLowerCase()
        group.sort((first, second) => (first.field[key] ?? 0) - (second.field[key] ?? 0))
        return {field, characters: group}
    })
}

export function getInspection(
    character: ParadiseCharacter, field: string, pose: number,
    comparisonTama?: ParadiseCharacter, eyes?: string, palette?: ParadisePalette
): ParadiseInspection {
    const body = comparisonTama ?? character
    const bodyFields = getCharacterFields(body)
    return {
        body,
        field: bodyFields.includes(field) ? field : (bodyFields.join(", ") || "No field"),
        eyeFolder: comparisonTama ? getSpriteFolder(character) : eyes,
        pose,
        palette
    }
}

export function sameInspection(previous: ParadiseInspection | undefined, next: ParadiseInspection) {
    return previous?.body === next.body && previous.field === next.field &&
        previous.eyeFolder === next.eyeFolder && previous.palette === next.palette &&
        previous.pose === next.pose
}

export function getCharacterStage(character: ParadiseCharacter) {
    return getSpriteFolder(character) === "bbmarutchi" ? PARADISE_STAGE_FILTER_OPTIONS.bbmarutchi : character.stage
}

export function restoreFaceFrames(value: unknown): FaceFrames {
    const stored = storedRecord(value)
    const frame = (value: unknown) =>
        typeof value === "number" && Number.isInteger(value) && value > 0 && value < poseCount ? value : undefined
    return {eyes: frame(stored.eyes), mouth: frame(stored.mouth)}
}

export function getFaceFrameOptions(poses: TamaPose[], layer: "eyes" | "mouth") {
    const frames = [...new Set(poses.flatMap(pose => pose[layer]?.frame ?? []))]
    frames.sort((a, b) => a - b)
    return frames
}

export function getDownloadFaceFrame(options: number[], selected?: number) {
    return selected !== undefined && selected > 0 && options.includes(selected) ? selected : undefined
}

export function getPoseSprite(character: ParadiseCharacter, kind: "tama" | "field", pose: number, spriteUrl: string,
                              eyeFolder?: string, faceFrames?: FaceFrames) {
    const poses = kind === "field" ? character.fieldPoses : character.tamaPoses
    const size = kind === "field" ? 32 : 64
    const folder = getSpriteFolder(character)
    const eyeSource = eyeFolder ?? folder
    const {bodyFrame, mouth, eyes} = poses[pose - 1]
    const makeLayer = (name: "body" | "mouth" | "eyes", {frame, position: [x, y]}: PoseLayer) => ({
        name,
        frame,
        url: spriteUrl + (name === "eyes" ? eyeSource : folder) + `/${name}_${kind}.png`,
        sourceX: frame * size,
        height: name === "body" ? size : size / 2,
        x,
        y,
        recolor: name !== "eyes"
    })
    const faceLayer = (name: "eyes" | "mouth", layer: PoseLayer | null) => {
        if (!layer) return null
        const frame = faceFrames
            ? getDownloadFaceFrame(getFaceFrameOptions(poses, name), faceFrames[name]) ?? layer.frame
            : layer.frame
        return makeLayer(name, {...layer, frame})
    }
    return {
        poses, size, folder, eyeSource,
        body: makeLayer("body", {frame: bodyFrame, position: [0, 0]}),
        mouth: faceLayer("mouth", mouth),
        eyes: faceLayer("eyes", eyes)
    }
}

export function getPoseLayers<T>({body, eyes, mouth}: { body: T, eyes: T | null, mouth: T | null }) {
    return [body, eyes, mouth].filter(layer => layer !== null)
}

export function getSelectedDevice(selectedFields: readonly string[]) {
    return Object.entries(PARADISE_DEVICE_FIELDS).find(([, fields]) =>
        fields.length === selectedFields.length && fields.every(field => selectedFields.includes(field))
    )?.[0]
}

export function filterParadiseCharacters(
    characters: ParadiseCharacter[], spriteFolders: ReadonlySet<string>,
    selectedFields: string[], selectedStages: string[], includeMyLab: boolean, showAllTamaFields: boolean
) {
    const matchesFields = (character: ParadiseCharacter) =>
        checkFilterPasses([character], selectedFields, fieldOptions, getCharacterFields)
    const matchesStage = (character: ParadiseCharacter) =>
        checkFilterPasses([character], selectedStages, PARADISE_STAGE_FILTER_OPTIONS, entry =>
            entry.secret ? PARADISE_STAGE_FILTER_OPTIONS.secret : getCharacterStage(entry))
    const eyeCharacters = characters.filter(character =>
        getCharacterStage(character) === PARADISE_STAGE_FILTER_OPTIONS.adult &&
        spriteFolders.has(getSpriteFolder(character)) && character.tamaPoses.some(pose => pose.eyes !== null) &&
        (includeMyLab || (!character.myLab && matchesFields(character)))
    )
    const visibleCharacters = characters.filter(character =>
        (includeMyLab || !character.myLab) &&
        matchesFields(character) &&
        matchesStage(character)
    )
    const tamaChoices = (showAllTamaFields ? characters.filter(matchesStage) : visibleCharacters)
        .filter(character => spriteFolders.has(getSpriteFolder(character)))
    return {eyeCharacters, visibleCharacters, tamaChoices}
}

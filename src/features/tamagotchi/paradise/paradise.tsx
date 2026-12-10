import {
    type ChangeEvent,
    type CSSProperties,
    type Dispatch,
    type MouseEvent,
    type ReactNode,
    type SetStateAction,
    useEffect,
    useId,
    useLayoutEffect,
    useMemo,
    useRef,
    useState
} from "react"
import {createPortal} from "react-dom"
import {ArrowLeftIcon, ArrowRightIcon, CircleBackslashIcon} from "@radix-ui/react-icons"
import {fetchJson, getPortalRoot} from "../../../global/functions.ts"
import useTooltip from "../../../global/useTooltip.ts"
import {useStoredSetting} from "../../../global/useStoredSetting.ts"
import {PARADISE_DEVICE_FIELDS, PARADISE_FIELDS, PARADISE_STAGE_FILTER_OPTIONS} from "../tamaConstants.ts"
import TamaFilters from "../TamaFilters.tsx"
import {updateFilters} from "../tamaFilterFunctions.ts"
import {
    downloadParadiseSprite,
    type ParadisePalette,
    useParadiseFrame,
    useParadiseTileVisibility
} from "./paradisePalette.ts"
import "../../../global/AGGridTable.css"
import "../../../global/Global.css"
import "./Paradise.css"
import {
    type FaceFrames,
    fieldOptions,
    fieldPoseCount,
    filterParadiseCharacters,
    getAssetSlug,
    getDownloadFaceFrame,
    getFaceFrameOptions,
    getFieldGroups,
    getInspection,
    getPoseLayers,
    getPoseSprite,
    getSelectedDevice,
    getSpriteFolder,
    type ParadiseCharacter,
    type ParadiseInspection,
    type ParadiseSelection,
    poseCount,
    restoreFaceFrames,
    restoreInspection,
    restoreOptions,
    restorePose,
    restoreSelection,
    sameInspection,
    type StoredInspection,
    storedString
} from "./paradiseModel.ts"

type ParadisePanel = "filters" | "eyes" | "tama" | "color" | "download" | null

const paradiseUrl = import.meta.env.BASE_URL + "paradise/"
const spriteUrl = paradiseUrl + "sprites/"
const iconUrl = paradiseUrl + "icons/"
const panelNames = new Set<unknown>(["filters", "eyes", "color", "tama", "download", null])
const deviceOptions = Object.fromEntries(Object.keys(PARADISE_DEVICE_FIELDS).map(device => [device, device]))
const spriteFolders = new Set(
    Object.keys(import.meta.glob("/public/paradise/sprites/*/body_tama.png"))
        .map(path => path.slice("/public/paradise/sprites/".length, -"/body_tama.png".length))
)
const tamaSprites = new Set(
    Object.keys(import.meta.glob("/public/paradise/sprites/*/sprite_field.png")).map(path => path.slice("/public/".length))
)

function fieldRowsNeedStacking(rows: Element | null, availableWidth: number) {
    if (!rows || rows.getClientRects().length === 0) {
        return false
    }

    let headingWidth = 0
    let tileRowWidth = 0
    for (const row of rows.children) {
        const [heading, tiles] = row.children
        const firstTile = tiles.firstElementChild
        if (!firstTile) {
            continue
        }

        const tileStyle = getComputedStyle(tiles)
        const tileGap = Number.parseFloat(tileStyle.columnGap)
        const tilePadding = Number.parseFloat(tileStyle.paddingInlineStart) + Number.parseFloat(tileStyle.paddingInlineEnd)
        const tileCount = tiles.children.length
        headingWidth = Math.max(headingWidth, heading.getBoundingClientRect().width)
        tileRowWidth = Math.max(tileRowWidth,
            firstTile.getBoundingClientRect().width * tileCount + tileGap * (tileCount - 1) + tilePadding
        )
    }

    const rowStyle = getComputedStyle(rows)
    const rowPadding = Number.parseFloat(rowStyle.paddingInlineStart) + Number.parseFloat(rowStyle.paddingInlineEnd)
    return headingWidth + tileRowWidth + rowPadding + Number.parseFloat(rowStyle.columnGap) > availableWidth
}

function handleFilterChange(event: ChangeEvent<HTMLInputElement>, setSelection: Dispatch<SetStateAction<string[]>>) {
    const {value, checked} = event.currentTarget
    setSelection(previous => updateFilters(value, checked, previous))
}

export default function Paradise({gridScale, onResetZoom, onSelectionSummaryChange}: {
    gridScale: number
    onResetZoom: () => void
    onSelectionSummaryChange: (summary: string) => void
}) {
    const {characters, loadFailed, palettes, paletteLoadFailed} = useParadiseAssets()
    const [selectedFields, setSelectedFields] = useStoredSetting("paradise.fields", [...PARADISE_FIELDS] as string[],
        value => restoreOptions(value, PARADISE_FIELDS, [...PARADISE_FIELDS]))
    const [selectedStages, setSelectedStages] = useStoredSetting<string[]>("paradise.stages", [PARADISE_STAGE_FILTER_OPTIONS.adult],
        value => restoreOptions(value, Object.values(PARADISE_STAGE_FILTER_OPTIONS), [PARADISE_STAGE_FILTER_OPTIONS.adult]))
    const [includeMyLab, setIncludeMyLab] = useStoredSetting("paradise.myLab", false, value => value === true)
    const [openPanel, setOpenPanel] = useStoredSetting<ParadisePanel>("paradise.panel", "filters", value =>
        panelNames.has(value) ? value as ParadisePanel : "filters")
    const [paletteName, setSelectedPalette] = useStoredSetting<string | undefined>("paradise.palette", undefined, storedString)
    const [selection, setSelection] = useStoredSetting<ParadiseSelection | undefined>("paradise.selection", undefined, value => restoreSelection(value, spriteFolders))
    const [storedInspection, setInspection] = useStoredSetting<StoredInspection | undefined>("paradise.inspection", undefined, value => restoreInspection(value, spriteFolders))
    const [pose, setPose] = useStoredSetting("paradise.pose", 1, restorePose)
    const [downloadPose, setDownloadPose] = useStoredSetting("paradise.downloadPose", 1, restorePose)
    const [fieldPose, setFieldPose] = useStoredSetting("paradise.fieldPose", 1, value => restorePose(value, fieldPoseCount))
    const [downloadFace, setDownloadFace] = useStoredSetting<FaceFrames>("paradise.downloadFace", {}, restoreFaceFrames)
    const [fieldFace, setFieldFace] = useStoredSetting<FaceFrames>("paradise.fieldFace", {}, restoreFaceFrames)
    const selectedPalette = palettes.find(palette => palette.name === paletteName && palette.colors.length > 0)
    const {selectedEyeSprite, selectedTama, inspection} = getParadiseSelection(characters, selection, storedInspection, pose, selectedPalette)
    const selectedEyeName = characters?.find(character => getSpriteFolder(character) === selectedEyeSprite)?.name
    const selectionSummary = [
        selectedEyeName && `Eyes: ${selectedEyeName}`,
        selectedPalette && `Color: ${selectedPalette.name}`,
        selectedTama && `Body: ${selectedTama.name}`
    ].filter(Boolean).join(" | ")
    const [stackEyeHeadings, setStackEyeHeadings] = useState(false)
    const [stackTamaHeadings, setStackTamaHeadings] = useState(false)
    const [stackMainHeadings, setStackMainHeadings] = useState(false)
    const galleriesRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        onSelectionSummaryChange(selectionSummary)
    }, [onSelectionSummaryChange, selectionSummary])

    useEffect(() => () => onSelectionSummaryChange(""), [onSelectionSummaryChange])

    useLayoutEffect(() => {
        const galleries = galleriesRef.current
        if (!galleries) {
            return
        }

        const eyeRows = galleries.querySelector(".paradise-eyes-layout > .paradise-field-rows")
        const tamaRows = galleries.querySelector(".paradise-tama-panel .paradise-field-rows")
        const mainRows = galleries.querySelector(":scope > .paradise-field-rows")
        const updateHeadingLayout = () => {
            const availableWidth = galleries.clientWidth
            setStackEyeHeadings(fieldRowsNeedStacking(eyeRows, availableWidth))
            setStackTamaHeadings(fieldRowsNeedStacking(tamaRows, availableWidth))
            setStackMainHeadings(fieldRowsNeedStacking(mainRows, availableWidth))
        }

        updateHeadingLayout()
        const observer = new ResizeObserver(updateHeadingLayout)
        observer.observe(galleries)
        return () => observer.disconnect()
    }, [characters, gridScale, includeMyLab, loadFailed, openPanel, selectedFields, selectedStages, selectedTama])


    function handleMyLabChange(event: ChangeEvent<HTMLInputElement>) {
        const {checked} = event.currentTarget
        setIncludeMyLab(checked)
        if (checked) {
            const {secret} = PARADISE_STAGE_FILTER_OPTIONS
            setSelectedStages(previous => previous.includes(secret) ? previous : [...previous, secret])
        }
    }

    function changeSelection(next?: ParadiseSelection) {
        setSelection(next)
    }

    function resetSavedSettings() {
        onResetZoom()
        setSelectedFields([...PARADISE_FIELDS])
        setSelectedStages([PARADISE_STAGE_FILTER_OPTIONS.adult])
        setIncludeMyLab(false)
        setOpenPanel("filters")
        setSelectedPalette(undefined)
        setSelection(undefined)
        setInspection(undefined)
        setPose(1)
        setDownloadPose(1)
        setFieldPose(1)
        setDownloadFace({})
        setFieldFace({})
    }

    const selectedDevice = getSelectedDevice(selectedFields)
    const showAllTamaFields = includeMyLab && selectedDevice === "Neon Planets"
    const {eyeCharacters, visibleCharacters, tamaChoices} = useMemo(() =>
            filterParadiseCharacters(characters ?? [], spriteFolders, selectedFields, selectedStages, includeMyLab, showAllTamaFields),
        [characters, includeMyLab, selectedFields, selectedStages, showAllTamaFields]
    )

    if (loadFailed) {
        return <p role={"alert"}>Could not load Tamagotchi Paradise sprites.</p>
    }
    if (!characters) {
        return <output>Loading Tamagotchi Paradise sprites…</output>
    }

    const tamaFields = showAllTamaFields ? PARADISE_FIELDS : selectedFields
    const eyeFields = includeMyLab ? PARADISE_FIELDS : selectedFields
    const mainCharacters = selectedTama ? eyeCharacters : visibleCharacters
    const mainFields = selectedTama ? eyeFields : selectedFields

    return (
        <>
            <form id={"paradise-reset-form"} hidden onSubmit={event => {
                event.preventDefault()
                resetSavedSettings()
            }}/>
            <div
                className={"gallery-background paradise-galleries"}
                ref={galleriesRef}
                style={{"--paradise-grid-scale": gridScale} as CSSProperties}
            >
                <section className={"gallery-item-background paradise-panels"} aria-label={"Paradise controls"}>
                    <div className={"paradise-panel-tabs"}>
                        <button
                            type="button"
                            className={"paradise-panel-tab"}
                            id={"paradise-filters-tab"}
                            aria-expanded={openPanel === "filters"}
                            aria-controls={"paradise-filters-panel"}
                            onClick={() => setOpenPanel(previous => previous === "filters" ? null : "filters")}
                        >
                            Settings
                        </button>
                        <button
                            type="button"
                            className={"paradise-panel-tab"}
                            id={"paradise-eyes-tab"}
                            aria-expanded={openPanel === "eyes"}
                            aria-controls={"paradise-eyes-panel"}
                            onClick={() => setOpenPanel(previous => previous === "eyes" ? null : "eyes")}
                        >
                            Eyes
                        </button>
                        <button
                            type="button"
                            className={"paradise-panel-tab"}
                            id={"paradise-color-tab"}
                            aria-expanded={openPanel === "color"}
                            aria-controls={"paradise-color-panel"}
                            onClick={() => setOpenPanel(previous => previous === "color" ? null : "color")}
                        >
                            Color
                        </button>
                        <button
                            type="button"
                            className={"paradise-panel-tab"}
                            id={"paradise-tama-tab"}
                            aria-expanded={openPanel === "tama"}
                            aria-controls={"paradise-tama-panel"}
                            onClick={() => setOpenPanel(previous => previous === "tama" ? null : "tama")}
                        >
                            Tama
                        </button>
                        <button
                            type="button"
                            className={"paradise-panel-tab"}
                            id={"paradise-download-tab"}
                            aria-expanded={openPanel === "download"}
                            aria-controls={"paradise-download-panel"}
                            onClick={() => setOpenPanel(previous => previous === "download" ? null : "download")}
                        >
                            Download
                        </button>
                    </div>
                    <section
                        className={"padding-css paradise-filters-panel"}
                        id={"paradise-filters-panel"}
                        aria-labelledby={"paradise-filters-tab"}
                        hidden={openPanel !== "filters"}
                    >
                        <div className={"filter-grid"}>
                            <TamaFilters
                                title={"Device"}
                                options={deviceOptions}
                                selectedOptions={selectedDevice ? [selectedDevice] : []}
                                onChange={event => {
                                    const device = event.currentTarget.value as keyof typeof PARADISE_DEVICE_FIELDS
                                    setSelectedFields([...PARADISE_DEVICE_FIELDS[device]])
                                }}
                                radioName={"paradise-device"}
                            />
                            <TamaFilters
                                title={"Fields"}
                                options={fieldOptions}
                                selectedOptions={selectedFields}
                                onChange={event => handleFilterChange(event, setSelectedFields)}
                                onToggleAll={() => setSelectedFields(previous => previous.length === PARADISE_FIELDS.length ? [] : [...PARADISE_FIELDS])}
                            />
                            <TamaFilters
                                title={"Stages"}
                                options={PARADISE_STAGE_FILTER_OPTIONS}
                                selectedOptions={selectedStages}
                                onChange={event => handleFilterChange(event, setSelectedStages)}
                            />
                            <label htmlFor={"paradise-my-lab"}><strong>My Lab:</strong></label>
                            <div className={"filter-row"}>
                                <input
                                    id={"paradise-my-lab"}
                                    type="checkbox"
                                    checked={includeMyLab}
                                    onChange={handleMyLabChange}
                                />
                            </div>
                            <SpriteFrameSetting label={"Pose"} frame={pose} max={poseCount} onChange={setPose}/>
                        </div>
                    </section>
                    <ParadisePickerPanel kind={"eyes"} active={openPanel === "eyes"} selectionIsDefault={selection === undefined}
                                         selectedName={selectedEyeName} hasChoices={eyeCharacters.length > 0}
                                         onReset={changeSelection}>
                        <ParadiseFieldRows characters={eyeCharacters} selectedFields={eyeFields} selectedEyeSprite={selectedEyeSprite}
                                           pose={pose} stackHeadings={stackEyeHeadings}
                                           onSelectEyes={eyes => changeSelection(selectedEyeSprite === eyes ? undefined : {eyes})}/>
                    </ParadisePickerPanel>
                    <ParadisePickerPanel kind={"tama"} active={openPanel === "tama"} selectionIsDefault={selection === undefined}
                                         hasChoices={tamaChoices.length > 0} onReset={changeSelection}>
                        <ParadiseFieldRows characters={tamaChoices} selectedFields={tamaFields} stackHeadings={stackTamaHeadings}
                                           selectedTama={selectedTama}
                                           onSelectTama={tama => changeSelection(selectedTama === tama ? undefined : {tama: getSpriteFolder(tama)})}/>
                    </ParadisePickerPanel>
                    <section
                        className={"paradise-color-panel"}
                        id={"paradise-color-panel"}
                        aria-labelledby={"paradise-color-tab"}
                        hidden={openPanel !== "color"}
                    >
                        <ParadiseColorOptions palettes={palettes} selectedPalette={selectedPalette}
                                              loadFailed={paletteLoadFailed} onSelect={setSelectedPalette}/>
                    </section>
                    <section
                        className={"paradise-inspection"}
                        id={"paradise-download-panel"}
                        aria-labelledby={"paradise-download-tab"}
                        hidden={openPanel !== "download"}
                    >
                        {openPanel === "download" && (inspection ? (
                            <ParadiseDetails
                                inspection={inspection}
                                characters={characters}
                                palettes={palettes}
                                downloadPose={downloadPose}
                                onPoseChange={setDownloadPose}
                                fieldPose={fieldPose}
                                onFieldPoseChange={setFieldPose}
                                downloadFace={downloadFace}
                                setDownloadFace={setDownloadFace}
                                fieldFace={fieldFace}
                                setFieldFace={setFieldFace}
                            />
                        ) : (
                            <p>Select a Tama below ↓</p>
                        ))}
                    </section>
                </section>
                <ParadiseFieldRows
                    characters={mainCharacters}
                    selectedFields={mainFields}
                    selectedEyeSprite={selectedEyeSprite}
                    pose={pose}
                    comparisonTama={selectedTama}
                    palette={selectedPalette}
                    stackHeadings={stackMainHeadings}
                    activeInspection={inspection}
                    onInspect={detail => {
                        if (sameInspection(inspection, detail)) {
                            setInspection(undefined)
                            return
                        }
                        setInspection({
                            body: getSpriteFolder(detail.body),
                            field: detail.field,
                            eyeFolder: detail.eyeFolder
                        })
                        setOpenPanel("download")
                        galleriesRef.current?.scrollTo({top: 0})
                    }}
                />
                {mainCharacters.length === 0 && (
                    <output className={"padding-css"}>
                        {selectedTama ? "No eyes match the selected filters." : "No Tamagotchi match the selected filters."}
                    </output>
                )}
            </div>
            <cite className={"cite-planner paradise-credit"}>
                <span>
                    Created with work by Caralynx and Scalynko from{" "}
                    <a href={"https://tamaparagenerator.streamlit.app"} target={"_blank"} rel={"noopener noreferrer"}>
                        TamaParaGenerator
                    </a>, and Mameise'{" "}
                    <a href={"https://mameise.github.io/Paramix-Studio/"} target={"_blank"} rel={"noopener noreferrer"}>
                        Paramix Studio
                    </a>.{" "}
                    Last updated <time dateTime={"2026-12-10"}>2026-12-10</time>
                </span>
            </cite>
        </>
    )
}

function getParadiseSelection(
    characters: ParadiseCharacter[] | null, selection: ParadiseSelection | undefined,
    storedInspection: StoredInspection | undefined, pose: number, palette: ParadisePalette | undefined
) {
    const selectedEyeSprite = selection && "eyes" in selection ? selection.eyes : undefined
    const selectedTama = selection && "tama" in selection
        ? characters?.find(character => getSpriteFolder(character) === selection.tama) : undefined
    const inspectedBody = storedInspection && characters?.find(character => getSpriteFolder(character) === storedInspection.body)
    const previewBody = selectedTama ?? inspectedBody
    const previewEyes = selectedTama ? storedInspection?.eyeFolder : selectedEyeSprite
    const inspection = storedInspection && previewBody
        ? getInspection(previewBody, storedInspection.field, pose, undefined, previewEyes, palette)
        : undefined
    return {selectedEyeSprite, selectedTama, inspection}
}

function useParadiseAssets() {
    const [characters, setCharacters] = useState<ParadiseCharacter[] | null>(null)
    const [loadFailed, setLoadFailed] = useState(false)
    const [palettes, setPalettes] = useState<ParadisePalette[]>([])
    const [paletteLoadFailed, setPaletteLoadFailed] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        async function loadCharacters() {
            try {
                const data = await fetchJson<ParadiseCharacter[]>(paradiseUrl + "tamagotchi.json", controller.signal)
                setCharacters(data)
            } catch {
                if (!controller.signal.aborted) {
                    setLoadFailed(true)
                }
            }
        }

        void loadCharacters()
        void fetchJson<ParadisePalette[]>(paradiseUrl + "palettes.json", controller.signal).then(data => {
            if (!controller.signal.aborted) {
                setPalettes(data)
            }
        }).catch(() => {
            if (!controller.signal.aborted) {
                setPaletteLoadFailed(true)
            }
        })
        return () => controller.abort()
    }, [])

    return {characters, loadFailed, palettes, paletteLoadFailed}
}

function ParadisePickerPanel({kind, active, selectionIsDefault, hasChoices, selectedName, onReset, children}: {
    kind: "eyes" | "tama"
    active: boolean
    selectionIsDefault: boolean
    hasChoices: boolean
    selectedName?: string
    onReset: () => void
    children: ReactNode
}) {
    const isEyes = kind === "eyes"
    const resetLabel = isEyes ? "Default eyes" : "Default Tama"
    const emptyMessage = isEyes ? "No adult eyes match the selected fields." : "No available Tamas match the selected filters."
    const reset = <button type="button" className={"gallery-item paradise-eye-tile paradise-default-eyes"}
                          aria-label={resetLabel} aria-pressed={selectionIsDefault} title={resetLabel} onClick={() => onReset()}/>

    return (
        <section className={isEyes ? "paradise-eyes-panel" : "paradise-tama-panel"} id={`paradise-${kind}-panel`}
                 aria-labelledby={`paradise-${kind}-tab`} hidden={!active}>
            {active && <div className={"paradise-eyes-layout"}>
                {isEyes ? (
                    <div className={"paradise-eye-reset"}>
                        <output className={"paradise-selected-eye-name"}>{selectedName}</output>
                        {reset}
                    </div>
                ) : reset}
                {hasChoices ? children : <output className={"padding-css"}>{emptyMessage}</output>}
            </div>}
        </section>
    )
}

function ParadiseColorOptions({palettes, selectedPalette, loadFailed, onSelect}: {
    palettes: ParadisePalette[]
    selectedPalette?: ParadisePalette
    loadFailed: boolean
    onSelect: (name?: string) => void
}) {
    if (loadFailed) return <p role={"alert"}>Could not load Paradise colors.</p>
    if (!palettes.length) return <output>Loading Paradise colors…</output>

    return (
        <div className={"paradise-color-options"}>
            {palettes.map(palette => {
                const original = palette.colors.length === 0
                return (
                    <div className={"paradise-color-option"} key={palette.name}>
                        <span>{palette.name}</span>
                        <button type="button"
                                className={original ? "gallery-item paradise-eye-tile paradise-default-eyes" : "gallery-item paradise-eye-tile paradise-palette-tile"}
                                aria-label={palette.name} title={palette.name}
                                aria-pressed={original ? selectedPalette === undefined : selectedPalette === palette}
                                onClick={() => onSelect(original ? undefined : palette.name)}>
                            {Object.entries({
                                shadow: palette.colors[2],
                                shade: palette.colors[3],
                                base: palette.colors[4],
                                light: palette.colors[5],
                                highlight: palette.colors[6],
                                accent: palette.colors[7]
                            }).map(([slot, color]) => color && <span key={slot} style={{backgroundColor: color}}/>)}
                        </button>
                    </div>
                )
            })}
        </div>
    )
}

function SpriteFrameSetting({label, frame, max, onChange, displayFrame = frame, disabled = false}: {
    label: string, frame: number, max: number, onChange: (frame: number) => void, displayFrame?: number,
    disabled?: boolean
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
                    style={{visibility: frame === 1 ? "hidden" : undefined}}
                    onClick={() => onChange(1)}
                >
                    <CircleBackslashIcon aria-hidden={true}/>
                </button>
            </div>
        </>
    )
}

function ParadiseFieldRows({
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
}

function ParadiseDetails({
                             inspection, characters, palettes, downloadPose, onPoseChange, fieldPose, onFieldPoseChange,
                             downloadFace, setDownloadFace, fieldFace, setFieldFace
                         }: {
    inspection: ParadiseInspection
    characters: ParadiseCharacter[]
    palettes: ParadisePalette[]
    downloadPose: number
    onPoseChange: (pose: number) => void
    fieldPose: number
    onFieldPoseChange: (pose: number) => void
    downloadFace: FaceFrames
    setDownloadFace: Dispatch<SetStateAction<FaceFrames>>
    fieldFace: FaceFrames
    setFieldFace: Dispatch<SetStateAction<FaceFrames>>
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
            <ParadiseDownloadPreview body={body}
                                     eyeFolder={eyeFolder}
                                     palette={palette}
                                     color={color}
                                     kind={"tama"}
                                     pose={downloadPose}
                                     onPoseChange={onPoseChange}
                                     faceFrames={downloadFace}
                                     setFaceFrames={setDownloadFace}/>
            <ParadiseDownloadPreview body={body}
                                     eyeFolder={eyeFolder}
                                     palette={palette}
                                     color={color}
                                     kind={"field"}
                                     pose={fieldPose}
                                     onPoseChange={onFieldPoseChange}
                                     faceFrames={fieldFace}
                                     setFaceFrames={setFieldFace}/>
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
                                 }: {
    body: ParadiseCharacter
    eyeFolder?: string
    palette?: ParadisePalette
    color: string
    kind: "tama" | "field"
    pose: number
    onPoseChange: (pose: number) => void
    faceFrames: FaceFrames
    setFaceFrames: Dispatch<SetStateAction<FaceFrames>>
}) {
    const [downloading, setDownloading] = useState(false)
    const [downloadFailed, setDownloadFailed] = useState(false)
    const sprite = getPoseSprite(body, kind, pose, spriteUrl, eyeFolder, faceFrames)
    const {poses, size, folder, eyeSource, eyes} = sprite
    const label = kind === "field" ? "Field" : "Tama"

    async function handleDownload() {
        const layers = getPoseLayers(sprite)
        setDownloading(true)
        setDownloadFailed(false)
        try {
            const frameNumbers = [sprite.body, sprite.eyes, sprite.mouth].map(layer => layer ? layer.frame + 1 : 0)
            const filename = [folder, getAssetSlug(color), eyes ? eyeSource : "none", kind, ...frameNumbers].join("_")
            await downloadParadiseSprite(filename, layers, palette, size)
        } catch {
            setDownloadFailed(true)
        } finally {
            setDownloading(false)
        }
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
            <SpriteFrameSetting label={"Body"} frame={pose} max={poses.length}
                                displayFrame={sprite.body.frame + 1} onChange={onPoseChange}/>
            {(["eyes", "mouth"] as const).map(name => {
                const frames = getFaceFrameOptions(poses, name).filter(frame => frame > 0)
                const frame = getDownloadFaceFrame(frames, faceFrames[name])
                const displayedFrame = sprite[name]?.frame ?? frame
                return <SpriteFrameSetting key={name} label={name === "eyes" ? "Eyes" : "Mouth"}
                                           frame={displayedFrame ? frames.indexOf(displayedFrame) + 2 : 1}
                                           max={frames.length + 1}
                                           displayFrame={displayedFrame === undefined ? 1 : displayedFrame + 1}
                                           disabled={!sprite[name]}
                                           onChange={index => setFaceFrames(previous => ({
                                               ...previous,
                                               [name]: frames[index - 2]
                                           }))}/>
            })}
            <button type="button" className={"gallery-item-background paradise-download-button"}
                    disabled={downloading} onClick={() => void handleDownload()}>
                {downloading ? "Preparing" : "Download"}<br/>{label} sprite
            </button>
            {downloadFailed && <p role={"alert"}>Could not download the {label.toLowerCase()} sprite.</p>}
        </div>
    )
}

function ParadiseDetailSprite({character}: { character: ParadiseCharacter }) {
    const folder = getSpriteFolder(character)
    if (!spriteFolders.has(folder)) return null
    const standalone = tamaSprites.has(`paradise/sprites/${folder}/sprite_field.png`)
    const size = standalone ? 32 : 64
    return (
        <span className={"paradise-inspection-icon"} aria-hidden={true}>
            <img
                src={spriteUrl + folder + (standalone ? "/sprite_field.png" : "/body_tama.png")}
                alt={""}
                width={size}
                height={size}
                style={{transform: `scale(${16 / size})`}}
            />
        </span>
    )
}

function ParadiseTileTooltip({as: Container = "div", children, ...props}: {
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
        if (hoveredTile && (!hoveredTile.element.isConnected ||
            hoveredTile.element.dataset.tamaTooltip !== hoveredTile.name)) {
            targetRef.current = null
            setHoveredTile(undefined)
            handleMouseLeave()
        }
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

type ParadiseTilePick = {label: string, selected: boolean, onClick: () => void, centerEyes?: boolean}

function ParadiseTile({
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
    const hasSprite = spriteFolders.has(getSpriteFolder(character))
    const {tileRef, nearViewport} = useParadiseTileVisibility(Boolean(hasSprite && palette?.colors.length))
    const eyeSuffix = tooltipName === name ? "" : ` with ${tooltipName}'s eyes`

    return (
        <li
            className={pick ? "gallery-item paradise-eye-tile" : "gallery-item paradise-character-tile"}
            ref={tileRef}
            data-tama-tooltip={tooltipName}
        >
            {hasSprite ? (
                <ParadiseTileSprite character={character} kind={kind} pose={pose} palette={palette} pick={pick}
                                    selectedEyeSprite={selectedEyeSprite} tooltipName={tooltipName}
                                    faceFrames={faceFrames} nearViewport={nearViewport}/>
            ) : <span className={"paradise-missing-sprite"}>{name}</span>}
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

function ParadiseTileSprite({character, kind, pose, palette, pick, selectedEyeSprite, tooltipName, faceFrames, nearViewport}: {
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
        folder,
        body,
        mouth,
        eyes
    } = getPoseSprite(character, kind, pose, spriteUrl, eyePreview ? undefined : selectedEyeSprite, faceFrames)
    const bodyFrame = useParadiseFrame(body.url, palette, body.sourceX, size, nearViewport)
    const mouthFrame = useParadiseFrame(mouth?.url, palette, mouth?.sourceX ?? 0, size, nearViewport)
    const standalonePath = `paradise/sprites/${folder}/sprite_field.png`
    const standaloneSprite = pick && !eyePreview && tamaSprites.has(standalonePath)
        ? import.meta.env.BASE_URL + standalonePath
        : undefined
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
            className={standaloneSprite || kind === "field" ? "paradise-sprite paradise-standalone-sprite" : "paradise-sprite"}
            role={"img"}
            aria-label={tooltipName}
            aria-hidden={Boolean(pick) || undefined}
        >
            {standaloneSprite ? (
                <img src={standaloneSprite} alt={""} width={32} height={32} loading={"lazy"}/>
            ) : (
                layers.map(layer => (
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
                ))
            )}
        </div>
    )
}

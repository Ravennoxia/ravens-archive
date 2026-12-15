import {
    type ChangeEvent,
    type CSSProperties,
    type Dispatch,
    Fragment,
    type ReactNode,
    type SetStateAction,
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState
} from "react"
import {useSpriteFrames} from "./useSpriteFrames.ts"
import {useJson} from "../paradiseAssets.ts"
import {paradiseUrl, spriteFolders, spriteUrl} from "./onlineLabSprites.ts"
import {ParadiseFieldRows} from "./OnlineLabGallery.tsx"
import {OnlineLabDetails} from "./OnlineLabDetails.tsx"
import {SpriteFrameControls} from "./SpriteFrameControls.tsx"
import {useStoredSetting} from "../../../../global/useStoredSetting.ts"
import {PARADISE_DEVICE_FIELDS, PARADISE_FIELDS, PARADISE_STAGE_FILTER_OPTIONS} from "../../tamaConstants.ts"
import TamaFilters from "../../TamaFilters.tsx"
import {updateFilters} from "../../tamaFilterFunctions.ts"
import type {ParadisePalette} from "./onlineLabPalette.ts"
import "../../../../global/AGGridTable.css"
import "../../../../global/Global.css"
import "./OnlineLab.css"
import {
    fieldOptions,
    filterParadiseCharacters,
    getInspection,
    getPoseSprite,
    getSelectedDevice,
    getSpriteFolder,
    type ParadiseCharacter,
    type ParadiseInspection,
    type ParadiseSelection,
    restoreInspection,
    restoreOptions,
    restoreSelection,
    sameInspection,
    type StoredInspection,
    storedString
} from "./onlineLabModel.ts"

type ParadisePanel = "filters" | "eyes" | "tama" | "color" | "download" | null

const panelNames = new Set<unknown>(["filters", "eyes", "color", "tama", "download", null])
const deviceOptions = Object.fromEntries(Object.keys(PARADISE_DEVICE_FIELDS).map(device => [device, device]))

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

export default function OnlineLab({gridScale, onResetZoom, onSelectionSummaryChange}: {
    gridScale: number
    onResetZoom: () => void
    onSelectionSummaryChange: (summary: string) => void
}) {
    const buildVersion = import.meta.env.VITE_BUILD_VERSION
    const dataVersion = buildVersion ? `?v=${buildVersion}` : ""
    const {data: characters, failed: loadFailed} = useJson<ParadiseCharacter[]>(paradiseUrl + "tamagotchi.json" + dataVersion)
    const {data: palettes = [], failed: paletteLoadFailed} = useJson<ParadisePalette[]>(paradiseUrl + "palettes.json" + dataVersion)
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
    const tamaFrames = useSpriteFrames("tama")
    const fieldFrames = useSpriteFrames("field")
    const {pose, faceFrames: tamaFace} = tamaFrames
    const selectedPalette = palettes.find(palette => palette.name === paletteName && palette.colors.length > 0)
    const {selectedEyeSprite, selectedTama, inspection} = useMemo(() =>
            getParadiseSelection(characters, selection, storedInspection, pose, selectedPalette),
        [characters, selection, storedInspection, pose, selectedPalette])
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

    const inspect = useCallback((detail: ParadiseInspection) => {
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
    }, [inspection, setInspection, setOpenPanel])

    function resetSavedSettings() {
        onResetZoom()
        setSelectedFields([...PARADISE_FIELDS])
        setSelectedStages([PARADISE_STAGE_FILTER_OPTIONS.adult])
        setIncludeMyLab(false)
        setOpenPanel("filters")
        setSelectedPalette(undefined)
        setSelection(undefined)
        setInspection(undefined)
        for (const frames of [tamaFrames, fieldFrames]) {
            frames.onPoseChange(1)
            frames.setFaceFrames({})
        }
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
    const settingsBody = selectedTama ?? inspection?.body ?? mainCharacters[0] ?? characters[0]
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
                            {settingsBody && (
                                <>
                                    <div className="paradise-pose-divider" aria-hidden="true"/>
                                    <SpriteFrameControls {...tamaFrames}
                                                         sprite={getPoseSprite(settingsBody, "tama", pose, spriteUrl, selectedEyeSprite, tamaFace)}/>
                                </>
                            )}
                        </div>
                    </section>
                    <ParadisePickerPanel kind={"eyes"}
                                         active={openPanel === "eyes"}
                                         selectionIsDefault={selection === undefined}
                                         selectedName={selectedEyeName}
                                         hasChoices={eyeCharacters.length > 0}
                                         onReset={() => setSelection(undefined)}
                                         onRandom={() => {
                                             const eyes = pickRandom(eyeCharacters.map(getSpriteFolder), selectedEyeSprite)
                                             if (eyes) setSelection({eyes})
                                         }}>
                        <ParadiseFieldRows characters={eyeCharacters}
                                           selectedFields={eyeFields}
                                           selectedEyeSprite={selectedEyeSprite}
                                           pose={pose}
                                           faceFrames={tamaFace}
                                           stackHeadings={stackEyeHeadings}
                                           onSelectEyes={eyes => setSelection(selectedEyeSprite === eyes ? undefined : {eyes})}/>
                    </ParadisePickerPanel>
                    <ParadisePickerPanel kind={"tama"}
                                         active={openPanel === "tama"}
                                         selectedName={selectedTama?.name}
                                         selectionIsDefault={selection === undefined}
                                         hasChoices={tamaChoices.length > 0}
                                         onReset={() => setSelection(undefined)}
                                         onRandom={() => {
                                             const tama = pickRandom(tamaChoices.map(getSpriteFolder), selectedTama && getSpriteFolder(selectedTama))
                                             if (tama) setSelection({tama})
                                         }}>
                        <ParadiseFieldRows characters={tamaChoices}
                                           selectedFields={tamaFields}
                                           stackHeadings={stackTamaHeadings}
                                           selectedTama={selectedTama}
                                           onSelectTama={tama => setSelection(selectedTama === tama ? undefined : {tama: getSpriteFolder(tama)})}/>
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
                            <OnlineLabDetails
                                inspection={inspection}
                                characters={characters}
                                palettes={palettes}
                                tamaFrames={tamaFrames}
                                fieldFrames={fieldFrames}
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
                    faceFrames={tamaFace}
                    comparisonTama={selectedTama}
                    palette={selectedPalette}
                    stackHeadings={stackMainHeadings}
                    activeInspection={inspection}
                    onInspect={inspect}
                />
                {mainCharacters.length === 0 && (
                    <output className={"padding-css"}>
                        {selectedTama ? "No eyes match the selected filters." : "No Tamagotchi match the selected filters."}
                    </output>
                )}
            </div>
            <cite className={"cite-planner cite-planner-filled"}>
                <span>
                    Created with work by{" "}
                    <a href={"https://x.com/GMMan_BZFlag"} target={"_blank"} rel={"noopener noreferrer"}>
                        Cyanic
                    </a>{" "}and Scalynko from{" "}
                    <a href={"https://tamaparagenerator.streamlit.app"} target={"_blank"} rel={"noopener noreferrer"}>
                        TamaParaGenerator
                    </a>, and Mameise's{" "}
                    <a href={"https://mameise.github.io/Paramix-Studio/"} target={"_blank"} rel={"noopener noreferrer"}>
                        Paramix Studio
                    </a>.{" "}
                    Last updated <time dateTime={"2026-12-15"}>2026-12-15</time>
                </span>
            </cite>
        </>
    )
}

function getParadiseSelection(
    characters: ParadiseCharacter[] | undefined, selection: ParadiseSelection | undefined,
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

function RandomPickerButton({disabled, onClick}: {disabled: boolean, onClick: () => void}) {
    return (
        <button type="button" className="gallery-item paradise-eye-tile"
                aria-label="Random" title="Random" disabled={disabled} onClick={onClick}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <rect x="2" y="2" width="16" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="6" cy="6" r="1.3" fill="currentColor"/>
                <circle cx="10" cy="10" r="1.3" fill="currentColor"/>
                <circle cx="14" cy="14" r="1.3" fill="currentColor"/>
            </svg>
        </button>
    )
}

function pickRandom(choices: string[], current?: string) {
    const alternatives = [...new Set(choices)].filter(choice => choice !== current)
    const pool = alternatives.length ? alternatives : choices
    return pool[Math.floor(Math.random() * pool.length)]
}

function ParadisePickerPanel({kind, active, selectionIsDefault, hasChoices, selectedName, onReset, onRandom, children}: {
    kind: "eyes" | "tama"
    active: boolean
    selectionIsDefault: boolean
    hasChoices: boolean
    selectedName?: string
    onReset: () => void
    onRandom: () => void
    children: ReactNode
}) {
    const isEyes = kind === "eyes"
    const resetLabel = isEyes ? "Default eyes" : "Default Tama"
    const emptyMessage = isEyes ? "No adult eyes match the selected fields." : "No available Tamas match the selected filters."
    const controls = <div className="paradise-picker-actions">
        <button type="button"
                          className={"gallery-item paradise-eye-tile paradise-default-eyes"}
                          aria-label={resetLabel}
                          aria-pressed={selectionIsDefault}
                          title={resetLabel}
                          onClick={onReset}/>
        <RandomPickerButton disabled={!hasChoices} onClick={onRandom}/>
    </div>

    return (
        <section className={isEyes ? "paradise-eyes-panel" : "paradise-tama-panel"} id={`paradise-${kind}-panel`}
                 aria-labelledby={`paradise-${kind}-tab`} hidden={!active}>
            {active && <div className={"paradise-eyes-layout"}>
                <div className={"paradise-eye-reset"}>
                        <output className={"paradise-selected-eye-name"}>{!selectionIsDefault && selectedName}</output>
                    {controls}
                </div>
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
                    <Fragment key={palette.name}>
                    <div className={"paradise-color-option"}>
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
                    {original && <div className="paradise-color-option">
                        <output>{selectedPalette?.name}</output>
                        <RandomPickerButton
                                disabled={!palettes.some(option => option.colors.length)}
                                onClick={() => {
                                    const name = pickRandom(palettes.filter(option => option.colors.length).map(option => option.name), selectedPalette?.name)
                                    if (name) onSelect(name)
                                }}/>
                    </div>}
                    </Fragment>
                )
            })}
        </div>
    )
}

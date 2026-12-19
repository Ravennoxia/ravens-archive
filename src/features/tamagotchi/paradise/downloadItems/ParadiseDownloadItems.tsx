import {useEffect, useMemo, useRef, useState} from "react"
import {PARADISE_DOWNLOAD_ITEM_LIMIT} from "../../../../global/constants.ts"
import {useStoredSetting} from "../../../../global/useStoredSetting.ts"
import {useJson} from "../paradiseAssets.ts"
import "./ParadiseDownloadItems.css"

const downloadsUrl = import.meta.env.BASE_URL + "paradise/downloads/"
const sources = ["My Lab", "Lab", "Researcher"] as const
const types = ["Food", "Snack", "Deco", "Toy"] as const
const infoOrder = ["Head", "Face", "Body", "Large", "Small"]

type DownloadItem = {
    name: string
    source: typeof sources[number]
    type: typeof types[number]
    info: string | null
}

function itemImageName(name: string) {
    const words = name.replaceAll("'", "").match(/[a-z0-9]+/gi) ?? []
    return words.map((word, index) =>
        index === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join("") + ".png"
}

function groupItems(items: DownloadItem[]) {
    return sources.map(source => ({
        source,
        sections: types.flatMap(type => {
            const matching = items.filter(item => item.source === source && item.type === type)
            if (!matching.length) return []

            matching.sort((first, second) =>
                infoOrder.indexOf(first.info ?? "") - infoOrder.indexOf(second.info ?? "")
            )
            const tiles = matching.map(({name, info}, index) => ({
                name,
                imageUrl: downloadsUrl + "images/" + itemImageName(name),
                label: source === "My Lab" ? name.replace(/^Homemade /, "") : name,
                hasDivider: index > 0 && matching[index - 1].info !== info
            }))
            return [{type, tiles}]
        })
    }))
}

function balanceLines<T>(tiles: T[], capacity: number): T[][] {
    const lineCount = Math.ceil(tiles.length / capacity)
    const itemsPerLine = Math.floor(tiles.length / lineCount)
    const extraItems = tiles.length % lineCount
    return Array.from({length: lineCount}, (_, index) => {
        const start = index * itemsPerLine + Math.min(index, extraItems)
        const size = itemsPerLine + Number(index < extraItems)
        return tiles.slice(start, start + size)
    })
}

function DownloadItemLine({tiles, selectedNames, onToggle}: {
    tiles: {name: string, imageUrl: string, label: string, hasDivider: boolean}[]
    selectedNames: ReadonlySet<string>
    onToggle: (name: string) => void
}) {
    return (
        <div className="paradise-download-line">
            {tiles.map(({name, imageUrl, label, hasDivider}) => (
                <button
                    key={name}
                    type="button"
                    className={hasDivider
                        ? "paradise-download-item gallery-item-background paradise-download-info-divider"
                        : "paradise-download-item gallery-item-background"}
                    aria-pressed={selectedNames.has(name)}
                    onClick={() => onToggle(name)}
                >
                    <img src={imageUrl} alt="" loading="lazy"/>
                    <span>{label}</span>
                </button>
            ))}
        </div>
    )
}

export default function ParadiseDownloadItems({onSelectionCountChange}: {onSelectionCountChange: (count: number) => void}) {
    const {data: items, failed} = useJson<DownloadItem[]>(downloadsUrl + "items.json")
    const [selectedNames, setSelectedNames] = useStoredSetting<string[]>("paradise.downloadItems.selection", [], value =>
        Array.isArray(value) ? [...new Set(value.filter((name): name is string => typeof name === "string"))] : []
    )
    const selectedNameSet = useMemo(() => new Set(selectedNames), [selectedNames])
    const selectedCount = items?.filter(item => selectedNameSet.has(item.name)).length ?? 0
    const [rowCapacity, setRowCapacity] = useState(1)
    const groups = useMemo(() => items ? groupItems(items) : [], [items])
    const galleries = useMemo(() => groups.map(({source, sections}) => ({
        source,
        sections: sections.map(({type, tiles}) => ({type, lines: balanceLines(tiles, rowCapacity)}))
    })), [groups, rowCapacity])
    const galleryRef = useRef<HTMLDivElement>(null)
    const resetDialogRef = useRef<HTMLDialogElement>(null)
    const resetQuestionRef = useRef<HTMLParagraphElement>(null)

    useEffect(() => {
        onSelectionCountChange(selectedCount)
    }, [onSelectionCountChange, selectedCount])

    useEffect(() => () => onSelectionCountChange(0), [onSelectionCountChange])

    useEffect(() => {
        const gallery = galleryRef.current
        if (!gallery) return

        const observer = new ResizeObserver(([entry]) => {
            const style = getComputedStyle(gallery)
            const tileWidth = Number.parseFloat(style.getPropertyValue("--download-tile-width"))
            const gap = Number.parseFloat(style.columnGap)
            setRowCapacity(Math.max(1, Math.floor((entry.contentRect.width + gap) / (tileWidth + gap))))
        })
        observer.observe(gallery)
        return () => observer.disconnect()
    }, [items])

    function toggleItem(name: string) {
        setSelectedNames(previous => previous.includes(name)
            ? previous.filter(selectedName => selectedName !== name)
            : [...previous, name]
        )
    }

    if (failed) return <p role="alert">Couldn’t load Paradise Download Items.</p>
    if (!items) return <output>Loading Paradise Download Items…</output>

    return (
        <main className="paradise-download-page" aria-label="Paradise Download Items">
            <form id="paradise-download-reset" onSubmit={event => {
                event.preventDefault()
                resetDialogRef.current?.showModal()
                resetQuestionRef.current?.focus()
            }}/>
            <dialog ref={resetDialogRef} className="paradise-download-reset-dialog gallery-item-background"
                    aria-labelledby="paradise-download-reset-question">
                <p id="paradise-download-reset-question" ref={resetQuestionRef} tabIndex={-1}>
                    Are you sure you want to reset your selection?
                </p>
                <form method="dialog" className="paradise-download-reset-actions">
                    <button type="submit" onClick={() => setSelectedNames([])}>Yes</button>
                    <button type="submit">No</button>
                </form>
            </dialog>
            <div className="paradise-download-content">
                <p className="paradise-download-note">
                    Paradise has a limit of {PARADISE_DOWNLOAD_ITEM_LIMIT} download items. This page is for planning which
                    ones you want on your device.
                </p>
                {galleries.map(({source, sections}, index) => (
                    <section key={source} aria-labelledby={`download-source-${index}`}>
                        <h2 id={`download-source-${index}`} className="paradise-download-source">{source}</h2>
                        <div ref={index === 0 ? galleryRef : undefined} className="paradise-download-gallery gallery-background">
                            {sections.map(({type, lines}) => (
                                <div key={type} className="paradise-download-row">
                                    <h3 className="paradise-download-type">{type}</h3>
                                    <div className="paradise-download-tiles">
                                        {lines.map(line => (
                                            <DownloadItemLine key={line[0].name} tiles={line}
                                                              selectedNames={selectedNameSet} onToggle={toggleItem}/>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
            <cite className="cite-planner">
                Most images and information are from the{" "}
                <a href="https://tamagotchi.fandom.com/wiki/Main_Page" target="_blank" rel="noopener noreferrer">
                    Tamagotchi Wiki
                </a>.{" "}
                Last updated <time dateTime="2026-12-19">2026-12-19</time>
            </cite>
        </main>
    )
}

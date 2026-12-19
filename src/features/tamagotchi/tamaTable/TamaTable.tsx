import {AgGridReact} from "ag-grid-react"
import * as React from "react"
import {useCallback, useEffect, useRef, useState} from "react"
import "../../../global/AGGridTable.css"
import "./TamaTable.css"
import TamaFilters from "../TamaFilters.tsx"
import {useTamaFilters} from "./filtering/useTamaFilters.ts"
import {useTamaColumnDefs} from "./functions/useTamaColumnDefs.ts"
import {useTamaData} from "./functions/useTamaRowData.ts"
import {clampColumnWidth} from "./functions/tamaTableLayout.ts"
import {Cross1Icon} from "@radix-ui/react-icons"
import type {TamaRow} from "../tamaTypes.ts"
import {TAMA_DEVICE_FILTER_OPTIONS, TAMA_GENDER_FILTER_OPTIONS, TAMA_SPRITE_GRID_SIZE, TAMA_STAGE_FILTER_OPTIONS} from "../tamaConstants.ts"

const gridOptions = {
    enableCellTextSelection: true,
    accentedSort: true,
    columnHoverHighlight: true,
    rowHeight: TAMA_SPRITE_GRID_SIZE,
    rowBuffer: 30
}

export default function TamaTable({displayFilters, themeMode, isPhone}: {
    displayFilters: boolean,
    themeMode: string
    isPhone: boolean
}) {
    const {
        handleCheckboxChange,
        isFilterPresent,
        doesFilterPass,
        selectedDeviceOptions,
        selectedGenderOptions,
        selectedStageOptions
    } = useTamaFilters()

    const gridRef = useRef<AgGridReact<TamaRow>>(null)
    const nameColumnDrag = useRef<{
        pointerId: number
        startX: number
        startWidth: number
        minWidth: number
        maxWidth: number
    } | null>(null)
    const columnDefs = useTamaColumnDefs(isPhone, selectedDeviceOptions)
    const rowData = useTamaData()
    const [searchText, setSearchText] = useState<string>("")

    const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(event.target.value)
    }, [])

    const handleClearSearch = useCallback(() => {
        setSearchText("")
    }, [])

    function startNameColumnResize(event: React.PointerEvent<HTMLDivElement>) {
        if (event.button !== 0 || !(event.target instanceof Element)) return
        const handle = event.target.closest(".tama-name-header .ag-header-cell-resize")
        if (!handle) return

        const column = gridRef.current?.api.getColumn("name")
        if (!column) return

        event.preventDefault()
        event.stopPropagation()
        nameColumnDrag.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startWidth: column.getActualWidth(),
            minWidth: column.getMinWidth(),
            maxWidth: column.getMaxWidth()
        }
        handle.setPointerCapture(event.pointerId)
    }

    function resizeNameColumn(event: React.PointerEvent<HTMLDivElement>, finished: boolean) {
        const drag = nameColumnDrag.current
        if (drag?.pointerId !== event.pointerId) return

        const requestedWidth = drag.startWidth + event.clientX - drag.startX
        const newWidth = clampColumnWidth(requestedWidth, drag.minWidth, drag.maxWidth)
        gridRef.current?.api.setColumnWidths([{key: "name", newWidth}], finished)
        if (finished) nameColumnDrag.current = null
    }

    function cancelNameColumnResize(event: React.PointerEvent<HTMLDivElement>) {
        if (nameColumnDrag.current?.pointerId !== event.pointerId) return

        nameColumnDrag.current = null
        const api = gridRef.current?.api
        const column = api?.getColumn("name")
        if (column) api?.setColumnWidths([{key: "name", newWidth: column.getActualWidth()}], true)
    }

    useEffect(() => {
        if (gridRef.current?.api) {
            gridRef.current.api.onFilterChanged()
        }
    }, [selectedDeviceOptions, selectedGenderOptions, selectedStageOptions])

    return (
        <div className={"padding-css flex-column-1"}>
            {displayFilters &&
                <div style={{paddingBottom: "1em"}}>
                    <div className={"filter-grid"}>
                        <strong>Search:</strong>
                        <div className={"search-input-wrapper"}>
                            <input type="text" value={searchText} onChange={handleSearchChange}
                                   className={"search-field"}/>
                            {searchText && (
                                <button className={"clear-button"} onClick={handleClearSearch}>
                                    <Cross1Icon/>
                                </button>
                            )}
                        </div>
                        <TamaFilters
                            title="Devices"
                            options={TAMA_DEVICE_FILTER_OPTIONS}
                            selectedOptions={selectedDeviceOptions}
                            onChange={e => handleCheckboxChange(e, "device")}
                        />
                        <TamaFilters
                            title="Gender"
                            options={TAMA_GENDER_FILTER_OPTIONS}
                            selectedOptions={selectedGenderOptions}
                            onChange={e => handleCheckboxChange(e, "gender")}
                        />
                        <TamaFilters
                            title="Stages"
                            options={TAMA_STAGE_FILTER_OPTIONS}
                            selectedOptions={selectedStageOptions}
                            onChange={e => handleCheckboxChange(e, "stages")}
                        />
                    </div>
                </div>
            }
            <div className={"flex-column-1"} data-ag-theme-mode={themeMode}>
                <div
                    style={{flex: 1}}
                    onPointerDownCapture={startNameColumnResize}
                    onPointerMove={event => resizeNameColumn(event, false)}
                    onPointerUp={event => resizeNameColumn(event, true)}
                    onLostPointerCapture={cancelNameColumnResize}
                >
                    <AgGridReact<TamaRow>
                        ref={gridRef}
                        rowData={rowData}
                        columnDefs={columnDefs}
                        isExternalFilterPresent={isFilterPresent}
                        doesExternalFilterPass={doesFilterPass}
                        quickFilterText={searchText}
                        gridOptions={gridOptions}
                    />
                </div>
                {isPhone &&
                    <strong style={{textAlign: "right"}}>This site is best viewed in landscape mode</strong>
                }
                <cite className="cite-planner">
                    Images and information are from the{" "}
                    <a href="https://tamagotchi.fandom.com/wiki/Main_Page" target="_blank" rel="noopener noreferrer">
                        Tamagotchi Wiki
                    </a>.{" "}
                    Last updated <time dateTime="2026-12-19">2026-12-19</time>
                </cite>
            </div>
        </div>
    )
}

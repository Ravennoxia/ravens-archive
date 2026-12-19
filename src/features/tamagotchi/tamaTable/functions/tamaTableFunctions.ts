import type {ColDef} from "ag-grid-community"
import AGGridHeader from "../../../../global/AGGridHeader.tsx"
import TamaCellRenderer from "../renderers/TamaCellRenderer.tsx"
import type {TamaRow, TamaVersionData} from "../../tamaTypes.ts"
import {TAMA_ALL_DEVICE_COLUMNS, TAMA_COLUMN_NAMES, TAMA_SPRITE_GRID_SIZE} from "../../tamaConstants.ts"

export function getImageColumnDef(version: keyof typeof TAMA_COLUMN_NAMES, field: keyof TamaRow): ColDef<TamaRow> {
    const [shortName, longName] = TAMA_COLUMN_NAMES[version] ?? ["", ""]
    return {
        headerName: shortName,
        field: field,
        headerComponent: AGGridHeader,
        headerComponentParams: {
            tooltip: longName,
            useEllipses: false
        },
        filter: false,
        getQuickFilterText: () => {
            return ""
        },
        resizable: false,
        sortable: false,
        cellRenderer: TamaCellRenderer,
        cellRendererParams: {
            deviceVersion: version
        },
        width: TAMA_SPRITE_GRID_SIZE
    }
}

export function populateSpriteProperties(
    row: Partial<TamaRow>,
    versions: TamaVersionData[],
    deviceColumns: typeof TAMA_ALL_DEVICE_COLUMNS
): void {
    const spritesByVersion = new Map<string, string>()
    for (const {version, sprite} of versions) {
        if (!spritesByVersion.has(version)) spritesByVersion.set(version, sprite)
    }

    deviceColumns.forEach(({version, field}) => {
        (row as Record<string, string | null>)[field] = spritesByVersion.get(version) ?? null
    })
}


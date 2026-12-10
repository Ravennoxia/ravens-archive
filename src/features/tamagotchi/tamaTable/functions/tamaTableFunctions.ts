import type {ColDef} from "ag-grid-community"
import AGGridHeader from "../../../../global/AGGridHeader.tsx"
import TamaCellRenderer from "../renderers/TamaCellRenderer.tsx"
import type {TamaRow, TamaVersionData} from "../../tamaTypes.ts"
import {TAMA_ALL_DEVICE_COLUMNS, TAMA_COLUMN_NAMES} from "../../tamaConstants.ts"

export function getVersionSprite(versions: TamaVersionData[], name: string): string | null {
    const v = versions.find((v) => v.version === name)
    if (v) {
        return v.sprite
    }
    return null
}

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
        width: 52
    }
}

export function populateSpriteProperties(
    row: Partial<TamaRow>,
    versions: TamaVersionData[],
    deviceColumns: typeof TAMA_ALL_DEVICE_COLUMNS
): void {
    deviceColumns.forEach(({version, field}) => {
        (row as Record<string, string | null>)[field] = getVersionSprite(versions, version)
    })
}


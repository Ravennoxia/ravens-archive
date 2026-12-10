import type {ICellRendererParams} from "ag-grid-community"
import * as React from "react"
import {useMemo} from "react"
import GridCellTooltip from "../../../../global/GridCellTooltip.tsx"
import "../../../../global/AGGridTable.css"
import "../../../../global/Global.css"
import "../TamaTable.css"
import type {TamaVersionData} from "../../tamaTypes.ts"
import {type TAMA_COLUMN_NAMES, TAMA_DEVICE_NAMES} from "../../tamaConstants.ts"

export interface MyCellParams extends ICellRendererParams {
    deviceVersion?: keyof typeof TAMA_COLUMN_NAMES
}

function TamaCellRenderer(params: MyCellParams) {
    const tooltipContent = useMemo(() => {
        if (!params.data?.versions || !params.deviceVersion) {
            return ""
        }
        const versionData = params.data.versions.find((v: TamaVersionData) => v.version === params.deviceVersion)
        if (versionData?.devices) {
            const translatedDevices = versionData.devices.map((deviceKey: string) => {
                return (TAMA_DEVICE_NAMES as Record<string, string>)[deviceKey] || deviceKey
            })
            return Array.from(new Set(translatedDevices)).join(", ")
        }
        return ""
    }, [params.data, params.deviceVersion])

    return (
        <GridCellTooltip cell={params.eGridCell} content={tooltipContent} horizontalCenter={false} nowrap={false}>
            {params.value && (
                <img
                    className={"tama-image-small"}
                    src={import.meta.env.BASE_URL + "tamagotchi-images/" + params.value}
                    alt={params.value}
                />
            )}
        </GridCellTooltip>
    )
}

export default React.memo(TamaCellRenderer)

import type {ICellRendererParams} from "ag-grid-community"
import * as React from "react"
import {useMemo, useState} from "react"
import GridCellTooltip from "../../../../global/GridCellTooltip.tsx"
import "../../../../global/AGGridTable.css"
import "../../../../global/Global.css"
import "../TamaTable.css"
import type {TamaVersionData} from "../../tamaTypes.ts"
import {type TAMA_COLUMN_NAMES, TAMA_DEVICE_NAMES, TAMA_SPRITE_CELL_SIZE} from "../../tamaConstants.ts"
import {getSpriteScale} from "../functions/tamaTableLayout.ts"

export interface MyCellParams extends ICellRendererParams {
    deviceVersion?: keyof typeof TAMA_COLUMN_NAMES
}

function TamaCellRenderer(params: MyCellParams) {
    const [loadedSprite, setLoadedSprite] = useState<{filename: string, width: number, height: number}>()
    const sprite = loadedSprite?.filename === params.value ? loadedSprite : undefined
    const scale = sprite ? getSpriteScale(sprite.width, sprite.height) : 1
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

    if (!params.value && !tooltipContent) return null

    return (
        <GridCellTooltip cell={params.eGridCell} content={tooltipContent} horizontalCenter={false} nowrap={false}>
            {params.value && (
                <span className="tama-device-sprite-slot" style={{width: TAMA_SPRITE_CELL_SIZE, height: TAMA_SPRITE_CELL_SIZE}}>
                    <img
                        src={import.meta.env.BASE_URL + "tamagotchi-images/" + params.value}
                        alt={params.value}
                        width={sprite ? sprite.width * scale : 0}
                        height={sprite ? sprite.height * scale : 0}
                        onLoad={event => {
                            const {naturalWidth, naturalHeight} = event.currentTarget
                            setLoadedSprite({filename: params.value, width: naturalWidth, height: naturalHeight})
                        }}
                    />
                </span>
            )}
        </GridCellTooltip>
    )
}

export default React.memo(TamaCellRenderer)

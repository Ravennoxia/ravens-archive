import type {ICellRendererParams} from "ag-grid-community"
import "../../global/Global.css"
import "../../global/AGGridTable.css"
import "./BitzeeTable.css"
import * as React from "react"
import GridCellTooltip from "../../global/GridCellTooltip.tsx"

function BitzeeImageRenderer(params: ICellRendererParams) {
    const tooltipContent = params.data.name + " (" + params.data.rarity + ")"

    return (
        <GridCellTooltip cell={params.eGridCell} content={tooltipContent}>
            {params.value && (
                <img
                    className={"bitzee-image"}
                    src={import.meta.env.BASE_URL + "bitzee-sprites/" + params.value}
                    alt={params.data.name}
                />
            )}
        </GridCellTooltip>
    )
}

export default React.memo(BitzeeImageRenderer)

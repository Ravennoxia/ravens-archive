import type {ICellRendererParams} from "ag-grid-community"
import "../../../global/Global.css"
import "../../../global/AGGridTable.css"
import "../DigimonTable.css"
import * as React from "react"
import DigimonSpriteCell from "./DigimonSpriteCell.tsx"

interface DigiImageRendererParams extends ICellRendererParams {
    deviceVersion: string
    image: number
}


function DigimonImageRenderer(params: DigiImageRendererParams) {
    return (
        <DigimonSpriteCell cell={params.eGridCell} name={params.data.name} versions={params.data.versions}
                           deviceVersion={params.deviceVersion}
                           getSprite={sprites => params.value ? (sprites[params.image] ?? "") : undefined}/>
    )
}

export default React.memo(DigimonImageRenderer)

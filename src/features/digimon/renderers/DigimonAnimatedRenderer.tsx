import type {ICellRendererParams} from "ag-grid-community"
import "../../../global/Global.css"
import "../../../global/AGGridTable.css"
import "../DigimonTable.css"
import * as React from "react"
import DigimonSpriteCell from "./DigimonSpriteCell.tsx"
import {useAnimation} from "../../../global/useAnimation.ts"

interface DigiAnimatedRendererParams extends ICellRendererParams {
    animationsPaused: boolean
    deviceVersion: string
}

function DigimonAnimatedRenderer(params: DigiAnimatedRendererParams) {
    const {frame} = useAnimation()
    return (
        <DigimonSpriteCell cell={params.eGridCell} name={params.data.name} versions={params.data.versions}
                           deviceVersion={params.deviceVersion}
                           getSprite={sprites => sprites[frame % sprites.length] || undefined}/>
    )
}

export default React.memo(DigimonAnimatedRenderer)

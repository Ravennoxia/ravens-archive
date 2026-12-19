import type {ICellRendererParams} from "ag-grid-community"
import "../../../../global/AGGridTable.css"
import "../TamaTable.css"
import * as React from "react"
import type {TamaRow} from "../../tamaTypes.ts"

function TamaNameRenderer(params: ICellRendererParams<TamaRow, string | null>) {
    let nameColor: string = "#696969"
    if (params.data?.gender === "Female") {
        nameColor = "#FF69B4"
    } else if (params.data?.gender === "Male") {
        nameColor = "#1E90FF"
    }

    const image = params.data?.image

    return (
        <a
            href={params.data?.link}
            target="_blank"
            rel="noopener noreferrer"
            className="tama-name-link"
            title={params.value ?? undefined}
        >
            {image && (
                <img
                    src={import.meta.env.BASE_URL + "tamagotchi-images/" + image}
                    alt=""
                    className="tama-name-portrait"
                />
            )}
            <span className="tama-name-text" style={{color: nameColor}}>{params.value}</span>
        </a>
    )
}

export default React.memo(TamaNameRenderer)

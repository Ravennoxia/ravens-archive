import {fetchJson} from "../../../../global/functions.ts"
import {useEffect, useState} from "react"
import {populateSpriteProperties} from "./tamaTableFunctions.ts"
import type {AllTamaData, TamaRow} from "../../tamaTypes.ts"
import {TAMA_ALL_DEVICE_COLUMNS} from "../../tamaConstants.ts"

export function useTamaData() {
    const [rowData, setRowData] = useState<TamaRow[]>([])

    useEffect(() => {
        const controller = new AbortController()
        async function fetchData() {
            try {
                const data = await fetchJson<AllTamaData>(import.meta.env.BASE_URL + "tamagotchi-data.json", controller.signal)
                const transformedData: TamaRow[] = Object.entries(data).map(([name, charData]) => {
                    const versionsArray = charData.versions || []
                    const partialTamaRow: Partial<TamaRow> = {
                        image: charData.image,
                        name: name,
                        link: charData.link,
                        gender: charData.gender,
                        versions: versionsArray
                    }
                    populateSpriteProperties(partialTamaRow, versionsArray, TAMA_ALL_DEVICE_COLUMNS)
                    return partialTamaRow as TamaRow
                })
                setRowData(transformedData)
            } catch (err) {
                if (controller.signal.aborted) return
                console.error("An unexpected error occurred while fetching data:", err)
                setRowData([])
            }
        }

        void fetchData()
        return () => controller.abort()
    }, [])

    return rowData
}

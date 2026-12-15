import {useEffect, useState} from "react"
import {createAssetCache} from "./spriteAssets.ts"
import {fetchJson} from "../../../global/functions.ts"

export function useAsset<T>(key: string, load: (key: string, signal: AbortSignal) => Promise<T>) {
    const [result, setResult] = useState<{ key: string, data?: T, failed: boolean }>()
    useEffect(() => {
        if (!key) return
        const controller = new AbortController()
        const {signal} = controller
        void load(key, signal).then(data => {
            if (!signal.aborted) setResult({key, data, failed: false})
        }).catch(error => {
            if (signal.aborted) return
            controller.abort()
            console.error(error)
            setResult({key, failed: true})
        })
        return () => controller.abort()
    }, [key, load])
    return result?.key === key ? result : {data: undefined, failed: false}
}

const loadMetadata = createAssetCache(4, fetchJson<unknown>)

export function useJson<T>(url: string) {
    return useAsset(url, loadMetadata as (url: string, signal: AbortSignal) => Promise<T>)
}

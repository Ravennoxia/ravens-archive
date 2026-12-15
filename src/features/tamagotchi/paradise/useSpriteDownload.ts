import {useLayoutEffect, useRef, useState} from "react"

export function useSpriteDownload(selection: string) {
    const [status, setStatus] = useState<"idle" | "saving" | "failed">("idle")
    const [previousSelection, setPreviousSelection] = useState(selection)
    if (selection !== previousSelection) {
        setPreviousSelection(selection)
        setStatus("idle")
    }
    const active = useRef<AbortController | null>(null)

    useLayoutEffect(() => {
        return () => {
            active.current?.abort()
            active.current = null
        }
    }, [selection])

    async function save(exportSprite: (signal: AbortSignal) => Promise<void>) {
        if (active.current) return
        const controller = new AbortController()
        active.current = controller
        setStatus("saving")
        try {
            await exportSprite(controller.signal)
            if (!controller.signal.aborted) setStatus("idle")
        } catch (error) {
            if (!controller.signal.aborted) {
                console.error(error)
                setStatus("failed")
            }
        } finally {
            if (active.current === controller) active.current = null
        }
    }

    return {save, saving: status === "saving", failed: status === "failed"}
}

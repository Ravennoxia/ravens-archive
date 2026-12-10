import {useEffect, useState} from "react"

export function useStoredSetting<T>(key: string, initial: T, restore: (value: unknown) => T) {
    const [value, setValue] = useState<T>(() => {
        try {
            const stored = localStorage.getItem(key)
            return stored === null ? initial : restore(JSON.parse(stored))
        } catch {
            return initial
        }
    })

    useEffect(() => {
        try {
            if (value === undefined) localStorage.removeItem(key)
            else localStorage.setItem(key, JSON.stringify(value))
        } catch {
            // Keep the setting usable when browser storage is unavailable.
        }
    }, [key, value])

    return [value, setValue] as const
}

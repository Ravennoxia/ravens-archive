import {type ReactNode, useEffect, useMemo, useRef, useState} from "react"
import {AnimationContext} from "./useAnimation"

interface AnimationProviderProps {
    children: ReactNode
    isPaused: boolean
}

export function AnimationProvider({children, isPaused}: AnimationProviderProps) {
    const [frame, setFrame] = useState(0)
    const intervalRef = useRef<ReturnType<typeof window.setInterval> | null>(null)

    useEffect(() => {
        if (isPaused) {
            if (intervalRef.current) {
                window.clearInterval(intervalRef.current)
                intervalRef.current = null
            }
            setFrame(1)
        } else {
            intervalRef.current = window.setInterval(() => {
                setFrame((prev => (prev + 1) % 2))
            }, 500)
        }
        return () => {
            if (intervalRef.current) {
                window.clearInterval(intervalRef.current)
            }
        }
    }, [isPaused])

    const contextValue = useMemo(() => ({frame}), [frame])

    return (
        <AnimationContext.Provider value={contextValue}>
            {children}
        </AnimationContext.Provider>
    )
}

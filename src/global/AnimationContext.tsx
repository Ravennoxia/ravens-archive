import {type ReactNode, useEffect, useMemo, useState} from "react"
import {AnimationContext} from "./useAnimation"

interface AnimationProviderProps {
    children: ReactNode
    isPaused: boolean
}

export function AnimationProvider({children, isPaused}: AnimationProviderProps) {
    const [animatedFrame, setAnimatedFrame] = useState(isPaused ? 1 : 0)
    const [previousPaused, setPreviousPaused] = useState(isPaused)
    if (isPaused !== previousPaused) {
        setPreviousPaused(isPaused)
        if (isPaused) setAnimatedFrame(1)
    }

    useEffect(() => {
        if (isPaused) return
        const interval = window.setInterval(() => {
            setAnimatedFrame(prev => (prev + 1) % 2)
        }, 500)
        return () => window.clearInterval(interval)
    }, [isPaused])

    const frame = isPaused ? 1 : animatedFrame
    const contextValue = useMemo(() => ({frame}), [frame])

    return (
        <AnimationContext.Provider value={contextValue}>
            {children}
        </AnimationContext.Provider>
    )
}

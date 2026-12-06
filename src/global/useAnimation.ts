import {createContext, useContext} from "react"

interface AnimationContextType {
    frame: number
}

export const AnimationContext = createContext<AnimationContextType | null>(null)

export function useAnimation() {
    const context = useContext(AnimationContext)
    if (!context) {
        throw new Error("useAnimationControl must be used within AnimationProvider.")
    }
    return context
}

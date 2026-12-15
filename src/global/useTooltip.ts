import * as React from "react"
import {type RefObject, useCallback, useEffect, useRef, useState} from "react"

let dismissActiveTooltip: (() => void) | undefined

interface TooltipProps {
    elementForListeners?: HTMLElement,
    horizontalCenter: boolean,
    gridDiv?: Element | Window | typeof globalThis | null,
    isHeader?: boolean,
    positionKey?: unknown
}

interface TooltipReturn {
    showTooltip: boolean;
    tooltipPosition: { top: number; left: number }
    targetRef: RefObject<HTMLElement | null>
    tooltipRef: RefObject<HTMLDivElement | null>
    handleMouseEnter: React.MouseEventHandler<HTMLElement>
    handleMouseLeave: () => void
}

export default function useTooltip(
    {
        elementForListeners,
        horizontalCenter,
        gridDiv = globalThis,
        isHeader = false,
        positionKey
    }: TooltipProps): TooltipReturn {
    const [intentToShowTooltip, setIntentToShowTooltip] = useState(false)
    const [showTooltip, setShowTooltip] = useState(false)
    const [tooltipPosition, setTooltipPosition] = useState<{ top: number, left: number }>({top: 0, left: 0})
    const [isDragging, setIsDragging] = useState<boolean>(false)
    const targetRef = useRef<HTMLElement>(null)
    const tooltipRef = useRef<HTMLDivElement>(null)
    const rafIdRef = useRef<number>(0)
    const prevPositionRef = useRef({top: 0, left: 0})

    const getAGGridContainer = useCallback(() => {
        if (gridDiv instanceof Element) {
            const viewport = gridDiv?.querySelector(".ag-body-viewport") || gridDiv?.querySelector(".ag-center-cols-viewport")
            if (viewport) {
                return viewport as HTMLElement
            }
        }
        return globalThis
    }, [gridDiv])

    const gridContainer = getAGGridContainer()

    const calculatePosition = useCallback(() => {
        if (targetRef.current instanceof HTMLElement && tooltipRef.current instanceof HTMLDivElement) {
            const targetRect = targetRef.current.getBoundingClientRect()
            const tooltipRect = tooltipRef.current.getBoundingClientRect()
            const containerRect = getContainerRect(gridContainer)

            if (targetRect.width > 0 && targetRect.height > 0 &&
                tooltipRect.width > 0 && tooltipRect.height > 0) {
                const newTop = getTopPosition(targetRect, tooltipRect, containerRect, isHeader)
                const newLeft = getLeftPosition(targetRect, tooltipRect, containerRect, horizontalCenter)
                if (prevPositionRef.current.top !== newTop || prevPositionRef.current.left !== newLeft) {
                    prevPositionRef.current = {top: newTop, left: newLeft}
                    setTooltipPosition({top: newTop, left: newLeft})
                }
                return true
            }
        }
        return false
    }, [horizontalCenter, isHeader, gridContainer])

    const handleMouseLeave = useCallback(function dismissTooltip() {
        cancelAnimationFrame(rafIdRef.current)
        if (dismissActiveTooltip === dismissTooltip) dismissActiveTooltip = undefined
        setIntentToShowTooltip(false)
        setShowTooltip(false)
    }, [])

    const requestTooltip = useCallback(() => {
        if (dismissActiveTooltip !== handleMouseLeave) {
            dismissActiveTooltip?.()
            dismissActiveTooltip = handleMouseLeave
        }
        setIntentToShowTooltip(true)
    }, [handleMouseLeave])

    const handleMouseEnter = useCallback((event: React.MouseEvent<HTMLElement>) => {
        event.stopPropagation()
        requestTooltip()
    }, [requestTooltip])

    const handleTouchStart = useCallback(() => {
        dismissActiveTooltip?.()
    }, [])

    const handleTouchMove = useCallback(() => {
        handleMouseLeave()
        setIsDragging(true)
    }, [handleMouseLeave])

    const handleTouchEnd = useCallback(() => {
        if (isDragging) {
            setIsDragging(false)
            handleMouseLeave()
        } else {
            requestTooltip()
        }
    }, [isDragging, handleMouseLeave, requestTooltip])

    useEffect(() => {
        if (!elementForListeners) {
            return
        }
        elementForListeners.addEventListener("touchstart", handleTouchStart, {passive: true})
        elementForListeners.addEventListener("touchend", handleTouchEnd)
        document.addEventListener("touchmove", handleTouchMove, {passive: true})
        return () => {
            elementForListeners?.removeEventListener("touchstart", handleTouchStart)
            elementForListeners?.removeEventListener("touchend", handleTouchEnd)
            document.removeEventListener("touchmove", handleTouchMove)
        }
    }, [elementForListeners, handleTouchEnd, handleTouchMove, handleTouchStart])

    useEffect(() => {
        if (!intentToShowTooltip) return
        if (rafIdRef.current) {
            cancelAnimationFrame(rafIdRef.current)
        }
        rafIdRef.current = requestAnimationFrame(() => {
            if (dismissActiveTooltip !== handleMouseLeave) return
            const positionCalculated = calculatePosition()
            if (positionCalculated) {
                setShowTooltip(true)
            }
        })
        return () => {
            if (rafIdRef.current) {
                cancelAnimationFrame(rafIdRef.current)
            }
        }
    }, [intentToShowTooltip, calculatePosition, positionKey, handleMouseLeave])

    useEffect(() => {
        return () => {
            if (dismissActiveTooltip === handleMouseLeave) dismissActiveTooltip = undefined
            if (rafIdRef.current) {
                cancelAnimationFrame(rafIdRef.current)
            }
        }
    }, [handleMouseLeave])

    return {
        showTooltip,
        tooltipPosition,
        targetRef,
        tooltipRef,
        handleMouseEnter,
        handleMouseLeave
    }
}

function getContainerRect(scrollContainer: HTMLElement | Window | typeof globalThis) {
    if (scrollContainer instanceof HTMLElement) {
        return scrollContainer.getBoundingClientRect()
    }
    return new DOMRect(0, 0, window.innerWidth, window.innerHeight)
}

function getLeftPosition(targetRect: DOMRect, tooltipRect: DOMRect, containerRect: DOMRect, horizontalCenter: boolean) {
    let left = targetRect.left
    if (horizontalCenter) {
        left = (targetRect.left + targetRect.width / 2) - (tooltipRect.width / 2)
    }
    if (left + tooltipRect.width > containerRect.right) {
        return containerRect.right - tooltipRect.width
    }
    if (left < containerRect.left) {
        return containerRect.left
    }
    return left
}

function getTopPosition(targetRect: DOMRect, tooltipRect: DOMRect, containerRect: DOMRect, isHeader: boolean) {
    let top = targetRect.bottom
    if (isHeader) {
        return top + 14.5
    }
    if (containerRect && !isHeader) {
        const tooltipBottom = top + tooltipRect.height
        const containerBottom = containerRect.bottom
        if (tooltipBottom > containerBottom) {
            top = containerBottom - tooltipRect.height
            return Math.max(top, containerRect.top)
        }
    }
    return top
}

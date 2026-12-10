import {type ReactNode} from "react"
import {createPortal} from "react-dom"
import {getPortalRoot} from "./functions.ts"
import useTooltip from "./useTooltip.ts"

export default function GridCellTooltip({cell, content, children, horizontalCenter = true, nowrap = true}: {
    cell: HTMLElement
    content: string
    children: ReactNode
    horizontalCenter?: boolean
    nowrap?: boolean
}) {
    const {showTooltip, tooltipPosition, targetRef, tooltipRef, handleMouseEnter, handleMouseLeave} = useTooltip({
        elementForListeners: cell,
        horizontalCenter,
        gridDiv: cell?.closest(".ag-root-wrapper")
    })
    const portalRoot = getPortalRoot()
    const visible = showTooltip && content.length > 0

    return (
        <button ref={element => {
            targetRef.current = element
        }} className={"cell-not-button"}
                style={{display: "flex"}} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            {children}
            {portalRoot && createPortal(
                <div ref={tooltipRef} className={"tooltip-css"} style={{
                    ...tooltipPosition,
                    whiteSpace: nowrap ? "nowrap" : undefined,
                    visibility: visible ? "visible" : "hidden",
                    opacity: visible ? 1 : 0,
                    pointerEvents: visible ? "auto" : "none"
                }}>
                    {content}
                </div>,
                portalRoot
            )}
        </button>
    )
}

type SpriteEntry = {
    entry: number
    width: number
    height: number
    originOffset: [number, number]
    paletteCount: number
}

export type Toy = { name: string, spriteEntries: SpriteEntry[] }
export type Frame = readonly unknown[]
type DrawingContext = Pick<CanvasRenderingContext2D,
    "save" | "restore" | "translate" | "scale" | "clearRect" | "globalAlpha" | "imageSmoothingEnabled"> & {
    canvas: {width: number, height: number}
    drawImage(image: HTMLImageElement, x: number, y: number, width: number, height: number,
              dx: number, dy: number, dw: number, dh: number): void
}

export type Renderer = (
    context: DrawingContext,
    scene: { layers: Frame },
    placement?: { anchorX?: number, anchorY?: number }
) => void

export function createRenderer(base: URL, toy: Toy, color: string, signal?: AbortSignal): Promise<Renderer>

export function toySheetPath(name: string, entry: number | string, color: string): string

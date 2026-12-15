export function downloadFile(source: string | Blob, filename: string) {
    const url = typeof source === "string" ? source : URL.createObjectURL(source)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    try {
        link.click()
    } finally {
        if (typeof source !== "string") {
            window.setTimeout(() => URL.revokeObjectURL(url), 1000)
        }
    }
}

export function downloadCanvasPng(canvas: HTMLCanvasElement, filename: string) {
    downloadFile(canvas.toDataURL("image/png"), filename + ".png")
}

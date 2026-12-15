export function startPlayback(position: { current: number }, frameCount: number, playing: boolean,
                              tickMs: number, drawFrame: (frame: number) => boolean) {
    let request = 0
    let previousTime: number | undefined

    function draw(time: number) {
        if (previousTime !== undefined) {
            position.current = (position.current + (time - previousTime) / tickMs) % frameCount
        }
        previousTime = time
        if (drawFrame(Math.floor(position.current)) && playing) {
            request = requestAnimationFrame(draw)
        }
    }

    request = requestAnimationFrame(draw)
    return {
        seek(frame: number) {
            cancelAnimationFrame(request)
            position.current = frame
            drawFrame(frame)
        },
        stop() {
            cancelAnimationFrame(request)
        }
    }
}

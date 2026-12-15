/** My Lab local toy script interpreter, based on static ARM analysis.
 * Not a hardware/emulator validated player. Scene callbacks, absolute clock,
 * compositor rounding and game background are not reproduced here.
 */
const s16 = n => (n & 0x8000) ? n - 65536 : n
export function decodeCommand(c) {
    let i = 0
    const read = mask => c.mask & mask ? c.args[i++] : 0
    const p = {
        spriteOrScript: read(128),
        easingOrPriority: read(64),
        valueA: read(32),
        valueB: read(8),
        durationOrCallback: read(4),
        wait: read(2)
    }
    if (i !== c.args.length) throw new Error(`Unsupported command mask ${c.mask}`)
    return p
}

// Original 1024-entry signed Q12 sine table from ROM offset 0x308b4.
const sineTable = [0, 25, 50, 75, 100, 125, 150, 175, 200, 226, 251, 276, 301, 326, 351, 376, 401, 426, 451, 476, 501, 526, 551, 576, 601, 625, 650, 675, 700, 725, 749, 774, 799, 823, 848, 872, 897, 921, 946, 970, 995, 1019, 1043, 1068, 1092, 1116, 1140, 1164, 1189, 1213, 1237, 1260, 1284, 1308, 1332, 1356, 1379, 1403, 1427, 1450, 1474, 1497, 1520, 1544, 1567, 1590, 1613, 1636, 1659, 1682, 1705, 1728, 1751, 1773, 1796, 1819, 1841, 1864, 1886, 1908, 1930, 1952, 1975, 1997, 2018, 2040, 2062, 2084, 2105, 2127, 2148, 2170, 2191, 2212, 2233, 2254, 2275, 2296, 2317, 2337, 2358, 2379, 2399, 2419, 2439, 2460, 2480, 2500, 2519, 2539, 2559, 2578, 2598, 2617, 2637, 2656, 2675, 2694, 2713, 2732, 2750, 2769, 2787, 2806, 2824, 2842, 2860, 2878, 2896, 2914, 2931, 2949, 2966, 2983, 3000, 3018, 3034, 3051, 3068, 3085, 3101, 3117, 3134, 3150, 3166, 3182, 3197, 3213, 3229, 3244, 3259, 3274, 3289, 3304, 3319, 3334, 3348, 3363, 3377, 3391, 3405, 3419, 3433, 3447, 3460, 3473, 3487, 3500, 3513, 3526, 3538, 3551, 3563, 3576, 3588, 3600, 3612, 3624, 3635, 3647, 3658, 3669, 3680, 3691, 3702, 3713, 3723, 3734, 3744, 3754, 3764, 3774, 3784, 3793, 3803, 3812, 3821, 3830, 3839, 3848, 3856, 3864, 3873, 3881, 3889, 3897, 3904, 3912, 3919, 3926, 3933, 3940, 3947, 3954, 3960, 3967, 3973, 3979, 3985, 3990, 3996, 4001, 4007, 4012, 4017, 4022, 4026, 4031, 4035, 4039, 4043, 4047, 4051, 4055, 4058, 4062, 4065, 4068, 4071, 4073, 4076, 4078, 4080, 4082, 4084, 4086, 4088, 4089, 4091, 4092, 4093, 4094, 4094, 4095, 4095, 4095, 4096, 4095, 4095, 4095, 4094, 4094, 4093, 4092, 4091, 4089, 4088, 4086, 4084, 4082, 4080, 4078, 4076, 4073, 4071, 4068, 4065, 4062, 4058, 4055, 4051, 4047, 4043, 4039, 4035, 4031, 4026, 4022, 4017, 4012, 4007, 4001, 3996, 3990, 3985, 3979, 3973, 3967, 3960, 3954, 3947, 3940, 3933, 3926, 3919, 3912, 3904, 3897, 3889, 3881, 3873, 3864, 3856, 3848, 3839, 3830, 3821, 3812, 3803, 3793, 3784, 3774, 3764, 3754, 3744, 3734, 3723, 3713, 3702, 3691, 3680, 3669, 3658, 3647, 3635, 3624, 3612, 3600, 3588, 3576, 3563, 3551, 3538, 3526, 3513, 3500, 3487, 3473, 3460, 3447, 3433, 3419, 3405, 3391, 3377, 3363, 3348, 3334, 3319, 3304, 3289, 3274, 3259, 3244, 3229, 3213, 3197, 3182, 3166, 3150, 3134, 3117, 3101, 3085, 3068, 3051, 3034, 3018, 3000, 2983, 2966, 2949, 2931, 2914, 2896, 2878, 2860, 2842, 2824, 2806, 2787, 2769, 2750, 2732, 2713, 2694, 2675, 2656, 2637, 2617, 2598, 2578, 2559, 2539, 2519, 2500, 2480, 2460, 2439, 2419, 2399, 2379, 2358, 2337, 2317, 2296, 2275, 2254, 2233, 2212, 2191, 2170, 2148, 2127, 2105, 2084, 2062, 2040, 2018, 1997, 1975, 1952, 1930, 1908, 1886, 1864, 1841, 1819, 1796, 1773, 1751, 1728, 1705, 1682, 1659, 1636, 1613, 1590, 1567, 1544, 1520, 1497, 1474, 1450, 1427, 1403, 1379, 1356, 1332, 1308, 1284, 1260, 1237, 1213, 1189, 1164, 1140, 1116, 1092, 1068, 1043, 1019, 995, 970, 946, 921, 897, 872, 848, 823, 799, 774, 749, 725, 700, 675, 650, 625, 601, 576, 551, 526, 501, 476, 451, 426, 401, 376, 351, 326, 301, 276, 251, 226, 200, 175, 150, 125, 100, 75, 50, 25, 0, -25, -50, -75, -100, -125, -150, -175, -200, -226, -251, -276, -301, -326, -351, -376, -401, -426, -451, -476, -501, -526, -551, -576, -601, -625, -650, -675, -700, -725, -749, -774, -799, -823, -848, -872, -897, -921, -946, -970, -995, -1019, -1043, -1068, -1092, -1116, -1140, -1164, -1189, -1213, -1237, -1260, -1284, -1308, -1332, -1356, -1379, -1403, -1427, -1450, -1474, -1497, -1520, -1544, -1567, -1590, -1613, -1636, -1659, -1682, -1705, -1728, -1751, -1773, -1796, -1819, -1841, -1864, -1886, -1908, -1930, -1952, -1975, -1997, -2018, -2040, -2062, -2084, -2105, -2127, -2148, -2170, -2191, -2212, -2233, -2254, -2275, -2296, -2317, -2337, -2358, -2379, -2399, -2419, -2439, -2460, -2480, -2500, -2519, -2539, -2559, -2578, -2598, -2617, -2637, -2656, -2675, -2694, -2713, -2732, -2750, -2769, -2787, -2806, -2824, -2842, -2860, -2878, -2896, -2914, -2931, -2949, -2966, -2983, -3000, -3017, -3034, -3051, -3068, -3085, -3101, -3117, -3134, -3150, -3166, -3182, -3197, -3213, -3229, -3244, -3259, -3274, -3289, -3304, -3319, -3334, -3348, -3363, -3377, -3391, -3405, -3419, -3433, -3447, -3460, -3473, -3487, -3500, -3513, -3526, -3538, -3551, -3563, -3576, -3588, -3600, -3612, -3624, -3635, -3647, -3658, -3669, -3680, -3691, -3702, -3713, -3723, -3734, -3744, -3754, -3764, -3774, -3784, -3793, -3803, -3812, -3821, -3830, -3839, -3848, -3856, -3864, -3873, -3881, -3889, -3897, -3904, -3912, -3919, -3926, -3933, -3940, -3947, -3954, -3960, -3967, -3973, -3979, -3985, -3990, -3996, -4001, -4007, -4012, -4017, -4022, -4026, -4031, -4035, -4039, -4043, -4047, -4051, -4055, -4058, -4062, -4065, -4068, -4071, -4073, -4076, -4078, -4080, -4082, -4084, -4086, -4088, -4089, -4091, -4092, -4093, -4094, -4094, -4095, -4095, -4095, -4096, -4095, -4095, -4095, -4094, -4094, -4093, -4092, -4091, -4089, -4088, -4086, -4084, -4082, -4080, -4078, -4076, -4073, -4071, -4068, -4065, -4062, -4058, -4055, -4051, -4047, -4043, -4039, -4035, -4031, -4026, -4022, -4017, -4012, -4007, -4001, -3996, -3990, -3985, -3979, -3973, -3967, -3960, -3954, -3947, -3940, -3933, -3926, -3919, -3912, -3904, -3897, -3889, -3881, -3873, -3864, -3856, -3848, -3839, -3830, -3821, -3812, -3803, -3793, -3784, -3774, -3764, -3754, -3744, -3734, -3723, -3713, -3702, -3691, -3680, -3669, -3658, -3647, -3635, -3624, -3612, -3600, -3588, -3576, -3563, -3551, -3538, -3526, -3513, -3500, -3487, -3473, -3460, -3447, -3433, -3419, -3405, -3391, -3377, -3363, -3348, -3334, -3319, -3304, -3289, -3274, -3259, -3244, -3229, -3213, -3197, -3182, -3166, -3150, -3134, -3117, -3101, -3085, -3068, -3051, -3034, -3018, -3000, -2983, -2966, -2949, -2931, -2914, -2896, -2878, -2860, -2842, -2824, -2806, -2787, -2769, -2750, -2732, -2713, -2694, -2675, -2656, -2637, -2617, -2598, -2579, -2559, -2539, -2519, -2500, -2480, -2460, -2439, -2419, -2399, -2379, -2358, -2337, -2317, -2296, -2275, -2254, -2233, -2212, -2191, -2170, -2148, -2127, -2105, -2084, -2062, -2040, -2018, -1997, -1975, -1952, -1930, -1908, -1886, -1864, -1841, -1819, -1796, -1773, -1751, -1728, -1705, -1682, -1659, -1636, -1613, -1590, -1567, -1544, -1520, -1497, -1474, -1450, -1427, -1403, -1379, -1356, -1332, -1308, -1284, -1260, -1237, -1213, -1189, -1164, -1140, -1116, -1092, -1068, -1043, -1019, -995, -970, -946, -921, -897, -872, -848, -823, -799, -774, -749, -725, -700, -675, -650, -625, -601, -576, -551, -526, -501, -476, -451, -426, -401, -376, -351, -326, -301, -276, -251, -226, -200, -175, -150, -125, -100, -75, -50, -25]
const sinQ16 = phase => sineTable[(phase >> 6) & 1023] * 16

function easing(n, q) {
    if (n === 0) return q
    if (n === 1) return 65536 - sinQ16((65536 - q) >> 2)
    if (n === 2) return sinQ16(q >> 2)
    throw new Error(`Unimplemented easing ${n}`)
}

const clamp = (v, l, h) => Math.min(h, Math.max(l, v))
const timeQ = t => Math.trunc(t * 65536 / 20)

function advance(a, key, t) {
    const o = a.transitions[key]
    if (!o) return
    const q = o.duration ? clamp(Math.trunc((timeQ(t) - timeQ(o.at)) * 65536 / timeQ(o.duration)), 0, 65536) : 65536
    const f = easing(o.ease, q), units = 65536
    // The dispatcher uses the previous evaluated value for the 0x7fff sentinel.
    // The firmware evaluates the new channel after dispatching all commands.
    const start = Math.round(o.start * units), end = Math.round(o.end * units)
    let r = start
    if (q === 65536) r = end
    else if (q !== 0) r = Math.floor(start * (65536 - f) / 65536) + Math.floor(end * f / 65536)
    if (key === "scale" || key === "alpha") r = Math.floor(r / 256) * 256
    a[key] = r / units
    if (q === 65536) delete a.transitions[key]
}

function setTween(a, key, from, to, duration, ease, t) {
    a.transitions[key] = {start: from === null ? a[key] : from, end: to, duration, ease, at: t}
}

export function createPlayback(toy, variantIndex, {rootIndex = 1, maxTicks = 2000} = {}) {
    const v = toy.variants.find(x => x.variantIndex === variantIndex)
    if (!v) throw new Error("Missing variant")
    const scripts = new Map(v.scripts.map(s => [s.id, {
        ...s,
        commands: s.commands.map(c => ({...c, p: decodeCommand(c)}))
    }]))
    let tick = -1, serial = 0, finished = false
    const events = []
    const spawn = (id, x = 0, y = 0, z = 0) => {
        const script = scripts.get(id)
        if (!script) throw new Error(`Unknown script ${id}`)
        return {
            id: serial++,
            script,
            x,
            y,
            z,
            dx: 0,
            dy: 0,
            scale: 1,
            alpha: 1,
            flip: 0,
            kind: null,
            frame: 0,
            palette: 0,
            slot: null,
            eye: 32767,
            mouth: 32767,
            pc: 0,
            loop: 0,
            wait: 0,
            children: [],
            transitions: {},
            dead: false
        }
    }
    const root = spawn(v.scripts.find(s => s.index === rootIndex).id)
    const emit = (a, c, type, extra = {}) => events.push({
        tick,
        actor: a.id,
        script: a.script.id,
        offset: c.wordOffset,
        type, ...extra
    })

    function dispatch(a) {
        const c = a.script.commands[a.pc++], p = c.p
        const A = p.valueA, B = p.valueB, E = p.easingOrPriority, D = p.durationOrCallback
        function motion(key, divisor = 1, shift = false) {
            const convert = input => (shift ? s16(input) >> 4 : s16(input)) / divisor
            setTween(a, key, A === 32767 ? null : convert(A), convert(B), D, E, tick)
        }
        switch (c.opcode) {
            case 0x00:
                break
            case 0x01:
                a.kind = "toy"
                a.entry = p.spriteOrScript - v.baseId
                a.frame = A & 511
                break
            case 0x02:
                a.frame = A & 511
                break
            case 0x03:
                a.palette = A
                break
            case 0x04:
                motion("dx")
                break
            case 0x05:
                motion("dy")
                break
            case 0x06:
                setTween(a, "dx", null, s16(A), D, E, tick)
                setTween(a, "dy", null, s16(B), D, E, tick)
                break
            case 0x07:
                motion("scale", 256)
                break
            case 0x0a:
                motion("alpha", 256, true)
                break
            case 0x0d:
                a.flip = A & 3
                break
            case 0x10:
                a.children.push(spawn(p.spriteOrScript, s16(A), s16(B), clamp(s16(E), -10000, 10000)))
                emit(a, c, "spawnCallback", {parameter: D, child: a.children.at(-1).id})
                break
            case 0x1a:
                emit(a, c, "gameCallback", {value: A})
                if (a === root && A === 65535) finished = true
                break
            case 0x1b:
                a.loop = a.pc
                break
            case 0x1c:
                a.kind = "character"
                a.slot = A
                a.eye = B
                a.mouth = 32767
                emit(a, c, "characterInitCallback", {selector: E, parameter: D})
                break
            case 0x1d:
                a.slot = A
                a.eye = B
                break
            case 0x1e:
                a.eye = A
                break
            case 0x20:
                a.children = []
                break
            case 0x24:
                a.mouth = A
                break
            default:
                throw new Error(`Unimplemented local opcode 0x${Number(c.opcode).toString(16)}`)
        }
        a.wait = p.wait
    }

    function update(a) {
        if (a.dead) return
        if (a.wait !== 32767 && a.wait > 0) a.wait--
        let commands = 0
        while (a.wait === 0 && !a.dead && !finished) {
            if (commands++ >= 1000) throw new Error("Zero-delay loop")
            if (a.pc >= a.script.commands.length) {
                if (a.script.headerWord & 1) {
                    a.pc = a.loop
                    continue
                }
                a.dead = true
                break
            }
            dispatch(a)
        }
        for (const key of ["dx", "dy", "scale", "alpha"]) advance(a, key, tick)
        for (const child of a.children) update(child)
        a.children = a.children.filter(c => !c.dead)
    }

    function snapshot() {
        const layers = []

        function visit(a, x, y, z, scale, alpha) {
            if (a.dead) return
            // Native affine matrix products use signed Q16 arithmetic, truncated after each multiplication.
            x += Math.floor((a.x + a.dx) * scale * 65536) / 65536
            y += Math.floor((a.y + a.dy) * scale * 65536) / 65536
            z += a.z
            scale = Math.floor(scale * a.scale * 65536) / 65536
            alpha = Math.floor(alpha * a.alpha * 256) / 256
            const common = {
                id: a.id,
                script: a.script.id,
                x,
                y,
                z,
                scale,
                alpha: clamp(Math.floor(alpha * 64) / 64, 0, 1),
                flip: a.flip
            }
            if (a.kind === "toy") {
                const e = toy.spriteEntries.find(e => e.entry === a.entry)
                if (!e || a.frame >= e.frameCount) throw new Error(`Invalid sprite ${a.entry}/${a.frame}`)
                if (e.paletteCount !== 10 && a.palette >= e.paletteCount) throw new Error(`Invalid effect palette ${a.palette}`)
                layers.push({...common, kind: "toy", entry: a.entry, frame: a.frame, palette: a.palette})
            } else if (a.kind === "character") {
                if (a.slot < 30 || a.slot > 53) throw new Error(`Invalid pose ${a.slot}`)
                // The extracted Weeptchi field sheets start at firmware slot 30.
                layers.push({
                    ...common,
                    kind: "character",
                    fieldPoseIndex: a.slot - 30,
                    eyesFrame: a.eye,
                    mouthFrame: a.mouth
                })
            }
            for (const child of a.children) visit(child, x, y, z, scale, alpha)
        }

        visit(root, 0, 0, 0, 1, 1)
        layers.sort((a, b) => a.z - b.z || a.id - b.id)
        return {tick, finished, layers}
    }

    return {
        get tick() {
            return tick
        }, get finished() {
            return finished
        }, events, step() {
            if (finished) return snapshot()
            if (++tick >= maxTicks) throw new Error("Playback exceeded tick limit")
            update(root)
            if (root.dead) finished = true
            return snapshot()
        }
    }
}

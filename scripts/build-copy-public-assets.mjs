// Vite runs this plugin when writing the production build.
import fs from "node:fs"
import {join, relative, sep} from "node:path"

export function shouldCopyAsset(path) {
    return !/^paradise\/sprites\/[^/]+\/(?:eyes_(?:field|tama)_indices|sprite_tama)\.png$/.test(path)
}

export function copyPublicAssets() {
    let publicDir

    function configResolved(config) {
        publicDir = config.publicDir
    }

    function writeBundle({dir}) {
        if (!publicDir) return
        for (const entry of fs.readdirSync(publicDir)) {
            fs.cpSync(join(publicDir, entry), join(dir, entry), {
                recursive: true,
                filter: source => shouldCopyAsset(relative(publicDir, source).split(sep).join("/"))
            })
        }
    }

    return /** @satisfies {import("vite").Plugin} */ ({
        name: "copy-public-assets",
        configResolved,
        writeBundle
    })
}

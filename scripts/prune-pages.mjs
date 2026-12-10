import {existsSync} from "node:fs"
import {resolve} from "node:path"
import {fileURLToPath} from "node:url"

// Loaded by gh-pages via the --before-add option in package.json.
// noinspection JSUnusedGlobalSymbols
export default async function prunePages(git) {
    const buildDirectory = fileURLToPath(new URL("../dist/", import.meta.url))
    if (!existsSync(resolve(buildDirectory, "index.html"))) {
        throw new Error("Build Raven's Archive before publishing")
    }

    await git.exec("ls-files", "-z")
    const staleFiles = git.output.split("\0").filter(file =>
        file && !file.split("/").includes("..") && !existsSync(resolve(buildDirectory, file))
    )

    // Keep each Git invocation well below the Windows command-line limit.
    const batches = []
    let batch = []
    let length = 0
    for (const file of staleFiles) {
        const argumentLength = file.length + 3
        if (length + argumentLength > 8000 && batch.length) {
            batches.push(batch)
            batch = []
            length = 0
        }
        batch.push(file)
        length += argumentLength
    }
    if (batch.length) batches.push(batch)

    // Git locks the index while removing files, so run one batch at a time.
    await batches.reduce((pending, files) => pending.then(async () => {
        await git.exec("--literal-pathspecs", "rm", "-f", "--", ...files)
    }), Promise.resolve())
}

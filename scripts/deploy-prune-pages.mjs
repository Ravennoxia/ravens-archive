import {copyFileSync, existsSync, readdirSync} from "node:fs"
import {resolve, sep} from "node:path"
import {fileURLToPath} from "node:url"

// npm run deploy loads this hook through gh-pages --before-add.
// noinspection JSUnusedGlobalSymbols
export default async function prunePages(git) {
    const buildDirectory = fileURLToPath(new URL("../dist/", import.meta.url))
    if (!existsSync(resolve(buildDirectory, "index.html"))) {
        throw new Error("Build Raven's Archive before publishing")
    }

    await git.exec("ls-files", "-z")
    const buildFiles = new Set(readdirSync(buildDirectory, {recursive: true, withFileTypes: true})
        .filter(entry => entry.isFile())
        .map(entry => resolve(entry.parentPath, entry.name).slice(buildDirectory.length).split(sep).join("/")))
    const staleFiles = git.output.split("\0").filter(file =>
        file && !file.split("/").includes("..") && !buildFiles.has(file)
    )
    const staleNames = new Set(staleFiles.map(file => file.toLowerCase()))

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

    // On Windows, removing an old spelling can also remove the newly copied file.
    for (const file of buildFiles) {
        if (staleNames.has(file.toLowerCase())) {
            copyFileSync(resolve(buildDirectory, file), resolve(git.cwd, file))
        }
    }
}

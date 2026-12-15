import {defineConfig} from "vite"
import react from "@vitejs/plugin-react"
import {visualizer} from "rollup-plugin-visualizer"
import {copyPublicAssets} from "./scripts/build-copy-public-assets.mjs"

// https://vite.dev/config/
export default defineConfig(({command}) => {
    const isProduction = command === "build"
    const base = isProduction ? "/ravens-archive/" : "/"
    const buildVersion = String(Date.now())
    return {
        define: {
            "import.meta.env.VITE_BUILD_VERSION": JSON.stringify(isProduction ? buildVersion : "")
        },
        plugins: [
            react(),
            visualizer({
                open: true
            }),
            copyPublicAssets(),
            {
                name: "check-deployed-version",
                apply: "build",
                generateBundle() {
                    this.emitFile({type: "asset", fileName: "build-version.txt", source: buildVersion})
                },
                transformIndexHtml() {
                    return [{
                        tag: "script",
                        children: `
                            fetch(${JSON.stringify(base + "build-version.txt")}, {cache: "no-store"})
                                .then(response => response.ok ? response.text() : "")
                                .then(version => {
                                    if (!/^\\d{13}$/.test(version) || version <= "${buildVersion}") return
                                    const url = new URL(location.href)
                                    const requestedVersion = url.searchParams.get("build")
                                    if (requestedVersion && requestedVersion >= version) return
                                    url.searchParams.set("build", version)
                                    location.replace(url.href)
                                })
                                .catch(() => {})
                        `
                    }]
                }
            }
        ],
        base,
        build: {
            copyPublicDir: false,
            chunkSizeWarningLimit: 1000,
            rollupOptions: {
                output: {
                    manualChunks(id: string): string | undefined {
                        if (id.includes("ag-grid-community")) {
                            return "ag-grid-community"
                        }
                    }
                }
            }
        }
    }
})

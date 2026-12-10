export function getPortalRoot() {
    const portalRoot = document.getElementById("portal-root")
    if (!portalRoot) {
        console.error("portalRoot not found")
        return null
    }
    return portalRoot
}

export async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
    const response = await fetch(url, {signal})
    if (!response.ok) {
        throw new Error(`Could not load ${url} (HTTP ${response.status})`)
    }
    return await response.json() as T
}

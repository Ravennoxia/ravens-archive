export function isPartialSelection(selected: string[], allOptions: Record<string, string>) {
    return selected.length > 0 && selected.length < Object.keys(allOptions).length
}

export function isNoneSelected(selected: string[]) {
    return selected.length === 0
}

export function checkFilterPasses<T>(
    items: T[],
    selectedOptions: string[],
    allOptions: Record<string, string>,
    getValueToFilter: (item: T) => string | string[] | undefined | null,
    specificLogic?: (selected: string[], all: string[]) => boolean
): boolean {
    if (items.length === 0) {
        return false
    }
    const itemValues = Array.from(new Set(
        items.flatMap(getValueToFilter)
            .filter(val => val !== undefined && val !== null && val !== "") as string[]
    ))
    if (selectedOptions.length === Object.keys(allOptions).length) {
        return true
    }
    if (selectedOptions.length === 0) {
        return false
    }
    if (specificLogic) {
        return specificLogic(selectedOptions, itemValues)
    }
    return itemValues.some(val => selectedOptions.includes(val))
}

export function updateFilters(value: string, checked: boolean, prevFilters: string[]) {
    if (checked) {
        return [...prevFilters, value]
    }
    return prevFilters.filter(filter => filter !== value)
}

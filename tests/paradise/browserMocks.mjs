import {act, createElement} from "react"
import {createRoot} from "react-dom/client"

export function mockBrowser(context, globals) {
    for (const [name, value] of Object.entries(globals)) {
        const original = Object.getOwnPropertyDescriptor(globalThis, name)
        Object.defineProperty(globalThis, name, {configurable: true, value})
        context.after(() => {
            if (original) Object.defineProperty(globalThis, name, original)
            else delete globalThis[name]
        })
    }
}

/**
 * @param {(src: string, image: Partial<HTMLImageElement>) => void} [onDecode]
 * @param {(name: string) => void} [removeAttribute]
 */
export function mockImage(onDecode, removeAttribute) {
    return class {
        src = ""

        constructor() {
            /** @type {Partial<HTMLImageElement>} */
            const defaults = {
                naturalWidth: 128,
                naturalHeight: 32,
                decode: async () => onDecode?.(this.src, this),
                removeAttribute
            }
            Object.assign(this, defaults)
        }
    }
}

/** @param {() => Promise<void>} update */
export function flushReact(update) {
    return Promise.resolve(act(update))
}

// Mount hooks with React's real effect lifecycle. The probe renders no DOM nodes.
export function hookRoot(context, useValue) {
    const window = {}
    // React DOM reads this constructor when checking the active element.
    // noinspection SpellCheckingInspection
    Object.defineProperty(window, "HTMLIFrameElement", {
        value: function HTMLIFrameElement() {}
    })
    mockBrowser(context, {window, IS_REACT_ACT_ENVIRONMENT: true})
    const ownerDocument = {
        addEventListener() {
        }, defaultView: window
    }
    // React only needs the event target and owner document for this empty root.
    /** @type {unknown} */
    const container = {
        nodeType: 1, nodeName: "DIV", tagName: "DIV", ownerDocument, addEventListener() {
        }
    }
    const root = createRoot(/** @type {HTMLElement} */ (container))
    let current

    function Probe({selection}) {
        current = useValue(selection)
        return null
    }

    return {
        get value() {
            return current
        },
        render: (selection = undefined) => flushReact(async () => root.render(createElement(Probe, {selection}))),
        unmount: () => flushReact(async () => root.unmount())
    }
}

import {toySheetPath} from "./myLabPlayback.mjs"
import {memo} from "react"
import {type Manifest, optionLabel} from "./craftRoomModel.ts"
import {ColorSwatches} from "./ColorSwatches.tsx"

export const ToyGallery = memo(function ToyGallery({
                                                       manifest,
                                                       assetBase,
                                                       selectedToy,
                                                       color,
                                                       potion,
                                                       setToyName,
                                                       setColorName,
                                                       setPotion
                                                   }: {
    manifest: Manifest
    assetBase: URL
    selectedToy: string
    color: string
    potion: number
    setToyName: (name: string) => void
    setColorName: (color: string) => void
    setPotion: (potion: number) => void
}) {
    return (
        <section className="my-lab-toy-gallery" aria-label="Outside toy settings">
            <fieldset className="gallery my-lab-tile-gallery" aria-label="Toy">
                {manifest.toys.map(name => (
                    <button key={name} type="button" className="gallery-item my-lab-tile"
                            aria-pressed={name === selectedToy} onClick={() => setToyName(name)}>
                        <img className="my-lab-toy-icon" alt="" src={new URL(
                            toySheetPath(name, manifest.iconEntries[name], color), assetBase
                        ).href}/>
                        <span>{optionLabel(name)}</span>
                    </button>
                ))}
            </fieldset>
            <fieldset className="gallery my-lab-tile-gallery" aria-label="Movement potion">
                {manifest.motionVariants.map(({index, potionName, icon}) => (
                    <button key={index} type="button" className="gallery-item my-lab-tile"
                            aria-pressed={index === potion} onClick={() => setPotion(index)}>
                        <img className="my-lab-toy-icon" src={new URL(icon, assetBase).href} alt=""/>
                        <span>{optionLabel(potionName)}</span>
                    </button>
                ))}
            </fieldset>
            <ColorSwatches colors={manifest.colors} selected={color} label="Toy color" onSelect={setColorName}/>
        </section>
    )
})

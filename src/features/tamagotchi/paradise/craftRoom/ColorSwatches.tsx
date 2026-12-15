import {optionLabel} from "./craftRoomModel.ts"

const swatchColors: Record<string, string> = {
    grey: "#969696", red: "#e53545", pink: "#f485bd", purple: "#9b58cb", blue: "#3d81e5",
    turquoise: "#2bc7c3", green: "#59a844", yellow: "#f1d342", orange: "#ee8d32", white: "#fff"
}

export function ColorSwatches({colors, selected, label, onSelect}: {
    colors: string[]
    selected: string
    label: string
    onSelect: (color: string) => void
}) {
    return (
        <fieldset className="my-lab-swatches" aria-label={label}>
            {colors.map(color => (
                <button key={color} type="button" aria-label={optionLabel(color)}
                        title={optionLabel(color)} aria-pressed={color === selected}
                        style={{backgroundColor: swatchColors[color]}} onClick={() => onSelect(color)}/>
            ))}
        </fieldset>
    )
}

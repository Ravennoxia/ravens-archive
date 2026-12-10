import GridCellTooltip from "../../../global/GridCellTooltip.tsx"

export default function DigimonSpriteCell({cell, name, versions, deviceVersion, getSprite}: {
    cell: HTMLElement
    name: string
    versions: { device: string, devices: string[], sprites: string[] }[]
    deviceVersion: string
    getSprite: (sprites: string[]) => string | undefined
}) {
    const version = versions.find(entry => entry.device === deviceVersion)
    const sprite = getSprite(version?.sprites ?? [])

    return (
        <GridCellTooltip cell={cell} content={version?.devices.join(", ") ?? ""}>
            {sprite !== undefined && (
                <img className={"digi_sprite"} src={import.meta.env.BASE_URL + "digimon-images/" + sprite} alt={name}/>
            )}
        </GridCellTooltip>
    )
}

import type {ChangeEvent} from "react"
import "../../global/Global.css"

export default function TamaFilters({title, options, selectedOptions, onChange, radioName, onToggleAll}: {
    title: string,
    options: Record<string, string>,
    selectedOptions: string[],
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
    radioName?: string
    onToggleAll?: () => void
}) {
    const optionEntries = Object.entries(options)

    return (
        <>
            <strong>{title}:</strong>
            <div
                className={"filter-row"}
                role={radioName ? "radiogroup" : undefined}
                aria-label={radioName ? title : undefined}
            >
                {onToggleAll && (
                    <label>
                        <input
                            type="checkbox"
                            checked={selectedOptions.length === optionEntries.length}
                            onChange={onToggleAll}
                        />
                        Select all
                    </label>
                )}
                {optionEntries.map(([key, value]) => (
                    <label key={key}>
                        <input
                            type={radioName ? "radio" : "checkbox"}
                            name={radioName}
                            value={value}
                            checked={selectedOptions.includes(value)}
                            onChange={onChange}/>
                        {value}
                    </label>
                ))}
            </div>
        </>
    )
}

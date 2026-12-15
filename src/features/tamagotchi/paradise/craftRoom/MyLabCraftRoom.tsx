import * as Tabs from "@radix-ui/react-tabs"
import {useStoredSetting} from "../../../../global/useStoredSetting.ts"
import OutsideToys from "./OutsideToys.tsx"
import DecorPreview from "./DecorPreview.tsx"
import "./MyLabCraftRoom.css"

export default function MyLabCraftRoom() {
    const [tab, setTab] = useStoredSetting("my-lab.tab", "outside-toys", value =>
        value === "decor" ? "decor" : "outside-toys")

    return (
        <main className="my-lab-page">
            <Tabs.Root asChild value={tab}
                       onValueChange={value => setTab(value === "decor" ? "decor" : "outside-toys")}>
                <div className="my-lab-content">
                    <Tabs.List asChild aria-label="My Lab Craft Room">
                        <div className="my-lab-tabs">
                            <Tabs.Trigger value="outside-toys">Outside Toys</Tabs.Trigger>
                            <Tabs.Trigger value="decor">Planet Decor</Tabs.Trigger>
                        </div>
                    </Tabs.List>
                    <Tabs.Content value="outside-toys"><OutsideToys/></Tabs.Content>
                    <Tabs.Content value="decor"><DecorPreview/></Tabs.Content>
                </div>
            </Tabs.Root>
            <cite className="cite-planner">
                <span>
                    Made with research by{" "}
                    <a href="https://x.com/GMMan_BZFlag" target="_blank" rel="noopener noreferrer">Cyanic</a>
                    {" "}and Mameise's work on{" "}
                    <a href="https://mameise.github.io/Paramix-Studio/" target="_blank" rel="noopener noreferrer">
                        Paramix Studio
                    </a>. Last updated <time dateTime="2026-12-15">2026-12-15</time>
                </span>
            </cite>
        </main>
    )
}

import {Toolbar, ToolbarButton} from "@radix-ui/react-toolbar"
import {type Dispatch, type RefObject, type SetStateAction} from "react"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuSub,
    NavigationMenuTrigger
} from "@radix-ui/react-navigation-menu"
import {HamburgerMenuIcon, MoonIcon, PauseIcon, PlayIcon, SunIcon} from "@radix-ui/react-icons"
import {Link, useLocation} from "react-router"
import {Separator} from "@radix-ui/react-separator"
import "./Navigation.css"
import {PARADISE_DOWNLOAD_ITEM_LIMIT, ROUTE_TITLES, ROUTES} from "../../global/constants.ts"
import {Switch, SwitchThumb} from "@radix-ui/react-switch"

export default function Navigation(
    {
        navRef, setDisplayFilters, paradiseGridScale, paradiseSelectionSummary, onParadiseGridScaleChange,
        isDarkMode, setIsDarkMode, animationsPaused, setAnimationsPaused, downloadSelectionCount
    }: {
        navRef: RefObject<HTMLDivElement | null>
        setDisplayFilters: Dispatch<SetStateAction<boolean>>,
        paradiseGridScale: number,
        paradiseSelectionSummary: string,
        downloadSelectionCount: number,
        onParadiseGridScaleChange: (scale: number) => void,
        isDarkMode: boolean,
        setIsDarkMode: Dispatch<SetStateAction<boolean>>,
        animationsPaused: boolean,
        setAnimationsPaused: Dispatch<SetStateAction<boolean>>
    }) {

    const location = useLocation()
    const showFilters = location.pathname === ROUTES.tamaTable
    const showAnimations = location.pathname === ROUTES.digimonTable
    const currentTitle = ROUTE_TITLES[location.pathname] || ROUTE_TITLES[ROUTES.home]

    function handleFilterToggle() {
        setDisplayFilters(prevState => !prevState)
    }

    function handleDarkModeToggle(checked: boolean) {
        setIsDarkMode(checked)
    }

    function handleAnimationToggle() {
        setAnimationsPaused(prevState => !prevState)
    }

    return (
        <Toolbar ref={navRef} className={"nav-css"}>
            <div className={"nav-controls"}>
                <NavigationMenu>
                    <NavigationMenuList className="nav-menu-list">
                        <NavigationMenuItem>
                            <NavigationMenuTrigger className="nav-menu-toggle" aria-label="Navigation menu"
                                                   onClick={event => {
                                                       if (event.currentTarget.ariaExpanded === "true") event.preventDefault()
                                                   }}>
                                <HamburgerMenuIcon/>
                            </NavigationMenuTrigger>
                            <NavigationMenuContent className={"nav-content"}>
                                <NavigationMenuLink asChild>
                                    <Link to={ROUTES.home}>
                                        Homepage
                                    </Link>
                                </NavigationMenuLink>
                                <Separator className={"separator"}/>
                                <NavigationMenuSub style={{display: "contents"}}>
                                    <div className={"nav-sub-label"}>Tamagotchi:</div>
                                    <NavigationMenuLink asChild className={"nav-sub-item"}>
                                        <Link to={ROUTES.tamaTable}>
                                            {ROUTE_TITLES[ROUTES.tamaTable]}
                                        </Link>
                                    </NavigationMenuLink>
                                    <Separator className={"separator nav-sub-item"}/>
                                    <NavigationMenuLink asChild className={"nav-sub-item"}>
                                        <Link to={ROUTES.tamaTimeline}>
                                            {ROUTE_TITLES[ROUTES.tamaTimeline]}
                                        </Link>
                                    </NavigationMenuLink>
                                    <Separator className={"separator nav-sub-item"}/>
                                    <section className="nav-sub-item nav-group" aria-label="Paradise">
                                        <div className="nav-sub-label">Paradise:</div>
                                        <NavigationMenuLink asChild className="nav-sub-item">
                                            <Link to={ROUTES.paradise}>Online Lab</Link>
                                        </NavigationMenuLink>
                                        <Separator className="separator nav-sub-item"/>
                                        <NavigationMenuLink asChild className="nav-sub-item">
                                            <Link to={ROUTES.myLabCraftRoom}>My Lab Craft Room</Link>
                                        </NavigationMenuLink>
                                        <Separator className="separator nav-sub-item"/>
                                        <NavigationMenuLink asChild className="nav-sub-item">
                                            <Link to={ROUTES.paradiseDownloadItems}>Download Items</Link>
                                        </NavigationMenuLink>
                                    </section>
                                    <Separator className="separator nav-sub-item"/>
                                    <section className="nav-sub-item nav-group" aria-label="Uni">
                                        <div className="nav-sub-label">Uni:</div>
                                        <NavigationMenuLink asChild className="nav-sub-item">
                                            <Link to={ROUTES.uniOutfitPlanner}>Outfit Planner</Link>
                                        </NavigationMenuLink>
                                        <Separator className="separator nav-sub-item"/>
                                        <NavigationMenuLink asChild className="nav-sub-item">
                                            <Link to={ROUTES.uniRoomPlanner}>Room Planner</Link>
                                        </NavigationMenuLink>
                                    </section>
                                </NavigationMenuSub>
                                <Separator className={"separator"}/>
                                <NavigationMenuLink asChild>
                                    <Link to={ROUTES.digimonTable}>
                                        {ROUTE_TITLES[ROUTES.digimonTable]}
                                    </Link>
                                </NavigationMenuLink>
                                <Separator className={"separator"}/>
                                <NavigationMenuLink asChild>
                                    <Link to={ROUTES.bitzeeTable}>
                                        {ROUTE_TITLES[ROUTES.bitzeeTable]}
                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
                {location.pathname === ROUTES.paradiseDownloadItems && (
                    <>
                        <ToolbarButton type="submit" form="paradise-download-reset" className="nav-reset-page">
                            Reset
                        </ToolbarButton>
                        <output aria-label="Selected download items">{downloadSelectionCount}/{PARADISE_DOWNLOAD_ITEM_LIMIT}</output>
                    </>
                )}
                {showAnimations && (
                    <ToolbarButton onClick={handleAnimationToggle}>
                        {animationsPaused ? (
                            <PlayIcon/>
                        ) : (
                            <PauseIcon/>
                        )}
                    </ToolbarButton>
                )}
                {showFilters && (
                    <ToolbarButton onClick={handleFilterToggle}>
                        Filters
                    </ToolbarButton>
                )}
                {location.pathname === ROUTES.paradise && (
                    <div className={"nav-size-setting"}>
                        <ToolbarButton type="submit" form={"paradise-reset-form"} className={"nav-reset-page"}>
                            <span>Reset<br/>page</span>
                        </ToolbarButton>
                        <label htmlFor={"paradise-size"}>Zoom</label>
                        <input
                            id={"paradise-size"}
                            type="range"
                            min={1}
                            max={3}
                            step={1}
                            value={paradiseGridScale}
                            aria-valuetext={`${paradiseGridScale}×`}
                            onChange={event => onParadiseGridScaleChange(event.currentTarget.valueAsNumber)}
                        />
                        {paradiseSelectionSummary && (
                            <span className={"nav-paradise-summary"}>{paradiseSelectionSummary}</span>
                        )}
                    </div>
                )}
            </div>
            <strong className={"title-css"}>
                {currentTitle}
            </strong>
            <div className={"switch-parent"}>
                <SunIcon/>
                <Switch className={"switch-root"} checked={isDarkMode} onCheckedChange={handleDarkModeToggle}>
                    <SwitchThumb className={"switch-thumb"}/>
                </Switch>
                <MoonIcon/>
            </div>
        </Toolbar>
    )
}

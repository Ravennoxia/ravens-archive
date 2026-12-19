import "./App.css"
import {lazy, Suspense, useCallback, useEffect, useRef, useState} from "react"
import Navigation from "./features/navigation/Navigation.tsx"
import {BrowserRouter, Route, Routes} from "react-router"
import {PHONE_BREAKPOINT, ROUTES} from "./global/constants.ts"
import TamaTable from "./features/tamagotchi/tamaTable/TamaTable.tsx"
import TamaTimeline from "./features/tamagotchi/tamaTimeline/TamaTimeline.tsx"
import BitzeeTable from "./features/bitzee/BitzeeTable.tsx"
import HomePage from "./features/homepage/HomePage.tsx"
import UniOutfitPlanner from "./features/tamagotchi/uniPlanners/UniOutfitPlanner.tsx"
import UniRoomPlanner from "./features/tamagotchi/uniPlanners/UniRoomPlanner.tsx"
import {useStoredSetting} from "./global/useStoredSetting.ts"
import DigimonTable from "./features/digimon/DigimonTable.tsx"

const baseName = import.meta.env.BASE_URL
const defaultParadiseZoom = 2
const OnlineLab = lazy(() => import("./features/tamagotchi/paradise/onlineLab/OnlineLab.tsx"))
const MyLabCraftRoom = lazy(() => import("./features/tamagotchi/paradise/craftRoom/MyLabCraftRoom.tsx"))
const ParadiseDownloadItems = lazy(() => import("./features/tamagotchi/paradise/downloadItems/ParadiseDownloadItems.tsx"))

export default function App() {
    const navRef = useRef<HTMLDivElement>(null)
    const [isPhone, setIsPhone] = useState<boolean>(window.innerWidth < PHONE_BREAKPOINT)
    const [displayFilters, setDisplayFilters] = useState<boolean>(false)
    const [paradiseGridScale, setParadiseGridScale] = useStoredSetting<number>("paradise.zoom", defaultParadiseZoom, value =>
        value === 1 || value === 3 ? value : defaultParadiseZoom)
    const [paradiseSelectionSummary, setParadiseSelectionSummary] = useState("")
    const [downloadSelectionCount, setDownloadSelectionCount] = useState(0)
    const [animationsPaused, setAnimationsPaused] = useState<boolean>(false)
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedMode = localStorage.getItem("theme")
        if (savedMode === "dark") {
            return true
        }
        if (savedMode === "light") {
            return false
        }
        return globalThis.matchMedia("(prefers-color-scheme: dark)").matches
    })

    const themeMode = isDarkMode ? "dark" : "light"

    const handleResize = useCallback(() => {
        const newIsPhone = window.innerWidth < PHONE_BREAKPOINT
        if (newIsPhone !== isPhone) {
            setIsPhone(newIsPhone)
        }
    }, [isPhone])

    useEffect(() => {
        window.addEventListener("resize", handleResize)
        return () => {
            window.removeEventListener("resize", handleResize)
        }
    }, [handleResize])

    useEffect(() => {
        const mediaQuery = globalThis.matchMedia("(prefers-color-scheme: dark)")
        const handleSystemThemeChange = (event: MediaQueryListEvent) => {
            setIsDarkMode(event.matches)
        }

        mediaQuery.addEventListener("change", handleSystemThemeChange)

        const htmlElement = document.documentElement
        if (isDarkMode) {
            htmlElement.dataset.theme = "dark"
            localStorage.setItem("theme", "dark")
        } else {
            htmlElement.dataset.theme = "light"
            localStorage.setItem("theme", "light")
        }
        return () => {
            mediaQuery.removeEventListener("change", handleSystemThemeChange)
        }
    }, [isDarkMode])

    return (
        <BrowserRouter basename={baseName}>
            <div className={"app-div"}>
                <Navigation
                    navRef={navRef}
                    setDisplayFilters={setDisplayFilters}
                    paradiseGridScale={paradiseGridScale}
                    paradiseSelectionSummary={paradiseSelectionSummary}
                    downloadSelectionCount={downloadSelectionCount}
                    onParadiseGridScaleChange={setParadiseGridScale}
                    isDarkMode={isDarkMode}
                    setIsDarkMode={setIsDarkMode}
                    animationsPaused={animationsPaused}
                    setAnimationsPaused={setAnimationsPaused}
                />
                <Routes>
                    <Route
                        path={ROUTES.home}
                        element={
                            <HomePage/>
                        }
                    />
                    <Route
                        path={ROUTES.tamaTable}
                        element={
                            <TamaTable displayFilters={displayFilters}
                                       themeMode={themeMode}
                                       isPhone={isPhone}/>
                        }
                    />
                    <Route
                        path={ROUTES.tamaTimeline}
                        element={
                            <TamaTimeline/>
                        }
                    />
                    <Route
                        path={ROUTES.uniOutfitPlanner}
                        element={
                            <UniOutfitPlanner urlBase={baseName}/>
                        }
                    />
                    <Route
                        path={ROUTES.uniRoomPlanner}
                        element={
                            <UniRoomPlanner urlBase={baseName}/>
                        }
                    />
                    <Route
                        path={ROUTES.paradise}
                        element={
                            <Suspense fallback={<output>Loading Paradise Online Lab…</output>}>
                                <OnlineLab
                                    gridScale={paradiseGridScale}
                                    onResetZoom={() => setParadiseGridScale(defaultParadiseZoom)}
                                    onSelectionSummaryChange={setParadiseSelectionSummary}
                                />
                            </Suspense>
                        }
                    />
                    <Route
                        path={ROUTES.myLabCraftRoom}
                        element={
                            <Suspense fallback={<output>Loading My Lab Craft Room…</output>}>
                                <MyLabCraftRoom/>
                            </Suspense>
                        }
                    />
                    <Route
                        path={ROUTES.paradiseDownloadItems}
                        element={
                            <Suspense fallback={<output>Loading Paradise Download Items…</output>}>
                                <ParadiseDownloadItems onSelectionCountChange={setDownloadSelectionCount}/>
                            </Suspense>
                        }
                    />
                    <Route
                        path={ROUTES.digimonTable}
                        element={
                            <DigimonTable themeMode={themeMode}
                                          isPhone={isPhone}
                                          animationsPaused={animationsPaused}/>
                        }
                    />
                    <Route
                        path={ROUTES.bitzeeTable}
                        element={
                            <BitzeeTable themeMode={themeMode}/>
                        }
                    />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

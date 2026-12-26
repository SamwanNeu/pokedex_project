import { useState } from "react";
import { Outlet } from "react-router";
import Header from "./Header.jsx";
import { useTeamContext } from "./TeamContext";
import useTheme from "./useTheme";
import usePokemon from "./usePokemon";
import useTeamMembers from "./useTeamMembers";

export default function App() {
    const { theme, toggleTheme } = useTheme();
    const { roster, loading, error, progress, retry, dataSource, dataMode, setDataMode } = usePokemon();
    const team = useTeamContext();
    const teamMembers = useTeamMembers(team.teamIds, roster);
    const outletContext = { roster, dataSource, teamMembers };

    return (
        <section className="space-y-8 p-4 sm:p-6 lg:p-10 min-h-screen
                            bg-red-50 text-slate-900
                            dark:bg-slate-950 dark:text-slate-100
                            w-full min-w-0">
        <a href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-red-600 text-white p-3 rounded"
            onClick={event => {
                event.preventDefault();
                document.getElementById("main-content").focus();
            }}>
        Skip to main content
        </a>

        <Header
            theme={theme}
            toggleTheme={toggleTheme}
            dataMode={dataMode}
            setDataMode={setDataMode}/>

        <div id="main-content" tabIndex={-1}>
            {loading && (
                <div className="space-y-3">
                    <p role="status" className="font-bold">Loading Pokémon... {progress}% </p>
                    <div className="h-4 w-full rounded-full bg-gray-200 overflow-hidden">
                        <div
                            className="h-full bg-red-500 transition-all duration-300"
                            style={{ width: `${progress}%` }}/>
                    </div>
                </div>
            )}
            
            {!loading && dataSource === "sample" && (
                <div role="status"
                    className="border border-amber-400 rounded-lg p-4
                        bg-amber-100 dark:bg-amber-950 space-y-3">
                    <h2 className="font-bold">Sample mode</h2>

                    {error && <p>{error}</p>}
                    <p>Showing {roster.length} sample Pokémon.</p>

                    {dataMode === "live" && (
                        <button
                            type="button"
                            onClick={retry}
                            className="border border-amber-500 rounded-md
                                px-4 py-2">
                        Retry live data
                        </button>
                    )}
                </div>
            )}

            {!loading && (
                <Outlet context={outletContext} />
            )}

        </div>
    </section>
    );
}

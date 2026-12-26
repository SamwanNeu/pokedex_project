import { NavLink } from "react-router";
import { useTeamContext } from "./TeamContext";

function Header({
    theme,
    toggleTheme,
    dataMode,
    setDataMode
    }) {

    const linkStyle = ({ isActive }) =>
        isActive
            ? "font-bold border-b-2 border-red-600"
            : "hover:text-red-600";
    const { teamIds } = useTeamContext();
    const teamCount = teamIds.length;

    return (
        <header className="border-b bg-white p-4
                        dark:bg-slate-900 dark:border-slate-700">

            <div className="flex items-center gap-3">
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
                    <span className="absolute inset-x-0 top-1/2 h-0.5 bg-slate-900" />
                    <span className="relative h-3 w-3 rounded-full border-2 border-slate-900 bg-red-600" />
                </span>

                <span className="text-xl font-bold">
                    Pokédex Field Guide
                </span>
            </div>

            <nav aria-label="Main navigation"
                className="flex flex-wrap gap-4 mt-4">
                <NavLink to="/" end className={linkStyle}>
                    Field Guide
                </NavLink>

                <NavLink to="/team" className={linkStyle}>
                    Team Builder ({teamCount})
                </NavLink>

                <NavLink to="/compare" className={linkStyle}>
                    Compare
                </NavLink>

                <NavLink to="/quiz" className={linkStyle}>
                    Quiz
                </NavLink>
            </nav>

            <button
                type="button"
                onClick={toggleTheme}
                className="mt-4 border rounded-md px-3 py-2
                    bg-slate-100 dark:bg-slate-800">
                {theme === "light" ? "Dark mode" : "Light mode"}
            </button>
            <div className="mt-4 flex items-center gap-2">

                <label htmlFor="data-mode">
                    Data source:
                </label>

                <select
                    id="data-mode"
                    value={dataMode}
                    onChange={event => setDataMode(event.target.value)}
                    className="border rounded-md px-3 py-2
                        bg-white dark:bg-slate-800">
                <option value="live">Live data</option>
                <option value="sample">Sample data</option>
                </select>

            </div>
        </header>
    );
}

export default Header;
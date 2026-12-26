import { NavLink } from "react-router";
import { useTeamContext } from "./TeamContext";

function Header({ theme, toggleTheme, dataMode, setDataMode }) {
    const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg border font-medium transition-colors ${
        isActive
            ? "bg-red-600 text-white border-red-600"
            : "bg-white text-black border-slate-300 hover:bg-red-200"
    }`;
    const { teamIds } = useTeamContext();
    const teamCount = teamIds.length;

    return (
        <header className="border-b bg-white p-4 dark:bg-slate-900 dark:border-slate-700">

            <div className="flex items-center gap-3">
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
                    <span className="absolute inset-x-0 top-1/2 h-0.5 bg-slate-900" />
                    <span className="relative h-3 w-3 rounded-full border-2 border-slate-900 bg-red-600" />
                </span>

                <span className="text-4xl font-bold">
                    Pokédex Field Guide
                </span>
            </div>

        <div className="flex flex-row justify-between">
            <nav aria-label="Main navigation"
                className="flex flex-wrap gap-4 mt-4">
                
                
                
                <NavLink to="/" end className={linkStyle}>
                    Field Guide
                </NavLink>

                <NavLink to="/team" className={linkStyle}>
                    My Team ({teamCount})
                </NavLink>

                <NavLink to="/compare" className={linkStyle}>
                    Compare Pokémon
                </NavLink>

                <NavLink to="/quiz" className={linkStyle}>
                    'Who's That Pokémon?' Quiz
                </NavLink>
            </nav>

            <button
                type="button"
                onClick={toggleTheme}
                className="mt-4 border rounded-md px-3 py-2 bg-slate-100 dark:bg-slate-800">
                {theme === "light" ? "Dark mode" : "Light mode"}
                🔅
            </button>
        </div>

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
                <   option value="live">Live data</option>
                    <option value="sample">Sample data</option>
                </select>
            </div>

        </header>
    );
}

export default Header;
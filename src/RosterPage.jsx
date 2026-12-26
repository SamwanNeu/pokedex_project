import { useOutletContext, useSearchParams } from "react-router";
import PokemonCard from "./PokemonCard.jsx";
import Footer from "./Footer.jsx";
import Section from "./Section.jsx";
import TrainerNote from "./TrainerNote";
import TeamSummary from "./TeamSummary";
import filterRoster from "./filterRoster.mjs";
import usePageTitle from "./usePageTitle";
import { useTeamContext } from "./TeamContext";

const pokemonTypes = [
    "All",
    "Normal",
    "Fire",
    "Water",
    "Electric",
    "Grass",
    "Ice",
    "Fighting",
    "Poison",
    "Ground",
    "Flying",
    "Psychic",
    "Bug",
    "Rock",
    "Ghost",
    "Dragon",
    "Dark",
    "Steel",
    "Fairy"
];
const controlClass = "border border-slate-300 rounded-md px-3 py-2 bg-white text-black dark:bg-white dark:text-black dark:border-slate-600 focus-visible:outline-2 focus-visible:outline-red-500";

export default function RosterPage() {
    usePageTitle("Field Guide");

    const { roster, teamMembers, dataSource } = useOutletContext();
    const { removeMember, clearTeam } = useTeamContext();
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";
    const selectedType = searchParams.get("type");
    const type = pokemonTypes.includes(selectedType) ? selectedType : "All";
    const selectedSort = searchParams.get("sort");
    const sortBy = selectedSort === "alphabet-asc" ? "alphabet-asc" : "id-asc";
    const view = searchParams.get("view") === "list" ? "list" : "grid";
    const pageNumber = Number(searchParams.get("page"));
    const currentPage = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;
    function updateParam(key, value, resetPage = false) {
        setSearchParams(previous => {
            const params = new URLSearchParams(previous);
            params.set(key, value);
            if (resetPage) {
                params.set("page", "1");
            }
            return params;
        });
    }
    function setQuery(value) {
        updateParam("q", value, true);
    }
    function setType(value) {
        updateParam("type", value, true);
    }
    function setSortBy(value) {
        updateParam("sort", value, true);
    }
    function setCurrentPage(value) {
        updateParam("page", value);
    }
    function setView(value) {
        updateParam("view", value);
    }
    const filteredRoster = filterRoster(roster, query, type);
    const sortedRoster = [...filteredRoster].sort((a, b) => {
        if (sortBy === "id-asc") {
            return a.id - b.id;
        }
        if (sortBy === "alphabet-asc") {
            return a.name.localeCompare(b.name);
        }
        return 0;
    });
    const itemsPerPage = 12;
    const totalPages = Math.max( 1, Math.ceil(sortedRoster.length / itemsPerPage));
    const page = Math.min( currentPage, totalPages );
    const startIndex = ( page - 1 ) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedRoster = sortedRoster.slice( startIndex, endIndex );
    function clearFilters() { setSearchParams({ q: "", type: "All", sort: "id-asc", page: "1", view: view });
    }

    return (
        <main className="p-10">
        <h1 className="page-title p-4">Field Guide</h1>
            <div className="p-2 bg-red-100 border-red-700 border-r-2 border-l-2 border-t-2 rounded-t-4xl dark:text-black">
            <TeamSummary
                members={teamMembers}
                onRemove={removeMember}
                onClear={clearTeam}/>
            </div>
            <div className="flex flex-row justify-between p-5 bg-white border-black border-r-2 border-l-2 dark:text-black">
                <div className="flex flex-row gap-2 sm:flex-row sm:items-end">
                    <label>
                    Search Pokemon
                        <input
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            className={controlClass} />
                    </label>
                    <button
                        onClick={() => setQuery("")}
                        className={controlClass}>
                    Clear
                    </button>
                </div>

                <div className="flex flex-row items-center gap-2">
                    <label className={controlClass}>
                    Type
                        <select
                            className="bg-white text-black dark:bg-white dark:text-black"
                            value={type}
                            onChange={e => setType(e.target.value)}>
                        {pokemonTypes.map(t => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                        ))}
                        </select>
                    </label>
                    <label className={controlClass}>
                    Sort
                        <select
                            className="bg-white text-black dark:bg-white dark:text-black"
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}>
                        <option value="id-asc">Pokedex number</option>
                        <option value="alphabet-asc">Name A-Z</option>
                        </select>
                    </label> 
                    <button
                        onClick={clearFilters}
                        className={controlClass}>
                    Clear Filters
                    </button>
                </div>
            </div>

            <section className="p-3 bg-red-100 border-red-700 border-r-2 border-l-2 border-b-2 rounded-b-4xl">
                <div className="flex flex-row p-2 justify-between">
                    <h1 className="text-8xl font-bold p-4 text-red-600">Pokédex</h1>
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setView("grid")}
                            aria-pressed={view === "grid"}
                            className={`border h-15 rounded-md px-4 ${
                                view === "grid"
                                    ? "bg-red-600 text-white"
                                    : "bg-white dark:bg-slate-800"
                            }`}>
                        Grid
                        </button>
                        <button
                            type="button"
                            onClick={() => setView("list")}
                            aria-pressed={view === "list"}
                            className={`border h-15 rounded-md px-4 py-2 ${
                                view === "list"
                                    ? "bg-red-600 text-white"
                                    : "bg-white dark:bg-slate-800"
                            }`}>
                            List
                        </button>
                    </div>
                </div>

                <p role="status" className="p-4 mt-4 text-sm text-slate-600 dark:text-slate-400">
                    Showing {sortedRoster.length === 0 ? 0 : startIndex + 1}
                    {" - "}
                    {Math.min(endIndex, sortedRoster.length)}
                    {" of "}
                    {sortedRoster.length} Pokémon
                </p>
                {sortedRoster.length > 0 ? (
                    <div className={`p-4 mt-6 gap-4 ${
                        view === "grid"
                            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                            : "flex flex-col"}`}>
                        {paginatedRoster.map(pokemon => (
                            <PokemonCard
                                key={pokemon.id}
                                pokemon={pokemon}
                                view={view}/>
                        ))}
                    </div>
                ) : (
                    <div className="mt-6 border rounded-lg p-8 text-center
                        bg-white dark:bg-slate-800">
                        <h2 className="font-bold text-lg">
                            No Pokémon found
                        </h2>
                        <p className="mt-2 text-slate-500 dark:text-slate-400">
                            Try changing your search or filters.
                        </p>
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-4 border rounded-md px-4 py-2">
                            Clear filters
                        </button>
                    </div>
                )}
            </section>

                {sortedRoster.length > 0 && (
                    <div className="p-5 mt-3 flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => setCurrentPage(1)}
                            disabled={page === 1}
                            className="primary-button">
                        First
                        </button>

                        <button
                            type="button"
                            onClick={() => setCurrentPage(page - 1)}
                            disabled={page === 1}
                            className="primary-button">
                        Previous
                        </button>

                        <p role="status" className="font-medium">Page {page} of {totalPages}</p>

                        <button
                            type="button"
                            onClick={() => setCurrentPage(page + 1)}
                            disabled={page === totalPages}
                            className="primary-button">
                        Next
                        </button>
                        <button
                            type="button"
                            onClick={() => setCurrentPage(totalPages)}
                            disabled={page === totalPages}
                            className="primary-button">
                        Last
                        </button>

                    </div>
                )}

            <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="panel m-5">
                    <Section title="Trainer's Guide">
                        <ul>
                            <li>This pokemon is going to be accompanying you throughout your journey, so choose wisely!</li>
                            <li>What is your favourite Pokemon type?</li>
                            <li>Go on and start your journey into the world of Pokemon with your new buddy!</li>
                        </ul>
                    </Section>
                </div>

                <div className="panel m-5">
                    <Section title="Trainer note">
                        <TrainerNote />
                    </Section>
                </div>
            </div>

            <Footer />
        </main>
    );
}


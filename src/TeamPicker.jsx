import { useState } from "react";
import { useTeamContext } from "./TeamContext";
import { MAX_TEAM_SIZE } from "./useTeam";
import TypeBadge from "./TypeBadge";

export default function TeamPicker({ roster }) {

    const [query, setQuery] = useState("");

    const { teamIds, addMember } = useTeamContext();

    const isTeamFull = teamIds.length >= MAX_TEAM_SIZE;

    const search = query.trim().toLowerCase();

    const filteredPokemon = roster.filter(pokemon =>
        pokemon.name.toLowerCase().includes(search) ||
        pokemon.id === Number(search)
    );

    const results = filteredPokemon.slice(0, 12);

    return (
        <section
            id="team-picker"
            className="border rounded-xl p-5 space-y-4
                bg-white dark:bg-slate-800"
        >
            <h2 className="text-xl font-bold">
                Select Pokémon
            </h2>

            <label className="flex flex-col gap-2">
                Search by name or number

                <input
                    id="team-search"
                    type="search"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search Pokémon..."
                    className="border rounded-md p-3
                        bg-white dark:bg-slate-900"
                />
            </label>

            <p role="status" className="text-sm">
                Showing {results.length} of {filteredPokemon.length} results
            </p>

            {isTeamFull && (
                <p className="text-sm font-medium">
                    Your team is full. Remove a Pokémon to add another.
                </p>
            )}

            {results.length === 0 && (
                <p>No Pokémon match your search.</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2
                lg:grid-cols-3 gap-3">

                {results.map(pokemon => {

                    const isOnTeam = teamIds.includes(pokemon.id);

                    return (
                        <article
                            key={pokemon.id}
                            className="border rounded-lg p-3
                                flex items-center gap-3"
                        >
                            <img
                                src={pokemon.image}
                                alt={pokemon.name}
                                loading="lazy"
                                className="w-16 h-16 object-contain"
                            />

                            <div className="flex-1 space-y-2">

                                <h3 className="font-bold capitalize">
                                    {pokemon.name}
                                </h3>

                                <div className="flex flex-wrap gap-1">
                                    {pokemon.types.map(type => (
                                        <TypeBadge
                                            key={type}
                                            type={type}
                                        />
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    disabled={isOnTeam || isTeamFull}
                                    onClick={() => addMember(pokemon.id)}
                                    className="bg-red-600 text-white
                                        rounded-md px-3 py-1
                                        disabled:opacity-40"
                                >
                                    {isOnTeam ? "On Team" : "Add"}
                                </button>

                            </div>
                        </article>
                    );
                })}

            </div>

        </section>
    );
}
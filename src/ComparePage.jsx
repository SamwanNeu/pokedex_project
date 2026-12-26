import { useOutletContext, useSearchParams } from "react-router";
import usePageTitle from "./usePageTitle";
import sampleData from "./samplePokemon.json";
import CompareCard from "./CompareCard.jsx";
import CompareStats from "./CompareStats.jsx";
import TypeMatchups from "./TypeMatchups.jsx";

export default function ComparePage() {
    usePageTitle("Compare");

    const { teamMembers } = useOutletContext();
    const [searchParams, setSearchParams] = useSearchParams();
    const firstId = searchParams.get("first") || "";
    const secondId = searchParams.get("second") || "";

    function setFirstId(value) {
        setSearchParams(previous => {
            const params = new URLSearchParams(previous);
            if (value) {
                params.set("first", value);
            } else {
                params.delete("first");
            }
            return params;
        });
    }

    function setSecondId(value) {
        setSearchParams(previous => {
            const params = new URLSearchParams(previous);
            if (value) {
                params.set("second", value);
            } else {
                params.delete("second");
            }
            return params;
        });
    }

    function swapPokemon() {
        setSearchParams(previous => {
            const params = new URLSearchParams(previous);
            params.set("first", secondId);
            params.set("second", firstId);
            return params;
        });
    }

    const samplePokemon = sampleData.map(pokemon => ({
        ...pokemon,
        image: `${import.meta.env.BASE_URL}pokemon/${pokemon.id}.png`} ) );
    const extraMembers = teamMembers.filter(pokemon =>
        !pokemon.unavailable &&
        !samplePokemon.some(sample => sample.id === pokemon.id) );
    const availablePokemon = [...samplePokemon, ...extraMembers]
        .sort((a, b) => a.id - b.id);
    const firstPokemon = availablePokemon.find(pokemon =>
        pokemon.id === Number(firstId) );
    const secondPokemon = availablePokemon.find(pokemon =>
        pokemon.id === Number(secondId) );
    const selectClass = "w-full border rounded-md p-3 bg-white dark:bg-slate-900";

    return (
        <section className="border bg-red-100 rounded-4xl space-y-6 p-5 m-5 mr-10 ml-10">

            <h1 className="text-4xl font-bold dark: text-black">Compare Pokémon</h1>
            <p className="text-slate-600 dark:text-slate-400">
                Select two Pokémon to compare their stats,
                types and strengths.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <label className="space-y-2">
                    <span className="block text-xl font-medium dark: text-black">
                        First Pokémon</span>
                    <select
                        value={firstId}
                        onChange={e => setFirstId(e.target.value)}
                        className={selectClass}>
                        <option value="">Choose a Pokémon</option>
                        {availablePokemon.map(pokemon => (
                            <option
                                key={pokemon.id}
                                value={pokemon.id}
                                disabled={pokemon.id === Number(secondId)}>
                            #{pokemon.id} - {pokemon.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="space-y-2">

                    <span className="block text-xl font-medium dark: text-black">
                        Second Pokémon
                    </span>

                    <select
                        value={secondId}
                        onChange={e => setSecondId(e.target.value)}
                        className={selectClass}>
                    <option value="">Choose a Pokémon</option>
                        {availablePokemon.map(pokemon => (
                        <option
                            key={pokemon.id}
                            value={pokemon.id}
                            disabled={pokemon.id === Number(firstId)}>
                            #{pokemon.id} - {pokemon.name}
                        </option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="flex justify-center">
                <button
                    type="button"
                    onClick={swapPokemon}
                    disabled={
                        !firstPokemon ||
                        !secondPokemon ||
                        firstPokemon.id === secondPokemon.id
                    }
                    className="border rounded-md px-5 py-2
                        bg-white hover:bg-slate-100
                        dark:bg-slate-800 dark:hover:bg-slate-700
                        disabled:opacity-40 disabled:cursor-not-allowed">
                    ⇄ Swap Pokémon
                </button>
            </div>

            {firstPokemon && secondPokemon &&
                firstPokemon.id !== secondPokemon.id ? (
                <div className="space-y-4">

                    <h2 className="text-xl font-bold capitalize text-center">
                        {firstPokemon.name} vs {secondPokemon.name}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <CompareCard pokemon={firstPokemon} />
                        <CompareCard pokemon={secondPokemon} />
                    </div>

                    <CompareStats
                        firstPokemon={firstPokemon}
                        secondPokemon={secondPokemon}/>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">
                            Defensive Matchup Comparison</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2
                            gap-4 items-start">
                            <div className="space-y-3 min-w-0">
                                <h3 className="text-lg font-bold capitalize text-center">
                                    {firstPokemon.name}</h3>
                                <TypeMatchups types={firstPokemon.types} />
                            </div>

                            <div className="space-y-3 min-w-0">
                                <h3 className="text-lg font-bold capitalize text-center">
                                    {secondPokemon.name}</h3>
                                <TypeMatchups types={secondPokemon.types} />
                            </div>

                        </div>
                    </section>

                </div>
            ) : (
                <p className="border rounded-xl p-5 text-center dark: text-black">
                    Select two Pokémon to begin comparing.</p>
            )}

        </section>
    );
}
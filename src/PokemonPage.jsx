import { Link, useParams, useLocation, useOutletContext } from "react-router";
import { MAX_TEAM_SIZE } from "./useTeam";
import { useTeamContext } from "./TeamContext";
import usePageTitle from "./usePageTitle";
import PokemonFacts from "./PokemonFacts.jsx";
import usePokemonDetails from "./usePokemonDetails";
import StatBars from "./StatBars";
import TypeBadge from "./TypeBadge";
import TypeMatchups from "./TypeMatchups";
import EvolutionChain from "./EvolutionChain";

export default function PokemonPage() {
    const { id } = useParams();
    const location = useLocation();
    const { roster } = useOutletContext();
    const { teamIds, toggleMember } = useTeamContext();
    const { pokemon, species, evolution, loading, error, retry } = usePokemonDetails(id);
    const pokemonIndex = roster.findIndex(p => p.id === Number(id));
    const previousPokemon = pokemonIndex > 0 ? roster[pokemonIndex - 1] : null;
    const nextPokemon =
        pokemonIndex !== -1 && pokemonIndex < roster.length - 1 ? roster[pokemonIndex + 1] : null;
    
    usePageTitle(pokemon ? pokemon.name : "Pokémon Details");

    if (loading) {
        return (
            <section className="space-y-4">
                <h1 className="text-2xl font-bold">Pokémon Details</h1>
                <p role="status">Loading Pokémon details...</p>
            </section>
        );
    }
    if (error || !pokemon) {
        return (
            <section className="space-y-4">
                <h1 className="text-2xl font-bold">{error || "Pokémon not found"}</h1>
                <button
                    type="button"
                    onClick={retry}
                    className="border rounded-md px-4 py-2">
                    Try again
                </button>
                <Link
                    to="/"
                    className="block underline">
                    Back to Field Guide
                </Link>
            </section>
        );
    }

    const isOnTeam = teamIds.includes(pokemon.id);
    const isTeamFull = teamIds.length >= MAX_TEAM_SIZE;
    const disableTeamButton = !isOnTeam && isTeamFull;

    return (
        <section className="space-y-4">
            <div className="panel bg-red-200 mr-10 ml-10 mt-5">
                <div className="flex gap-4 topbot">
                    <Link to="/"
                    className="primary-button">
                        Back to roster
                    </Link>
                    {location.state?.from === "/team" && (
                        <Link to="/team"
                        className="primary-button">
                            Back to team
                        </Link>
                    )}
                </div>

                <div className="flex justify-between gap-4 topbot">
                    {previousPokemon && (
                        <Link
                            to={`/pokemon/${previousPokemon.id}`}
                            state={location.state}
                            className="primary-button">
                            Previous Pokémon: {previousPokemon.name}
                        </Link>
                    )}
                    {nextPokemon && (
                        <Link
                            to={`/pokemon/${nextPokemon.id}`}
                            state={location.state}
                            className="primary-button">
                            Next Pokémon: {nextPokemon.name}
                        </Link>
                    )}
                </div>
            </div>

            <div className="panel mr-10 ml-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <section className="border rounded-xl p-5 space-y-3
                        bg-white dark:bg-slate-800">
                        <div className="flex flex-col items-center">
                            <img
                                src={pokemon.image}
                                alt={pokemon.name}
                                className="w-full max-w-80 h-80 object-contain mx-auto"/>
                        </div>

                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            #{String(pokemon.id).padStart(4, "0")}</p>

                        <h1 className="page-title capitalize">{pokemon.name}</h1>

                        <div className="flex flex-wrap gap-2">
                            {pokemon.types.map(type => (
                                <TypeBadge key={type} type={type} />
                            ))}
                        </div>
                        
                        <hr></hr>

                            <h2 className="section-title">Pokémon Description</h2>
                            <p className="">{pokemon.description}</p>

                        <div className="flex flex-wrap gap-3 mt-4 items-center">
                            <button
                                type="button"
                                onClick={() => toggleMember(pokemon.id)}
                                disabled={disableTeamButton}
                                className={`rounded-md px-4 py-2 text-white
                                    disabled:opacity-40 disabled:cursor-not-allowed ${
                                        isOnTeam
                                            ? "bg-slate-600 hover:bg-slate-700"
                                            : "bg-red-600 hover:bg-red-700"
                                    }`}>
                                {isOnTeam ? "Remove from Team" : "Add to Team"}
                            </button>
                            <Link
                                to={`/compare?first=${pokemon.id}`}>
                                Compare
                            </Link>
                        </div>

                        {isTeamFull && !isOnTeam && (
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Your team is full. Remove a Pokémon to add another.
                            </p>
                        )}
                    </section>
                    
                    <div>
                     <section className="p-4 space-y-3">   
                        <h2 className="section-title">Pokémon Facts</h2>
                        <PokemonFacts pokemon={pokemon} />
                    </section>

                    <section className="p-4 space-y-3
                        bg-white dark:bg-slate-800">
                        <h2 className="section-title">Species Information</h2>
                        <p className="capitalize">
                            <strong>Habitat: </strong>
                            {species?.habitat?.name || "Unknown"}</p>
                        <p className="capitalize">
                            <strong>Growth Rate: </strong>
                            {species?.growth_rate?.name.replaceAll("-", " ") || "Unknown"}</p>
                        <p>
                            <strong>Capture Rate: </strong>
                            {species?.capture_rate ?? "Unknown"}</p>
                        <p>
                            <strong>Base Happiness: </strong>
                            {species?.base_happiness ?? "Unknown"}</p>
                        <p className="capitalize">
                            <strong>Egg Groups: </strong>
                            {species?.egg_groups
                                .map(group => group.name)
                                .join(", ") || "Unknown"}
                        </p>
                    </section>

                    <TypeMatchups types={pokemon.types} />
                    </div>

                </div>
                
                <div className="grid grid-cols-2">
                    <StatBars stats={pokemon.stats} />
                    <EvolutionChain
                        chain={evolution}
                        currentId={pokemon.id}/>
                </div>

            </div>

        </section>
    );
}

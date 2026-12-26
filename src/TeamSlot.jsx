import { Link } from "react-router";
import TypeBadge from "./TypeBadge";

export default function TeamSlot({ pokemon, slot, onRemove }) {

    return (
        <article className="border rounded-xl p-4 space-y-3
            bg-white dark:bg-slate-800">

            <p className="text-sm text-slate-500 dark:text-slate-400">
                Slot {slot}
            </p>

            {pokemon ? (
                <>
                    {pokemon.image && (
                        <img
                            src={pokemon.image}
                            alt={pokemon.name}
                            className="w-full h-36 object-contain"
                        />
                    )}

                    <h2 className="text-lg font-bold capitalize">
                        {pokemon.name}
                    </h2>

                    {pokemon.unavailable ? (
                        <p className="text-sm">
                            Pokémon information unavailable.
                        </p>
                    ) : (
                        <>
                            <div className="flex flex-wrap gap-2">
                                {pokemon.types.map(type => (
                                    <TypeBadge key={type} type={type} />
                                ))}
                            </div>

                            <p>BST: {pokemon.bst}</p>
                        </>
                    )}

                    <Link
                        to={`/pokemon/${pokemon.id}`}
                        state={{ from: "/team" }}
                        className="block border rounded-md p-2 text-center"
                    >
                        View Pokémon
                    </Link>

                    <button
                        type="button"
                        onClick={() => onRemove(pokemon.id)}
                        className="w-full rounded-md p-2
                            bg-red-600 text-white hover:bg-red-700"
                    >
                        Remove
                    </button>
                </>
            ) : (
                <div className="min-h-64 flex flex-col
                    items-center justify-center gap-3">

                    <span className="text-5xl" aria-hidden="true">
                        +
                    </span>

                    <p className="font-medium">Empty Slot</p>

                    <button
                        type="button"
                        onClick={() => {
                            document.getElementById("team-search")?.focus();
                        }}
                        className="border rounded-md px-4 py-2">
                    Add Pokémon
                    </button>

                </div>
            )}

        </article>
    );
}
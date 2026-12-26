import { Link } from "react-router";
import TypeBadge from "./TypeBadge";

export default function CompareCard({ pokemon }) {

    return (
        <article className="border rounded-xl p-5 space-y-3
            bg-white dark:bg-slate-800 text-center">

            <p className="text-sm text-slate-500 dark:text-slate-400">
                #{String(pokemon.id).padStart(4, "0")}
            </p>

            <img
                src={pokemon.image}
                alt={pokemon.name}
                className="w-full h-48 object-contain"
            />

            <h2 className="text-2xl font-bold capitalize">
                {pokemon.name}
            </h2>

            <div className="flex flex-wrap justify-center gap-2">

                {pokemon.types.map(type => (
                    <TypeBadge key={type} type={type} />
                ))}

            </div>

            <div className="border-t pt-3">

                <p className="text-sm">Base Stat Total</p>

                <p className="text-3xl font-bold">
                    {pokemon.bst}
                </p>

            </div>

            <Link
                to={`/pokemon/${pokemon.id}`}
                className="block border rounded-md p-2"
            >
                View Pokémon
            </Link>

        </article>
    );
}
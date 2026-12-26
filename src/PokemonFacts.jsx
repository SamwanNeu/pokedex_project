export default function PokemonFacts({ pokemon }) {

    if (!pokemon) {
        return <p>Pokémon facts unavailable.</p>;
    }

    return (
        <dl className="space-y-2">
            <dt className="font-bold">Height</dt>
            <dd>{pokemon.height} m</dd>

            <dt className="font-bold">Weight</dt>
            <dd>{pokemon.weight} kg</dd>

            <dt className="font-bold">Abilities</dt>
            <dd className="capitalize">
                {pokemon.abilities.join(", ")}
            </dd>
        </dl>
    );
}
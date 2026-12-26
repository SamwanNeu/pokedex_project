export default function formatPokemon(pokemonData, speciesData = null) {

    const id = pokemonData.id;

    const englishDescription = speciesData?.flavor_text_entries.find(
        entry => entry.language.name === "en"
    );

    const description = englishDescription
    ? englishDescription.flavor_text.replace(/\f|\n/g, " ")
    : "View Pokémon details to learn more.";

    const types = pokemonData.types.map(
        entry => entry.type.name
    );

    const stats = pokemonData.stats.map(entry => ({
        name: entry.stat.name,
        value: entry.base_stat
    }));

    const bst = stats.reduce((total, stat) => {
        return total + stat.value;
    }, 0);

    return {
        id,
        name: pokemonData.name,

        type: types
            .map(type => type.charAt(0).toUpperCase() + type.slice(1))
            .join(" / "),

        types: types,

        description,

        image: pokemonData.sprites.other["official-artwork"].front_default
            || pokemonData.sprites.front_default,

        height: pokemonData.height / 10,
        weight: pokemonData.weight / 10,

        abilities: pokemonData.abilities.map(
            entry => entry.ability.name
        ),

        stats: stats,
        bst: bst
    };
}
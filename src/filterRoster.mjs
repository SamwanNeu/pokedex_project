export default function filterRoster(roster, query, type) {

    const search = query.trim().toLowerCase();

    return roster.filter(pokemon => {

        const matchesName = pokemon.name
            .toLowerCase()
            .includes(search);

        const matchesId = pokemon.id === Number(search);

        const matchesType = type === "All" ||
            pokemon.types.includes(type.toLowerCase());

        return (matchesName || matchesId) && matchesType;
    });
}
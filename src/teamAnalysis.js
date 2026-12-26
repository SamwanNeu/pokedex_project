import { pokemonTypes, getMultiplier } from "./typeChart";

export function getTypeCoverage(members) {
    const teamTypes = [
        ...new Set(members.flatMap(pokemon => pokemon.types))
    ];
    const covered = pokemonTypes.filter(defendingType =>
        teamTypes.some(attackType =>
            getMultiplier(attackType, [defendingType]) > 1
        )
    );
    const uncovered = pokemonTypes.filter(type =>
        !covered.includes(type)
    );
    return { covered, uncovered };
}

export function getSharedWeaknesses(members) {
    const weaknesses = pokemonTypes.map(type => {
        const weakMembers = members.filter(pokemon =>
            getMultiplier(type, pokemon.types) > 1
        );
        return {
            type: type,
            count: weakMembers.length,
            members: weakMembers
        };
    });
    return weaknesses
        .filter(weakness => weakness.count >= 2)
        .sort((a, b) => b.count - a.count);
}

export function getAverageStats(members) {
    const statNames = [
        "hp",
        "attack",
        "defense",
        "special-attack",
        "special-defense",
        "speed"
    ];
    const validMembers = members.filter(pokemon =>
        Array.isArray(pokemon.stats) &&
        statNames.every(name =>
            pokemon.stats.some(stat =>
                stat.name === name && Number.isFinite(stat.value)
            )
        )
    );
    return statNames.map(name => {
        const total = validMembers.reduce((sum, pokemon) => {
            const stat = pokemon.stats.find(stat =>
                stat.name === name
            );
            return sum + stat.value;
        }, 0);
        return {
            name: name,
            value: validMembers.length > 0
                ? Math.round(total / validMembers.length)
                : 0
        };
    });
}
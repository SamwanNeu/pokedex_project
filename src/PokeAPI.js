const API_URL = "https://pokeapi.co/api/v2";

export async function fetchData(url, signal) {

    const response = await fetch(url, { signal });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return await response.json();
}

export async function getPokemonList(limit = 1025, signal) {
    return fetchData(
        `${API_URL}/pokemon?limit=${limit}&offset=0`,
        signal
    );
}

export async function getPokemon(id, signal) {
    return fetchData(`${API_URL}/pokemon/${id}`, signal);
}

export async function getSpecies(id, signal) {
    return fetchData(`${API_URL}/pokemon-species/${id}`, signal);
}

export async function getEvolutionChain(url, signal) {
    return fetchData(url, signal);
}
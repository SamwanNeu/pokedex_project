import { useState, useEffect } from "react";
import { getPokemon, getSpecies, getEvolutionChain } from "./PokeAPI";
import formatPokemon from "./formatPokemon";

export default function usePokemonDetails(id) {

    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);
    const [evolution, setEvolution] = useState(null);

    function retry() {
        setRetryCount(count => count + 1);
    }

    useEffect(() => {

        const controller = new AbortController();

        async function loadPokemon() {

            setLoading(true);
            setError("");
            setPokemon(null);
            setSpecies(null);

            const pokemonId = Number(id);

            if (
                !Number.isInteger(pokemonId) ||
                pokemonId < 1 ||
                pokemonId > 1025
            ) {
                setError("Pokémon not found.");
                setLoading(false);
                return;
            }

            try {
                const [pokemonData, speciesData] = await Promise.all([
                    getPokemon(id, controller.signal),
                    getSpecies(id, controller.signal)
                ]);

                if (controller.signal.aborted) return;

                setPokemon(formatPokemon(pokemonData, speciesData));
                setSpecies(speciesData);
                if (speciesData.evolution_chain?.url) {
                    try {
                        const evolutionData = await getEvolutionChain(
                            speciesData.evolution_chain.url,
                            controller.signal
                        );

                        if (!controller.signal.aborted) {
                            setEvolution(evolutionData.chain);
                        }

                    } catch (err) {
                        if (!controller.signal.aborted) {
                            setEvolution(null);
                        }
                    }
                }
            } catch (err) {

                if (controller.signal.aborted) return;

                if (err.message.includes("404")) {
                    setError("Pokémon not found.");
                } else {
                    setError("Unable to load Pokémon details.");
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadPokemon();

        setEvolution(null);

        return () => controller.abort();

    }, [id, retryCount]);

    return { pokemon, species, evolution, loading, error, retry };
}
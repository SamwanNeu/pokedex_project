import { useState, useEffect } from "react";
import { getPokemonList, fetchData } from "./PokeAPI";
import { readCache, saveCache } from "./pokemonCache";
import formatPokemon from "./formatPokemon";
import sampleData from "./samplePokemon.json";

const POKEMON_LIMIT = 1025;
const samplePokemon = sampleData.map(pokemon => ({
    ...pokemon,
    image: `${import.meta.env.BASE_URL}pokemon/${pokemon.id}.png`
}));

export default function usePokemon() {

    const [roster, setRoster] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [progress, setProgress] = useState(0);
    const [retryCount, setRetryCount] = useState(0);
    const [dataSource, setDataSource] = useState("live");
    const [dataMode, setDataMode] = useState("live");

    function retry() {
        setRetryCount(current => current + 1);
    }

    // Fetch Pokémon data from PokéAPI
    useEffect(() => {
    
    const controller = new AbortController();

    let cancelled = false;
    let timedOut = false;

    const timeout = setTimeout(() => {
        timedOut = true;
        controller.abort();
    }, 60000);

    async function fetchPokemon() {
            try {
                setLoading(true);
                setProgress(0);
                setError("");

            if (dataMode === "sample") {
                setRoster(samplePokemon);
                setDataSource("sample");
                setProgress(100);
                setLoading(false);

                clearTimeout(timeout);

                return;
            }

                try {
                    const cachedRoster = readCache(POKEMON_LIMIT);

                    if (cachedRoster) {
                        setRoster(cachedRoster);
                        setProgress(100);
                        setDataSource("live");

                        console.log("Pokémon loaded from cache");

                        return;
                    }
                    } catch (error) {
                        console.warn("Could not read Pokémon cache:", error);
                    }

                const data = await getPokemonList(
                    POKEMON_LIMIT,
                    controller.signal
                );

                const pokemonList = data.results.filter(pokemon => {
                const id = Number(
                        pokemon.url.split("/").filter(Boolean).pop()
                    );

                    return id >= 1 && id <= POKEMON_LIMIT;
                });

                const formattedPokemon = [];
                const batchSize = 20;

                for (let i = 0; i < pokemonList.length; i += batchSize) {

                    const batch = pokemonList.slice(i, i + batchSize);

                    const batchResults = await Promise.all(
                        batch.map(async pokemon => {

                        const pokemonData = await fetchData(
                            pokemon.url,
                            controller.signal
                        );

                            return formatPokemon(pokemonData);
                        })
                    );
                
                if (cancelled || timedOut) return;

                formattedPokemon.push(...batchResults);
                setProgress(
                    Math.round(
                        (formattedPokemon.length / pokemonList.length) * 100
                    )
                );
            }

            if (cancelled || timedOut) return;

            setRoster(formattedPokemon);
            setDataSource("live");
            saveCache(formattedPokemon);

            } catch (err) {

                controller.abort();

                if (cancelled) return;

                if (timedOut) {
                    setError("PokéAPI took too long to respond.");
                } else {
                    setError("Unable to connect to PokéAPI.");
                }

                setRoster(samplePokemon);
                setDataSource("sample");
                setProgress(100);

            } finally {

                clearTimeout(timeout);

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchPokemon();

        return () => {
            cancelled = true;
            clearTimeout(timeout);
            controller.abort();
        };

        }, [retryCount, dataMode]);

    return {
        roster,
        loading,
        error,
        progress,
        retry,
        dataSource,
        dataMode,
        setDataMode
    };
}
import { useState, useEffect } from "react";
import { getPokemon } from "./PokeAPI";
import formatPokemon from "./formatPokemon";
import sampleData from "./samplePokemon.json";

export default function useTeamMembers(teamIds, roster) {

    const [extraMembers, setExtraMembers] = useState([]);

    useEffect(() => {

        const controller = new AbortController();

        async function loadMissingMembers() {

            const missingIds = teamIds.filter(id =>
                !roster.some(pokemon => pokemon.id === id)
            );

            const results = await Promise.all(
                missingIds.map(async id => {

                    const sample = sampleData.find(
                        pokemon => pokemon.id === id
                    );

                    if (sample) {
                        return {
                            ...sample,
                            image: `${import.meta.env.BASE_URL}pokemon/${id}.png`
                        };
                    }

                    try {
                        const data = await getPokemon(
                            id,
                            controller.signal
                        );

                        return formatPokemon(data);

                    } catch {
                        return null;
                    }
                })
            );

            if (!controller.signal.aborted) {
                setExtraMembers(results.filter(Boolean));
            }
        }

        loadMissingMembers();

        return () => controller.abort();

    }, [teamIds, roster]);

    const members = teamIds.map(id =>
        roster.find(pokemon => pokemon.id === id) ||
        extraMembers.find(pokemon => pokemon.id === id) ||
        {
            id,
            name: `Pokémon #${id}`,
            unavailable: true
        }
    );

    return members;
}
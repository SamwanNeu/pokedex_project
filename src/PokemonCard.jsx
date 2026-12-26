import React from 'react'
import './card.css';
import { useState } from 'react';
import PracticeCounter from './PracticeCounter';
import { Link } from "react-router";
import TypeBadge from "./TypeBadge";
import { useTeamContext } from "./TeamContext";
import { MAX_TEAM_SIZE } from "./useTeam";
import { getSpecies } from "./PokeAPI";

export default function PokemonCard({ pokemon, view = "grid" }) {

    const primaryType = pokemon.type.split("/")[0].trim();
    const typeColors = {
        Grass: "bg-green-400",
        Fire: "bg-red-500",
        Water: "bg-blue-500",
        Electric: "bg-yellow-300",
        Rock: "bg-yellow-600",
        Normal: "bg-gray-400",
        Bug: "bg-lime-400",
        Poison: "bg-purple-400",
        Flying: "bg-sky-300",
        Ground: "bg-amber-600",
        Fighting: "bg-orange-600",
        Psychic: "bg-pink-400",
        Ice: "bg-cyan-300",
        Ghost: "bg-indigo-500",
        Dragon: "bg-violet-600",
        Dark: "bg-gray-800",
        Steel: "bg-slate-400",
        Fairy: "bg-pink-300"
    };
    const typeColor = typeColors[primaryType] || "bg-gray-400";
    const [showDetails, setShowDetails] = useState(false);
    const [description, setDescription] = useState("");
    const [loadingDescription, setLoadingDescription] = useState(false);
    const [descriptionError, setDescriptionError] = useState("");
    const { teamIds, toggleMember } = useTeamContext();
    const isOnTeam = teamIds.includes(pokemon.id);
    const isTeamFull = teamIds.length >= MAX_TEAM_SIZE;
    const disableTeamButton = !isOnTeam && isTeamFull;

    console.log(pokemon.name, pokemon.description);


    async function toggleDetails() {
        setShowDetails(!showDetails);
        if (showDetails || description || loadingDescription) return;

        setLoadingDescription(true);
        setDescriptionError("");
        try {
            const speciesData = await getSpecies(pokemon.id);
            const englishDescription = speciesData.flavor_text_entries.find(
                entry => entry.language.name === "en"
            );
            setDescription(
                englishDescription
                    ? englishDescription.flavor_text.replace(/\f|\n/g, " ")
                    : "No description available."
            );
        } catch (error) {
            setDescriptionError("Unable to load description.");
        } finally {
            setLoadingDescription(false);
        }
    }


    return (
    <article className={`border rounded-xl p-4 gap-4
            bg-white dark:bg-slate-800 ${
                view === "grid"
                    ? "flex flex-col"
                    : "flex flex-col sm:flex-row sm:items-center"}`}>
        <div className='flex flex-col justify-start'>
            <div className="flex justify-center">
            <img
                src={pokemon.image}
                alt={pokemon.name}
                loading="lazy"
                className={`object-contain shrink-0 ${
                    view === "grid"
                        ? "w-full h-40"
                        : "w-full h-28 sm:w-28"
                }`}/>
            </div>

            <div className="flex-1 space-y-2">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    #{String(pokemon.id).padStart(4, "0")}</p>
                <h2 className="section-title capitalize">{pokemon.name}</h2>
                <div className="flex flex-wrap gap-2">
                    {pokemon.types.map(type => (
                        <TypeBadge key={type} type={type}/>
                    ))}
                </div>
                <p className="text-sm font-medium">BST: {pokemon.bst}</p>
            </div>
                
            <div>
                <button
                    className="secondary-button"
                    type="button"
                    aria-expanded={showDetails}
                    onClick={toggleDetails}>
                {showDetails ? "Hide details" : "Show details"}
                </button>
                {showDetails && (
                    <div className="mt-2 mb-2 text-sm">
                        {loadingDescription && (
                            <p>Loading description...</p>
                        )}
                        {descriptionError && (
                            <p className="text-red-500">{descriptionError}</p>
                        )}
                        {description && <p>{description}</p>}
                    </div>
                )}
            </div>


            <div className="flex flex-col gap-2">
                <Link
                    to={`/pokemon/${pokemon.id}`}
                    className="block border rounded-md p-2 text-center
                    hover:bg-slate-100 dark:hover:bg-slate-700">
                    View Pokémon
                </Link>
                <div className='flex flex-row justify-between items-center'>
                    <div className="">
                        <button
                            className="secondary-button *:disabled:opacity-50"
                            type="button"
                            aria-pressed={isOnTeam}
                            disabled={disableTeamButton}
                            onClick={() => toggleMember(pokemon.id)}>
                        {isOnTeam ? "Remove from team" : "Select for team"}
                        </button>
                        {isTeamFull && !isOnTeam && (
                            <p className="text-xs text-slate-500 dark:text-slate-400">Team is full.</p>
                        )}
                    </div>
                    <div className="font-medium text-slate-700">
                        {isOnTeam ? "On your team" : "Not on your team"}
                    </div>
                </div>
            </div>

        </div>
    </article>
  );
}
import { Link } from "react-router";

function getPokemonId(url) {
    return Number(url.split("/").filter(Boolean).pop());
}

function getRequirement(details) {
    if (!details) return "Unknown requirement";
    const requirements = [];

    if (details.min_level) {
        requirements.push(`Level ${details.min_level}`);
    }
    if (details.item) {
        requirements.push(
            `Use ${details.item.name.replaceAll("-", " ")}`
        );
    }
    if (details.held_item) {
        requirements.push(
            `Hold ${details.held_item.name.replaceAll("-", " ")}`
        );
    }
    if (details.min_happiness) {
        requirements.push(`Happiness ${details.min_happiness}`);
    }

    if (details.time_of_day) {
        requirements.push(details.time_of_day);
    }
    if (details.known_move) {
        requirements.push(
            `Know ${details.known_move.name.replaceAll("-", " ")}`
        );
    }
    if (details.trigger?.name === "trade") {
        requirements.push("Trade");
    }
    if (requirements.length === 0) {
        return details.trigger?.name.replaceAll("-", " ")
            || "Special requirement";
    }
    return requirements.join(" + ");
}

function EvolutionStage({ stage, currentId }) {
    const id = getPokemonId(stage.species.url);
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    return (
        <div className="flex flex-row items-center gap-4">

            <Link
                to={`/pokemon/${id}`}
                aria-current={id === currentId ? "page" : undefined}
                className={`border rounded-xl p-4 text-center ${
                    id === currentId
                        ? "border-red-500 bg-red-100 dark:bg-red-950"
                        : "bg-white dark:bg-slate-800"
                }`}>
                <img
                    src={image}
                    alt={stage.species.name}
                    loading="lazy"
                    className="w-28 h-28 object-contain mx-auto"/>

                <p className="text-sm">#{String(id).padStart(4, "0")}</p>
                <p className="font-bold capitalize">{stage.species.name}</p>

                {id === currentId && (
                    <p className="text-sm font-medium">Current Pokémon</p>
                )}
            </Link>

            {stage.evolves_to.length > 0 && (
                <div className="flex flex-wrap justify-center gap-4">
                    {stage.evolves_to.map(next => (
                        <div
                            key={next.species.name}
                            className="flex flex-row items-center gap-2">
                            <div className="flex flex-col items-center">
                                <span aria-hidden="true">→</span>
                                <p className="text-sm capitalize text-center">
                                    {next.evolution_details
                                        .map(getRequirement)
                                        .join(" or ") || "Special requirement"}</p>
                            </div>
                            <EvolutionStage
                                stage={next}
                                currentId={currentId}/>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default function EvolutionChain({ chain, currentId }) {
    return (
        <section className="p-5 space-y-4
            bg-white dark:bg-slate-800">
            <h2 className="text-xl font-bold">Evolution Chain</h2>
            {chain ? (
                <EvolutionStage
                    stage={chain}
                    currentId={currentId}/>
            ) : (
                <p>Evolution information unavailable.</p>
            )}
        </section>
    );
}
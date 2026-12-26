import { Link } from "react-router";
import { MAX_TEAM_SIZE } from "./useTeam";

export default function TeamSummary({
    members = [],
    onRemove,
    onClear
    }) {

    function handleClearTeam() {
        const confirmed = window.confirm(
            "Are you sure you want to remove all Pokémon from your team?"
        );
        if (confirmed) {
            onClear();
        }
    }

    return (
        <section
            aria-label="Your team"
            className="space-y-3 p-4">
            <h3 className="text-4xl font-bold">Your team</h3>
            <p role="status" className="text-sm">Team count: {members.length} / {MAX_TEAM_SIZE}</p>
            {members.length === 0 && (
                <p>Your team is empty.</p>
            )}
            
            <ul className="space-y-2">
                {members.map(pokemon => (
                    <li
                        key={pokemon.id}
                        className="flex items-center justify-between
                            gap-3 border rounded-md p-2">
                        <Link
                            to={`/pokemon/${pokemon.id}`}
                            className="capitalize font-medium">
                            {pokemon.name}
                        </Link>
                        <button
                            type="button"
                            onClick={() => onRemove(pokemon.id)}
                            className="border rounded-md px-3 py-1">
                        Remove
                        </button>
                    </li>
                ))}
            </ul>

            <button
                type="button"
                disabled={members.length === 0}
                onClick={handleClearTeam}
                className="border rounded-md px-3 py-2
                    disabled:opacity-40">
            Clear Team
            </button>
        </section>
    );
}
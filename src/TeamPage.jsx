import { useOutletContext } from "react-router";
import { useTeamContext } from "./TeamContext";
import { MAX_TEAM_SIZE } from "./useTeam";
import usePageTitle from "./usePageTitle";
import TeamSlot from "./TeamSlot";
import TeamPicker from "./TeamPicker";
import TeamAnalysis from "./TeamAnalysis.jsx";

export default function TeamPage() {

    usePageTitle("Team Builder");

    const { teamMembers, roster } = useOutletContext();
    const { teamIds, removeMember, clearTeam } = useTeamContext();

    const slots = Array.from(
        { length: MAX_TEAM_SIZE },
        (_, index) => teamMembers[index] || null
    );

    function handleClearTeam() {
        const confirmed = window.confirm(
            "Are you sure you want to remove all Pokémon from your team?"
        );

        if (confirmed) {
            clearTeam();
        }
    }

    return (
        <section className="space-y-6">

            <h1 className="text-3xl font-bold">
                Team Builder
            </h1>

            <p className="text-slate-600 dark:text-slate-400">
                Build your team of up to six Pokémon.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <p role="status" className="font-medium">
                    Team members: {teamIds.length} / {MAX_TEAM_SIZE}
                </p>
                <button
                    type="button"
                    onClick={handleClearTeam}
                    disabled={teamIds.length === 0}
                    className="bg-red-600 text-white rounded-md px-4 py-2
                        hover:bg-red-700 disabled:opacity-40
                        disabled:cursor-not-allowed">
                    Clear Team
                </button>
            </div>

            <TeamAnalysis members={teamMembers} />

            <div className="grid grid-cols-1 sm:grid-cols-2
                lg:grid-cols-3 gap-4">

                {slots.map((pokemon, index) => (
                    <TeamSlot
                        key={index}
                        pokemon={pokemon}
                        slot={index + 1}
                        onRemove={removeMember}
                    />
                ))}

            </div>
            
            <TeamPicker roster={roster} />

        </section>
    );
}
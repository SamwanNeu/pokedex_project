import { MAX_TEAM_SIZE } from "./useTeam";
import { getTypeCoverage, getSharedWeaknesses, getAverageStats } from "./teamAnalysis";
import TeamAverageStats from "./TeamAverageStats";
import TypeBadge from "./TypeBadge";

export default function TeamAnalysis({ members }) {

    const validMembers = members.filter(pokemon =>
        !pokemon.unavailable && Number.isFinite(pokemon.bst)
    );
    const totalBST = validMembers.reduce(
        (total, pokemon) => total + pokemon.bst, 0
    );
    const averageBST = validMembers.length > 0
        ? Math.round(totalBST / validMembers.length)
        : 0;
    const { covered, uncovered } = getTypeCoverage(validMembers);
    const averageStats = getAverageStats(validMembers);
    const sharedWeaknesses = getSharedWeaknesses(validMembers);

    return (
        <section className="border rounded-xl p-5 space-y-4
            bg-white dark:bg-slate-800">

            <h2 className="text-xl font-bold">Team Summary</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="border rounded-lg p-4">
                    <p className="text-sm">Team Members</p>
                    <p className="text-2xl font-bold">{members.length} / {MAX_TEAM_SIZE}</p>
                </div>
                <div className="border rounded-lg p-4">
                    <p className="text-sm">Average BST</p>
                    <p className="text-2xl font-bold">{averageBST}</p>
                </div>
                <div className="border rounded-lg p-4">
                    <p className="text-sm">Type Coverage</p>
                    <p className="text-2xl font-bold">{covered.length} / 18</p>
                </div>
                <div className="border rounded-lg p-4">
                    <p className="text-sm">Shared Weaknesses</p>
                    <p className="text-2xl font-bold">{sharedWeaknesses.length}</p>
                </div>
            </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <div className="border-t pt-4 space-y-4">
                    <h3 className="text-lg font-bold">Offensive Advantage</h3>
                    <div className="space-y-2">
                        <p className="font-medium text-green-700 dark:text-green-400">Types Covered ({covered.length})</p>
                        <div className="flex flex-wrap gap-2">
                            {covered.length === 0 && <p>None</p>}
                            {covered.map(type => (
                                <TypeBadge key={type} type={type} />
                            ))}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <p className="font-medium text-red-600 dark:text-red-400">Types Uncovered({uncovered.length})</p>
                        <div className="flex flex-wrap gap-2">
                            {uncovered.length === 0 && <p>None</p>}
                            {uncovered.map(type => (
                                <TypeBadge key={type} type={type} />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-4 space-y-4">
                    <h3 className="text-lg font-bold">Defensive Disadvantages</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        Types that deal super-effective damage against
                        two or more team members.
                    </p>
                    {sharedWeaknesses.length === 0 && (
                        <p>No shared weaknesses detected.</p>
                    )}
                    {sharedWeaknesses.map(weakness => (
                        <div
                            key={weakness.type}
                            className="border rounded-lg p-3 space-y-2">
                            <div className="flex flex-wrap items-center gap-3">
                                <TypeBadge type={weakness.type} />
                                <p className="font-medium">{weakness.count} Pokémon weak</p>
                            </div>
                            <p className="text-sm capitalize">
                                {weakness.members
                                    .map(pokemon => pokemon.name)
                                    .join(", ")}
                            </p>
                            <div className="h-2 rounded-full bg-slate-200
                                dark:bg-slate-700 overflow-hidden">
                                <div
                                    className="h-full bg-red-600 rounded-full"
                                    style={{
                                        width: `${weakness.count / validMembers.length * 100}%`
                                    }}/>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div>
                <TeamAverageStats stats={averageStats} />
            </div>
        </div>
            

            {validMembers.length < members.length && (
                <p className="text-sm text-amber-600 dark:text-amber-400">
                    Some Pokémon information is unavailable.
                    Analysis may be incomplete.
                </p>
            )}

        </section>
    );
}
import TypeBadge from "./TypeBadge";
import { getDefensiveMatchups } from "./typeChart";

export default function TypeMatchups({ types }) {

    const { weak, resistant, immune } =
        getDefensiveMatchups(types);

    return (
        <section className="p-5 space-y-5
            bg-white dark:bg-slate-800">

            <h2 className="text-xl font-bold">Defensive Type Matchups</h2>

            <div className="space-y-2">
                <h3 className="font-bold text-red-600
                    dark:text-red-400">
                    Weak to</h3>

                <div className="flex flex-wrap gap-3">
                    {weak.length === 0 && <p>None</p>}
                    {weak.map(item => (
                        <div key={item.type}
                            className="flex items-center gap-2">
                            <TypeBadge type={item.type} />
                            <span>{item.multiplier}×</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="font-bold text-green-700dark:text-green-400">Resistant to</h3>
                <div className="flex flex-wrap gap-3">
                    {resistant.length === 0 && <p>None</p>}
                    {resistant.map(item => (
                        <div key={item.type}
                            className="flex items-center gap-2">
                            <TypeBadge type={item.type} />
                            <span>{item.multiplier}×</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="font-bold">Immune to</h3>
                <div className="flex flex-wrap gap-3">
                    {immune.length === 0 && <p>None</p>}
                    {immune.map(item => (
                        <div key={item.type}
                            className="flex items-center gap-2">
                            <TypeBadge type={item.type} />
                            <span>{item.multiplier}×</span>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
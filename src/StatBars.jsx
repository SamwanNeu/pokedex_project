const statNames = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Attack",
    "special-defense": "Sp. Defense",
    speed: "Speed"
};

export default function StatBars({ stats = [] }) {

    const bst = stats.reduce((total, stat) => total + stat.value, 0);

    return (
        <section className="p-5 space-y-4
            bg-white dark:bg-slate-800">

            <h2 className="text-xl font-bold">Base Stats</h2>

            {stats.map(stat => (
                <div key={stat.name} className="space-y-1">

                    <div className="flex justify-between">
                        <span>{statNames[stat.name]}</span>
                        <span className="font-bold">{stat.value}</span>
                    </div>

                    <div className="h-3 rounded-full
                        bg-slate-200 dark:bg-slate-700 overflow-hidden">

                        <div
                            className="h-full rounded-full bg-red-500"
                            style={{
                                width: `${Math.min(stat.value / 255 * 100, 100)}%`
                            }}
                        />

                    </div>
                </div>
            ))}

            <div className="border-t pt-3 flex justify-between font-bold">
                <span>Base Stat Total</span>
                <span>{bst}</span>
            </div>

        </section>
    );
}
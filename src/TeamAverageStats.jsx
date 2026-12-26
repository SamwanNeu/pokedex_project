export default function TeamAverageStats({ stats }) {

    const statNames = {
        hp: "HP",
        attack: "Attack",
        defense: "Defense",
        "special-attack": "Sp. Attack",
        "special-defense": "Sp. Defense",
        speed: "Speed"
    };

    return (
        <div className="border-t pt-4 space-y-4">

            <h3 className="text-lg font-bold">
                Average Base Stats
            </h3>

            {stats.map(stat => (

                <div key={stat.name} className="space-y-1">

                    <div className="flex justify-between">

                        <span>{statNames[stat.name]}</span>

                        <span className="font-bold">
                            {stat.value}
                        </span>

                    </div>

                    <div className="h-3 rounded-full
                        bg-slate-200 dark:bg-slate-700
                        overflow-hidden">

                        <div
                            className="h-full bg-red-500 rounded-full"
                            style={{
                                width: `${Math.min(stat.value / 255 * 100, 100)}%`
                            }}
                        />

                    </div>

                </div>
            ))}

        </div>
    );
}
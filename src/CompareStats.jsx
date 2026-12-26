export default function CompareStats({ firstPokemon, secondPokemon }) {

    const statNames = {
        hp: "HP",
        attack: "Attack",
        defense: "Defense",
        "special-attack": "Sp. Attack",
        "special-defense": "Sp. Defense",
        speed: "Speed"
    };

    const firstBST = firstPokemon.bst;
    const secondBST = secondPokemon.bst;

    return (
        <section className="border rounded-xl p-5 space-y-5
            bg-white dark:bg-slate-800">

            <h2 className="text-xl font-bold">
                Base Stat Comparison
            </h2>

            <div className="grid grid-cols-2 gap-4
                font-bold capitalize text-center">

                <p>{firstPokemon.name}</p>
                <p>{secondPokemon.name}</p>

            </div>

            {Object.entries(statNames).map(([name, label]) => {

                const firstValue = firstPokemon.stats.find(
                    stat => stat.name === name
                )?.value ?? 0;

                const secondValue = secondPokemon.stats.find(
                    stat => stat.name === name
                )?.value ?? 0;

                return (
                    <div key={name} className="space-y-2">

                        <p className="text-center text-sm font-medium">
                            {label}
                        </p>

                        <div className="grid grid-cols-2 gap-4">

                            {/* First Pokémon */}

                            <div className="space-y-1">

                                <p className={`text-right ${
                                    firstValue > secondValue
                                        ? "font-bold text-green-700 dark:text-green-400"
                                        : ""
                                }`}>
                                    {firstValue}
                                    {firstValue > secondValue && " ↑"}
                                </p>

                                <div className="h-3 bg-slate-200
                                    dark:bg-slate-700 rounded-full
                                    overflow-hidden flex justify-end">

                                    <div
                                        className={`h-full rounded-full ${
                                            firstValue > secondValue
                                                ? "bg-green-600"
                                                : "bg-slate-400"
                                        }`}
                                        style={{
                                            width: `${firstValue / 255 * 100}%`
                                        }}
                                    />

                                </div>

                            </div>

                            {/* Second Pokémon */}

                            <div className="space-y-1">

                                <p className={`${
                                    secondValue > firstValue
                                        ? "font-bold text-green-700 dark:text-green-400"
                                        : ""
                                }`}>
                                    {secondValue}
                                    {secondValue > firstValue && " ↑"}
                                </p>

                                <div className="h-3 bg-slate-200
                                    dark:bg-slate-700 rounded-full
                                    overflow-hidden">

                                    <div
                                        className={`h-full rounded-full ${
                                            secondValue > firstValue
                                                ? "bg-green-600"
                                                : "bg-slate-400"
                                        }`}
                                        style={{
                                            width: `${secondValue / 255 * 100}%`
                                        }}
                                    />

                                </div>

                            </div>

                        </div>

                    </div>
                );
            })}

            <div className="border-t pt-4 space-y-3">

                <p className="text-center font-bold">
                    Base Stat Total
                </p>

                <div className="grid grid-cols-2 gap-4
                    text-center text-2xl font-bold">

                    <p>{firstBST}</p>
                    <p>{secondBST}</p>

                </div>

                <p className="text-center capitalize">

                    {firstBST === secondBST
                        ? "Both Pokémon have the same BST."
                        : firstBST > secondBST
                            ? `${firstPokemon.name} has a higher BST by ${firstBST - secondBST} points.`
                            : `${secondPokemon.name} has a higher BST by ${secondBST - firstBST} points.`
                    }

                </p>

            </div>

        </section>
    );
}
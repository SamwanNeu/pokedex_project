const typeColors = {
    normal: "bg-gray-500",
    fire: "bg-orange-600",
    water: "bg-blue-600",
    electric: "bg-yellow-400 text-slate-900",
    grass: "bg-green-700",
    ice: "bg-cyan-300 text-slate-900",
    fighting: "bg-red-700",
    poison: "bg-purple-700",
    ground: "bg-amber-700",
    flying: "bg-indigo-600",
    psychic: "bg-pink-700",
    bug: "bg-lime-700",
    rock: "bg-stone-600",
    ghost: "bg-violet-700",
    dragon: "bg-indigo-700",
    dark: "bg-neutral-800",
    steel: "bg-slate-600",
    fairy: "bg-pink-300 text-slate-900"
};

export default function TypeBadge({ type }) {

    const color = typeColors[type.toLowerCase()] || "bg-gray-500";

    return (
        <span className={`rounded-full px-3 py-1 text-sm
            capitalize ${color} ${
                color.includes("text-slate-900")
                    ? ""
                    : "text-white"
            }`}>
            {type}
        </span>
    );
}
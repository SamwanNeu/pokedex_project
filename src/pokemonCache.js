const CACHE_KEY = "pokedex-roster-v4";
const CACHE_DURATION = 24 * 60 * 60 * 1000;

export function readCache(limit) {
    try {
        const savedData = localStorage.getItem(CACHE_KEY);

        if (!savedData) return null;

        const cache = JSON.parse(savedData);

        if (
            Array.isArray(cache.roster) &&
            cache.roster.length === limit &&
            Date.now() - cache.savedAt < CACHE_DURATION
        ) {
            return cache.roster;
        }

    } catch (err) {
        console.warn("Unable to read cache:", err);
    }

    return null;
}

export function saveCache(roster) {
    try {
        localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
                roster: roster,
                savedAt: Date.now()
            })
        );

        console.log("Cache saved successfully");

    } catch (err) {
        console.warn("Unable to save cache:", err);
    }
}
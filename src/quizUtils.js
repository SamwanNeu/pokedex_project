export const TOTAL_ROUNDS = 8;

export function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export function generateRounds(roster) {

    const selectedPokemon = shuffleArray(roster)
        .slice(0, TOTAL_ROUNDS);

    return selectedPokemon.map(pokemon => {
        const distractors = shuffleArray(
            roster.filter(other => other.id !== pokemon.id)
        ).slice(0, 3);
        const choices = shuffleArray([
            pokemon,
            ...distractors
        ]);

        return {
            correctPokemon: pokemon,
            choices: choices
        };
    });
}
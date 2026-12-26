import { useState, useEffect } from "react";
import usePageTitle from "./usePageTitle";
import sampleData from "./samplePokemon.json";
import { generateRounds, TOTAL_ROUNDS } from "./quizUtils";

const samplePokemon = sampleData.map(pokemon => ({
    ...pokemon,
    image: `${import.meta.env.BASE_URL}pokemon/${pokemon.id}.png`
}));

const BEST_SCORE_KEY = "pokedex.quiz.best.v1";

function loadBestScore() {
    try {
        const savedScore = Number(
            localStorage.getItem(BEST_SCORE_KEY)
        );

        if (
            Number.isInteger(savedScore) &&
            savedScore >= 0 &&
            savedScore <= TOTAL_ROUNDS
        ) {
            return savedScore;
        }
        return 0;
    } catch {
        return 0;
    }
}

export default function QuizPage() {
    usePageTitle("Quiz");

    const [rounds, setRounds] = useState(() =>
        generateRounds(samplePokemon) );
    const [roundIndex, setRoundIndex] = useState(0);
    const [selectedId, setSelectedId] = useState(null);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [bestStreak, setBestStreak] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [bestScore, setBestScore] = useState(loadBestScore);
    const currentRound = rounds[roundIndex];
    const correctPokemon = currentRound.correctPokemon;
    const isAnswered = selectedId !== null;
    const isCorrect = selectedId === correctPokemon.id;

    function handleAnswer(id) {
        if (isAnswered || isFinished) return;

        setSelectedId(id);
        if (id === correctPokemon.id) {
            setScore(previous => previous + 1);

            const newStreak = streak + 1;
            setStreak(newStreak);
            setBestStreak(previous =>
                Math.max(previous, newStreak)
            );
        } else {
            setStreak(0);
        }
    }

    function nextRound() {
        if (!isAnswered || isFinished) return;

        if (roundIndex === rounds.length - 1) {
            setBestScore(previous => Math.max(previous, score));
            setIsFinished(true);
        } else {
            setRoundIndex(previous => previous + 1);
            setSelectedId(null);
        }
    }

    function playAgain() {
        setRounds(generateRounds(samplePokemon));
        setRoundIndex(0);
        setSelectedId(null);
        setScore(0);
        setStreak(0);
        setBestStreak(0);
        setIsFinished(false);
    }

    useEffect(() => {
        function handleKeyDown(event) {
            if (isFinished || event.repeat) return;

            if (event.ctrlKey || event.altKey || event.metaKey) return;

            if (["INPUT", "TEXTAREA", "SELECT"].includes(
                event.target.tagName
            )) return;

            if (!isAnswered && ["1", "2", "3", "4"].includes(event.key)) {
                event.preventDefault();
                const choiceIndex = Number(event.key) - 1;
                const pokemon = currentRound.choices[choiceIndex];
                handleAnswer(pokemon.id);
            }

            if (isAnswered && event.key === "Enter") {
                event.preventDefault();
                nextRound();
            }
        }
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    });

    if (isFinished) {
        const accuracy = Math.round(
            score / TOTAL_ROUNDS * 100
        );

        return (
            <section className="border rounded-xl p-6
                space-y-6 text-center
                bg-white dark:bg-slate-800">
                <h1 className="text-3xl font-bold">Quiz Complete!</h1>

                <p className="text-slate-600 dark:text-slate-400">You've completed all eight rounds.</p>

                <div className="space-y-2">
                    <p className="text-sm">Final Score</p>
                    <p className="text-5xl font-bold">{score} / {TOTAL_ROUNDS}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="border rounded-lg p-4">
                        <p className="text-sm">Accuracy</p>
                        <p className="text-2xl font-bold">{accuracy}%</p>
                    </div>

                    <div className="border rounded-lg p-4">
                        <p className="text-sm">Best Streak</p>
                        <p className="text-2xl font-bold">{bestStreak}</p>
                    </div>

                    <div className="border rounded-lg p-4">
                        <p className="text-sm">Personal Best</p>
                        <p className="text-2xl font-bold">{bestScore} / {TOTAL_ROUNDS}</p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={playAgain}
                    className="bg-red-600 text-white rounded-lg
                        px-6 py-3 font-bold hover:bg-red-700">
                Play Again
                </button>
            </section>
        );
    }

    return (
        <section className="space-y-6">

            <h1 className="text-3xl font-bold">Pokémon Quiz</h1>
            <p className="text-slate-600 dark:text-slate-400">
                Can you identify the Pokémon from its silhouette?</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
                Keyboard controls: Press 1–4 to select an answer
                and Enter to continue after answering.</p>

            <div className="border rounded-xl p-5 space-y-5
                bg-white dark:bg-slate-800">

                <div className="grid grid-cols-3 gap-2 text-center">

                    <div className="border rounded-lg p-3">
                        <p className="text-sm">Score</p>
                        <p className="text-2xl font-bold">{score}</p>
                    </div>

                    <div className="border rounded-lg p-3">
                        <p className="text-sm">Current Streak</p>
                        <p className="text-2xl font-bold">{streak}</p>
                    </div>

                    <div className="border rounded-lg p-3">
                        <p className="text-sm">Best Streak</p>
                        <p className="text-2xl font-bold">{bestStreak}</p>
                    </div>

                </div>

                <h2 className="text-xl font-bold text-center">Who's that Pokémon?</h2>
                <div className="flex justify-center rounded-xl
                    bg-slate-100 dark:bg-slate-300 p-6">
                    <img
                        src={correctPokemon.image}
                        alt={isAnswered
                            ? correctPokemon.name
                            : "Mystery Pokémon silhouette"}
                        className={`w-64 h-64 max-w-full object-contain
                            ${isAnswered ? "" : "brightness-0"}`}/>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentRound.choices.map((pokemon, index) => {
                        const isCorrectChoice = pokemon.id === correctPokemon.id;
                        const isSelected = pokemon.id === selectedId;
                        let answerClass = "hover:bg-slate-100 dark:hover:bg-slate-700";

                        if (isAnswered) {
                            if (isCorrectChoice) {
                                answerClass = "bg-green-600 text-white";
                            } else if (isSelected) {
                                answerClass = "bg-red-600 text-white";
                            } else {
                                answerClass = "opacity-50";
                            }
                        }

                        return (
                            <button
                                key={pokemon.id}
                                type="button"
                                disabled={isAnswered}
                                onClick={() => handleAnswer(pokemon.id)}
                                className={`border rounded-lg p-4 capitalize
                                    ${answerClass}`}>
                                {index + 1}. {pokemon.name}
                                {isAnswered && isCorrectChoice && " ✓ Correct"}
                                {isAnswered && isSelected &&
                                    !isCorrectChoice && " ✗ Incorrect"}
                            </button>
                        );
                    })}
                </div>

                <div role="status" aria-live="polite">
                    {isAnswered && (
                        <div className={`border rounded-lg p-4 text-center
                            ${isCorrect
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"}`}>
                            <p className="text-lg font-bold">
                                {isCorrect ? "Correct!" : "Incorrect!"}</p>
                            <p className="capitalize">
                                The Pokémon is {correctPokemon.name}!</p>
                        </div>
                    )}

                    {isAnswered && (
                        <button
                            type="button"
                            onClick={nextRound}
                            className="w-full bg-red-600 text-white
                                rounded-lg p-3 font-bold hover:bg-red-700"
                        >
                            {roundIndex === rounds.length - 1
                                ? "View Results"
                                : "Next Round"
                            }
                        </button>
                    )}
                </div>

            </div>

        </section>
    );
}
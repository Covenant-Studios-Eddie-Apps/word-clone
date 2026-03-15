"use client";
import { useGameStore } from "@/lib/store";

export function GameModal() {
  const { gameStatus, answer, currentRow, resetGame } = useGameStore();
  
  if (gameStatus === "playing") return null;

  const won = gameStatus === "won";
  const guessCount = won ? currentRow : 6;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-8 max-w-sm w-full mx-4 text-center shadow-2xl">
        <div className="text-5xl mb-4">{won ? "🎉" : "😔"}</div>
        <h2 className="text-2xl font-bold text-white mb-2">
          {won ? "Brilliant!" : "Game Over"}
        </h2>
        {won ? (
          <p className="text-zinc-300 mb-2">
            You got it in{" "}
            <span className="font-bold text-green-400">
              {guessCount} {guessCount === 1 ? "guess" : "guesses"}
            </span>
            !
          </p>
        ) : (
          <p className="text-zinc-300 mb-2">
            Better luck next time!
          </p>
        )}
        <div className="mt-4 mb-6 bg-zinc-800 rounded-xl py-3 px-4">
          <p className="text-xs uppercase tracking-widest text-zinc-400 mb-1">The word was</p>
          <p className="text-3xl font-bold tracking-[0.3em] text-white">{answer}</p>
        </div>
        <button
          onClick={resetGame}
          className="w-full py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-colors text-lg"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}

"use client";
import { useEffect } from "react";
import { useGameStore } from "@/lib/store";
import { Board } from "./Board";
import { Keyboard } from "./Keyboard";
import { GameModal } from "./GameModal";
import { ErrorToast } from "./ErrorToast";

export function Game() {
  const { addLetter, deleteLetter, submitGuess, gameStatus } = useGameStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameStatus !== "playing") return;
      if (e.metaKey || e.ctrlKey) return;

      const key = e.key.toUpperCase();
      if (key === "ENTER") {
        submitGuess();
      } else if (key === "BACKSPACE" || key === "DELETE") {
        deleteLetter();
      } else if (/^[A-Z]$/.test(key)) {
        addLetter(key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [addLetter, deleteLetter, submitGuess, gameStatus]);

  return (
    <div className="flex flex-col items-center min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="w-full border-b border-zinc-800 py-4 px-4 flex items-center justify-center relative">
        <h1 className="text-2xl font-bold tracking-[0.15em] uppercase text-white">
          Word Clone
        </h1>
        <span className="absolute right-4 text-xs text-zinc-500 hidden sm:block">
          by Covenant Studios
        </span>
      </header>

      {/* Game area */}
      <main className="flex flex-col items-center flex-1 py-8 px-4 w-full">
        <Board />
        <Keyboard />
      </main>

      <ErrorToast />
      <GameModal />
    </div>
  );
}

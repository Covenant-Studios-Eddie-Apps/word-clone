"use client";
import { useGameStore, LetterState } from "@/lib/store";
import { cn } from "@/lib/utils";

const ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
];

const keyStateClasses: Record<LetterState, string> = {
  correct: "bg-green-600 text-white border-green-600",
  present: "bg-yellow-500 text-white border-yellow-500",
  absent: "bg-zinc-700 text-zinc-400 border-zinc-700",
  empty: "bg-zinc-600 text-white border-zinc-600 hover:bg-zinc-500",
  tbd: "bg-zinc-600 text-white border-zinc-600 hover:bg-zinc-500",
};

export function Keyboard() {
  const { keyStates, addLetter, deleteLetter, submitGuess, gameStatus } = useGameStore();

  const handleKey = (key: string) => {
    if (gameStatus !== "playing") return;
    if (key === "ENTER") submitGuess();
    else if (key === "⌫") deleteLetter();
    else addLetter(key);
  };

  return (
    <div className="flex flex-col gap-1.5 w-full max-w-lg mx-auto select-none">
      {ROWS.map((row, ri) => (
        <div key={ri} className="flex justify-center gap-1">
          {row.map((key) => {
            const state = keyStates[key] ?? "empty";
            const isWide = key === "ENTER" || key === "⌫";

            return (
              <button
                key={key}
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleKey(key);
                }}
                className={cn(
                  "flex items-center justify-center",
                  "h-14 rounded font-bold text-sm uppercase border transition-colors",
                  isWide ? "w-16 text-xs" : "w-10",
                  keyStateClasses[state],
                  gameStatus !== "playing" && "opacity-80 cursor-default"
                )}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

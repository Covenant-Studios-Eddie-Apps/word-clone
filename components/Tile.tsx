"use client";
import { LetterState } from "@/lib/store";
import { cn } from "@/lib/utils";

interface TileProps {
  letter: string;
  state: LetterState;
  isRevealing?: boolean;
  revealDelay?: number;
  isCurrentRow?: boolean;
}

const stateClasses: Record<LetterState, string> = {
  correct: "bg-green-600 border-green-600 text-white",
  present: "bg-yellow-500 border-yellow-500 text-white",
  absent: "bg-zinc-700 border-zinc-700 text-white",
  empty: "bg-transparent border-zinc-600 text-white",
  tbd: "bg-transparent border-zinc-400 text-white",
};

export function Tile({ letter, state, isRevealing, revealDelay = 0, isCurrentRow }: TileProps) {
  const isEmpty = !letter;
  const isPopAnimating = isCurrentRow && letter && state === "empty";

  return (
    <div
      className={cn(
        "flex items-center justify-center",
        "w-14 h-14 sm:w-16 sm:h-16",
        "border-2 text-2xl sm:text-3xl font-bold uppercase select-none",
        "transition-all duration-100",
        isPopAnimating && "animate-pop",
        isRevealing ? "animate-flip" : stateClasses[state],
        isEmpty && "border-zinc-600",
        !isEmpty && state === "empty" && "border-zinc-400",
      )}
      style={
        isRevealing
          ? {
              animationDelay: `${revealDelay}ms`,
              "--flip-color": getFlipColor(state),
            } as React.CSSProperties
          : {}
      }
    >
      {letter}
    </div>
  );
}

function getFlipColor(state: LetterState): string {
  switch (state) {
    case "correct": return "rgb(22 163 74)";
    case "present": return "rgb(234 179 8)";
    default: return "rgb(63 63 70)";
  }
}

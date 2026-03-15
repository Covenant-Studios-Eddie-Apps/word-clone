"use client";
import { useGameStore } from "@/lib/store";
import { Tile } from "./Tile";

const WORD_LENGTH = 5;

export function Board() {
  const { guesses, currentRow, currentGuess, revealingRow } = useGameStore();

  return (
    <div className="flex flex-col gap-1.5 mb-6">
      {guesses.map((row, rowIndex) => {
        const isCurrentRow = rowIndex === currentRow;
        const isRevealing = revealingRow === rowIndex;

        return (
          <div key={rowIndex} className="flex gap-1.5">
            {row.map((cell, colIndex) => {
              const letter = isCurrentRow ? (currentGuess[colIndex] || "") : cell.letter;
              const state = isCurrentRow && colIndex < currentGuess.length && cell.state === "empty"
                ? "tbd"
                : cell.state;

              return (
                <Tile
                  key={colIndex}
                  letter={letter}
                  state={state}
                  isRevealing={isRevealing && !!cell.letter}
                  revealDelay={colIndex * 300}
                  isCurrentRow={isCurrentRow}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

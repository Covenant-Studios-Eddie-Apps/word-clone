import { create } from "zustand";
import { getDailyWord, isValidWord } from "./words";

export type LetterState = "correct" | "present" | "absent" | "empty" | "tbd";

export interface Cell {
  letter: string;
  state: LetterState;
}

export type GameStatus = "playing" | "won" | "lost";

export interface GameState {
  answer: string;
  guesses: Cell[][];
  currentRow: number;
  currentGuess: string;
  keyStates: Record<string, LetterState>;
  gameStatus: GameStatus;
  errorMessage: string;
  revealingRow: number | null;

  addLetter: (letter: string) => void;
  deleteLetter: () => void;
  submitGuess: () => void;
  resetGame: () => void;
  setRevealingRow: (row: number | null) => void;
}

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

function buildEmptyGrid(): Cell[][] {
  return Array.from({ length: MAX_GUESSES }, () =>
    Array.from({ length: WORD_LENGTH }, () => ({ letter: "", state: "empty" as LetterState }))
  );
}

function evaluateGuess(guess: string, answer: string): LetterState[] {
  const result: LetterState[] = Array(WORD_LENGTH).fill("absent");
  const answerArr = answer.split("");
  const guessArr = guess.split("");
  const used = Array(WORD_LENGTH).fill(false);

  // First pass: correct
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessArr[i] === answerArr[i]) {
      result[i] = "correct";
      used[i] = true;
    }
  }

  // Second pass: present
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === "correct") continue;
    for (let j = 0; j < WORD_LENGTH; j++) {
      if (!used[j] && guessArr[i] === answerArr[j]) {
        result[i] = "present";
        used[j] = true;
        break;
      }
    }
  }

  return result;
}

export const useGameStore = create<GameState>((set, get) => ({
  answer: getDailyWord(),
  guesses: buildEmptyGrid(),
  currentRow: 0,
  currentGuess: "",
  keyStates: {},
  gameStatus: "playing",
  errorMessage: "",
  revealingRow: null,

  addLetter: (letter) => {
    const { currentGuess, gameStatus } = get();
    if (gameStatus !== "playing") return;
    if (currentGuess.length >= WORD_LENGTH) return;
    set({ currentGuess: currentGuess + letter.toUpperCase(), errorMessage: "" });
  },

  deleteLetter: () => {
    const { currentGuess } = get();
    set({ currentGuess: currentGuess.slice(0, -1), errorMessage: "" });
  },

  submitGuess: () => {
    const { currentGuess, currentRow, answer, guesses, keyStates, gameStatus } = get();
    if (gameStatus !== "playing") return;
    if (currentGuess.length < WORD_LENGTH) {
      set({ errorMessage: "Not enough letters" });
      setTimeout(() => set({ errorMessage: "" }), 1500);
      return;
    }
    if (!isValidWord(currentGuess)) {
      set({ errorMessage: "Not in word list" });
      setTimeout(() => set({ errorMessage: "" }), 1500);
      return;
    }

    const states = evaluateGuess(currentGuess, answer);
    const newGuesses = guesses.map((row, ri) =>
      ri === currentRow
        ? row.map((_, ci) => ({ letter: currentGuess[ci], state: states[ci] }))
        : row
    );

    const newKeyStates = { ...keyStates };
    for (let i = 0; i < WORD_LENGTH; i++) {
      const letter = currentGuess[i];
      const state = states[i];
      const prev = newKeyStates[letter];
      // Upgrade priority: correct > present > absent
      if (!prev || (prev !== "correct" && state === "correct") || (prev === "absent" && state === "present")) {
        newKeyStates[letter] = state;
      }
    }

    const won = currentGuess === answer;
    const lost = !won && currentRow + 1 >= MAX_GUESSES;

    set({
      guesses: newGuesses,
      currentGuess: "",
      keyStates: newKeyStates,
      revealingRow: currentRow,
      currentRow: currentRow + 1,
      gameStatus: won ? "won" : lost ? "lost" : "playing",
    });

    // Clear revealing state after animation completes
    setTimeout(() => {
      set({ revealingRow: null });
    }, WORD_LENGTH * 300 + 600);
  },

  resetGame: () => {
    set({
      answer: getDailyWord(),
      guesses: buildEmptyGrid(),
      currentRow: 0,
      currentGuess: "",
      keyStates: {},
      gameStatus: "playing",
      errorMessage: "",
      revealingRow: null,
    });
  },

  setRevealingRow: (row) => set({ revealingRow: row }),
}));

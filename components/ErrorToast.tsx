"use client";
import { useGameStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ErrorToast() {
  const { errorMessage } = useGameStore();

  return (
    <div
      className={cn(
        "fixed top-20 left-1/2 -translate-x-1/2 z-40",
        "bg-white text-black font-bold text-sm px-4 py-2 rounded-lg shadow-lg",
        "transition-all duration-300",
        errorMessage ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
      )}
    >
      {errorMessage}
    </div>
  );
}

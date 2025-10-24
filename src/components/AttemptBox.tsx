import type { AttemptResult } from "../hooks/useGameState";

interface AttemptBoxProps {
  attempt: AttemptResult | null;
  index: number;
}

export const AttemptBox = ({ attempt, index }: AttemptBoxProps) => {
  if (!attempt) {
    // Empty/unused attempt
    return (
      <div className="w-full h-16 bg-zinc-800 rounded-2xl border-2 border-zinc-700 flex items-center justify-center px-6 py-4 transition-all">
        <span className="text-zinc-500 text-sm font-medium tracking-wide">
          Attempt {index + 1}
        </span>
      </div>
    );
  }

  if (attempt.type === "skip") {
    return (
      <div className="w-full h-16 bg-zinc-700 rounded-2xl border-2 border-zinc-600 flex items-center justify-center px-6 py-4">
        <span className="text-white font-medium tracking-wide">Skipped</span>
      </div>
    );
  }

  if (attempt.type === "wrong" && attempt.guess) {
    return (
      <div className="w-full min-h-[64px] bg-red-900 rounded-2xl border-2 border-red-700 flex items-center justify-center px-6 py-4">
        <div className="text-center w-full">
          <p className="text-white font-medium text-sm truncate mb-1 tracking-tight">
            {attempt.guess.title}
          </p>
          <p className="text-red-200 text-xs truncate tracking-wide">
            {attempt.guess.artist}
          </p>
        </div>
      </div>
    );
  }

  if (attempt.type === "correct" && attempt.guess) {
    return (
      <div className="w-full min-h-[64px] bg-green-700 rounded-2xl border-2 border-green-600 flex items-center justify-center px-6 py-4">
        <div className="text-center w-full">
          <p className="text-white font-semibold text-sm truncate mb-1 tracking-tight">
            {attempt.guess.title}
          </p>
          <p className="text-green-100 text-xs truncate tracking-wide">
            {attempt.guess.artist}
          </p>
        </div>
      </div>
    );
  }

  return null;
};

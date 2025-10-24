import { useState, useEffect, useCallback } from "react";
import { type Song } from "../data/songs";

export type AttemptResult = {
  type: "skip" | "wrong" | "correct";
  guess?: Song;
};

export type GameStatus = "playing" | "won" | "lost";

const DURATIONS = [0.5, 1, 2, 4, 8, 15];

export const useGameState = (songList: Song[]) => {
  const [targetSong, setTargetSong] = useState<Song | null>(null);
  const [currentAttempt, setCurrentAttempt] = useState(0);
  const [attempts, setAttempts] = useState<AttemptResult[]>([]);
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");

  // Initialize game with random song
  useEffect(() => {
    const randomSong = songList[Math.floor(Math.random() * songList.length)];
    setTargetSong(randomSong);
  }, [songList]);

  const getCurrentDuration = useCallback(() => {
    return DURATIONS[currentAttempt] || DURATIONS[DURATIONS.length - 1];
  }, [currentAttempt]);

  const handleSkip = useCallback(() => {
    if (gameStatus !== "playing" || currentAttempt >= 6) return;

    const newAttempts = [...attempts, { type: "skip" as const }];
    setAttempts(newAttempts);

    const nextAttempt = currentAttempt + 1;
    setCurrentAttempt(nextAttempt);

    if (nextAttempt >= 6) {
      setGameStatus("lost");
    }
  }, [attempts, currentAttempt, gameStatus]);

  const handleGuess = useCallback(
    (guessedSong: Song) => {
      if (gameStatus !== "playing" || currentAttempt >= 6 || !targetSong)
        return;

      const isCorrect = guessedSong.id === targetSong.id;
      const newAttempts = [
        ...attempts,
        {
          type: isCorrect ? ("correct" as const) : ("wrong" as const),
          guess: guessedSong,
        },
      ];
      setAttempts(newAttempts);

      if (isCorrect) {
        setGameStatus("won");
      } else {
        const nextAttempt = currentAttempt + 1;
        setCurrentAttempt(nextAttempt);

        if (nextAttempt >= 6) {
          setGameStatus("lost");
        }
      }
    },
    [attempts, currentAttempt, gameStatus, targetSong]
  );

  const resetGame = useCallback(() => {
    const randomSong = songList[Math.floor(Math.random() * songList.length)];
    setTargetSong(randomSong);
    setCurrentAttempt(0);
    setAttempts([]);
    setGameStatus("playing");
  }, [songList]);

  return {
    targetSong,
    currentAttempt,
    attempts,
    gameStatus,
    getCurrentDuration,
    handleSkip,
    handleGuess,
    resetGame,
    durations: DURATIONS,
  };
};

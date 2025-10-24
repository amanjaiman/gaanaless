import { useEffect, useState } from "react";
import { useGameState } from "./hooks/useGameState";
import type { AttemptResult } from "./hooks/useGameState";
import { useSoundCloudPlayer } from "./hooks/useSoundCloudPlayer";
import { AttemptBox } from "./components/AttemptBox";
import { ProgressBar } from "./components/ProgressBar";
import { SearchInput } from "./components/SearchInput";
import { CategorySelector, type Category } from "./components/CategorySelector";
import { contemporarySongs, oldSongs } from "./data/songs";

function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("contemporary");

  // Two separate game states
  const contemporaryGame = useGameState(contemporarySongs);
  const oldiesGame = useGameState(oldSongs);

  // Select the active game based on category
  const activeGame =
    selectedCategory === "contemporary" ? contemporaryGame : oldiesGame;

  const {
    targetSong,
    currentAttempt,
    attempts,
    gameStatus,
    getCurrentDuration,
    handleSkip,
    handleGuess,
    resetGame,
    durations,
  } = activeGame;

  const activeSongList =
    selectedCategory === "contemporary" ? contemporarySongs : oldSongs;

  const { playForDuration, isPlaying, isReady } = useSoundCloudPlayer(
    targetSong?.soundcloudUrl || ""
  );

  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (gameStatus !== "playing") {
      setShowResult(true);
    }
  }, [gameStatus]);

  const handlePlay = () => {
    if (gameStatus === "playing") {
      playForDuration(getCurrentDuration());
    }
  };

  const handleNewGame = () => {
    setShowResult(false);
    resetGame();
  };

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
    // Close result modal when switching categories
    setShowResult(false);
  };

  // Fill empty attempts to always show 6 boxes
  const allAttempts: (AttemptResult | null)[] = [...attempts];
  while (allAttempts.length < 6) {
    allAttempts.push(null);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0b] flex flex-col items-center px-6 py-12">
      {/* Hidden SoundCloud Widget iframe */}
      {targetSong && (
        <iframe
          id="sc-widget"
          width="0"
          height="0"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
            targetSong.soundcloudUrl
          )}`}
          style={{ position: "absolute", left: "-9999px" }}
        />
      )}

      {/* Header */}
      <header className="w-full max-w-4xl mb-8 text-center px-4">
        <h1 className="text-5xl font-semibold text-white mb-3 tracking-tight">
          Gaanaless
        </h1>
        <p className="text-zinc-500 text-base font-medium">
          Guess the Hindi song in 6 tries
        </p>
      </header>

      {/* Category Selector */}
      <div className="w-full max-w-4xl px-4">
        <CategorySelector
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
        />
      </div>

      {/* Main Game Container */}
      <div className="w-full max-w-4xl flex flex-col gap-8 flex-1 px-2">
        {/* Attempt Boxes */}
        <div className="flex flex-col justify-center items-center gap-3 px-2">
          {allAttempts.map((attempt, index) => (
            <AttemptBox key={index} attempt={attempt} index={index} />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-4 px-2">
          <ProgressBar
            currentAttempt={currentAttempt}
            durations={durations}
            isPlaying={isPlaying}
          />
        </div>

        {/* Play Button */}
        <div className="flex justify-center my-8 px-2">
          <button
            onClick={handlePlay}
            disabled={!isReady || isPlaying || gameStatus !== "playing"}
            className="w-16 h-16 bg-green-600 hover:bg-green-500 active:bg-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-900/30 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green-600 hover:scale-105 active:scale-100"
            aria-label="Play song"
          >
            <svg
              className="w-8 h-8 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>

        {/* Search Input */}
        <div className="flex justify-center items-center px-2 pb-4">
          <SearchInput
            onGuess={handleGuess}
            onSkip={handleSkip}
            disabled={gameStatus !== "playing"}
            songList={activeSongList}
          />
        </div>
      </div>

      {/* Result Modal */}
      {showResult && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50">
          <div className="bg-zinc-800 rounded-3xl px-8 py-12 max-w-md w-full text-center border-2 border-zinc-700 shadow-2xl">
            {gameStatus === "won" ? (
              <>
                <h2 className="text-3xl font-semibold text-white mb-4 tracking-tight">
                  Success
                </h2>
                <p className="text-zinc-300 text-lg mb-10 px-4">
                  You guessed it in {attempts.length}{" "}
                  {attempts.length === 1 ? "try" : "tries"}
                </p>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-semibold text-white mb-4 tracking-tight">
                  Game Over
                </h2>
                <p className="text-zinc-300 text-lg mb-10 px-4">The song was</p>
              </>
            )}

            {targetSong && (
              <div className="bg-zinc-700 rounded-2xl px-8 py-6 mb-10 border-2 border-zinc-600">
                <p className="text-white font-semibold text-xl mb-2 tracking-tight">
                  {targetSong.title}
                </p>
                <p className="text-zinc-200 text-base">{targetSong.artist}</p>
                <p className="text-zinc-400 text-sm mt-2">
                  {targetSong.movie} • {targetSong.year}
                </p>
              </div>
            )}

            <button
              onClick={handleNewGame}
              className="w-full bg-green-600 hover:bg-green-500 active:bg-green-600 text-white font-semibold text-lg py-4 px-8 rounded-2xl transition-all duration-200 hover:scale-[1.02] active:scale-100"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

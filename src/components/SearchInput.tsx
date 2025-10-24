import { useState, useRef, useEffect } from "react";
import { type Song } from "../data/songs";

interface SearchInputProps {
  onGuess: (song: Song) => void;
  onSkip: () => void;
  disabled?: boolean;
  songList: Song[];
}

export const SearchInput = ({
  onGuess,
  onSkip,
  disabled,
  songList,
}: SearchInputProps) => {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.trim() === "") {
      setFilteredSongs([]);
      setShowDropdown(false);
      return;
    }

    const filtered = songList.filter(
      (song) =>
        song.title.toLowerCase().includes(query.toLowerCase()) ||
        song.artist.toLowerCase().includes(query.toLowerCase()) ||
        song.movie.toLowerCase().includes(query.toLowerCase()) ||
        song.year.toString().includes(query)
    );
    setFilteredSongs(filtered);
    setShowDropdown(true);
  }, [query, songList]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectSong = (song: Song) => {
    onGuess(song);
    setQuery("");
    setShowDropdown(false);
  };

  return (
    <div className="w-xl flex gap-3 items-start relative">
      <div className="flex-1 relative">
        <div className="relative">
          <svg
            className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a song"
            disabled={disabled}
            className="w-full h-14 bg-zinc-800 border-2 border-zinc-700 rounded-2xl pl-14 pr-5 text-white text-base placeholder-zinc-400 focus:outline-none focus:border-zinc-600 focus:bg-zinc-750 disabled:opacity-40 disabled:cursor-not-allowed transition-all tracking-tight"
          />
        </div>

        {/* Dropdown */}
        {showDropdown && filteredSongs.length > 0 && (
          <div
            ref={dropdownRef}
            className="absolute bottom-full left-0 right-0 mb-3 bg-zinc-800 border-2 border-zinc-700 rounded-2xl shadow-2xl max-h-72 overflow-hidden z-50"
          >
            <div className="overflow-y-auto max-h-72 py-2">
              {filteredSongs.map((song) => (
                <button
                  key={song.id}
                  onClick={() => handleSelectSong(song)}
                  className="w-full px-6 py-4 text-left hover:bg-zinc-700 active:bg-zinc-600 transition-all"
                >
                  <p className="text-white font-medium text-base mb-1 tracking-tight">
                    {song.title}
                  </p>
                  <p className="text-zinc-300 text-sm mb-0.5">{song.artist}</p>
                  <p className="text-zinc-500 text-xs">
                    {song.movie} • {song.year}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {showDropdown && query.trim() !== "" && filteredSongs.length === 0 && (
          <div
            ref={dropdownRef}
            className="absolute bottom-full left-0 right-0 mb-3 bg-zinc-800 border-2 border-zinc-700 rounded-2xl shadow-2xl px-6 py-8 z-50"
          >
            <p className="text-zinc-400 text-base text-center">
              No songs found
            </p>
          </div>
        )}
      </div>

      <button
        onClick={onSkip}
        disabled={disabled}
        className="h-14 px-10 bg-zinc-700 hover:bg-zinc-600 active:bg-zinc-700 text-white font-semibold rounded-2xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-zinc-700 border-2 border-zinc-600 tracking-tight whitespace-nowrap"
      >
        Skip
      </button>
    </div>
  );
};

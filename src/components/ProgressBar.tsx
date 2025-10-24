interface ProgressBarProps {
  currentAttempt: number;
  durations: number[];
  isPlaying: boolean;
}

export const ProgressBar = ({
  currentAttempt,
  durations,
  isPlaying,
}: ProgressBarProps) => {
  const currentDuration =
    durations[currentAttempt] || durations[durations.length - 1];

  // Calculate segment widths (difference between consecutive durations)
  const segmentWidths = durations.map((duration, index) => {
    if (index === 0) return duration; // First segment is just the duration
    return duration - durations[index - 1]; // Others are the difference
  });

  // Total is the last duration (total time heard)
  const totalDuration = durations[durations.length - 1];

  // Fill percentage is how much of total duration the current attempt represents
  const fillPercentage = (currentDuration / totalDuration) * 100;

  // Calculate position for the chevron (at the end of current segment)
  const chevronPosition = fillPercentage;

  return (
    <div className="w-full relative pt-14">
      {/* Chevron and duration label */}
      <div
        className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
        style={{ left: `${chevronPosition}%` }}
      >
        <span className="text-white text-base font-bold tracking-wider mb-2">
          {currentDuration}s
        </span>
        <svg
          className="w-5 h-5 text-white"
          fill="currentColor"
          viewBox="0 0 12 12"
        >
          <path d="M6 9L1 4h10z" />
        </svg>
      </div>

      {/* Progress bar container */}
      <div className="w-full h-10 bg-zinc-800 rounded-lg border-2 border-zinc-700 overflow-hidden relative">
        {/* Segment backgrounds */}
        <div className="absolute inset-0 flex">
          {segmentWidths.map((width, index) => {
            const widthPercent = (width / totalDuration) * 100;
            return (
              <div
                key={index}
                className="relative h-10 bg-zinc-900"
                style={{ width: `${widthPercent}%` }}
              >
                {/* Segment divider */}
                {index < segmentWidths.length - 1 && (
                  <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-zinc-600" />
                )}
              </div>
            );
          })}
        </div>

        {/* Animated fill overlay */}
        {isPlaying && (
          <div
            className="absolute left-0 top-0 bottom-0 bg-white rounded-lg"
            style={{
              animation: `fillBar ${currentDuration}s linear forwards`,
            }}
          />
        )}
      </div>

      <style>{`
        @keyframes fillBar {
          from {
            width: 0%;
          }
          to {
            width: ${fillPercentage}%;
          }
        }
      `}</style>
    </div>
  );
};

"use client";

export function TimerBadge({
  secondsRemaining,
  totalSeconds,
}: {
  secondsRemaining: number;
  totalSeconds: number;
}) {
  const display = Math.max(0, Math.ceil(secondsRemaining));
  const ratio = Math.max(0, Math.min(1, secondsRemaining / Math.max(1, totalSeconds)));
  const isUrgent = display <= 5;
  const isWarn = !isUrgent && display <= 10;

  const accent = isUrgent ? "#ff5272" : isWarn ? "#ffd166" : "#4dd4f0";
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  return (
    <div
      className={`relative flex h-13 w-13 shrink-0 items-center justify-center rounded-full border-2 bg-[#07131f] ${
        isUrgent ? "animate-urgent-pulse" : ""
      }`}
      style={{
        borderColor: isUrgent ? "#ff5272" : isWarn ? "#e0ad38" : "#2b6e84",
      }}
      role="timer"
      aria-live="off"
      aria-label={`${display} seconds remaining`}
    >
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="rgba(152, 180, 201, 0.16)"
          strokeWidth="3"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="square"
        />
      </svg>
      <span
        className="font-pixel relative text-sm leading-none sm:text-base"
        style={{ color: accent }}
      >
        {display}
      </span>
    </div>
  );
}

"use client";

type Phase = "WORK" | "REST" | "IDLE";

interface ControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  phase: Phase;
  onStart: () => void;
  onPause: () => void;
  onStop: () => void;
  onReset: () => void;
}

export default function Controls({
  isRunning,
  isPaused,
  phase,
  onStart,
  onPause,
  onStop,
  onReset,
}: ControlsProps) {
  const hasActiveSession = phase !== "IDLE" || isPaused;

  return (
    <div className="flex gap-3 justify-center px-4 pb-8 mb-[env(safe-area-inset-bottom)]">
      {!isRunning ? (
        <button
          onClick={onStart}
          className="btn px-10 py-3.5 rounded-full text-base hover:brightness-110"
          style={{
            background: "var(--accent-work)",
            color: "var(--bg-primary)",
          }}
        >
          {isPaused ? "Resume" : "Start"}
        </button>
      ) : (
        <button
          onClick={onPause}
          className="btn px-10 py-3.5 rounded-full text-base hover:brightness-110"
          style={{
            background: "var(--accent-rest)",
            color: "var(--bg-primary)",
          }}
        >
          Pause
        </button>
      )}
      {hasActiveSession && (
        <button
          onClick={onStop}
          className="btn px-8 py-3.5 rounded-full text-base border hover:bg-[var(--bg-secondary)] hover:border-[var(--text-secondary)]"
          style={{
            background: "transparent",
            borderColor: "var(--text-muted)",
            color: "var(--text-secondary)",
          }}
        >
          Finish
        </button>
      )}
      <button
        onClick={onReset}
        className="btn w-12 h-12 rounded-full flex items-center justify-center hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-secondary)]"
        style={{
          background: "var(--bg-secondary)",
          color: "var(--text-muted)",
        }}
        aria-label="Reset"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>
    </div>
  );
}

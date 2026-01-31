"use client";

interface TimerProps {
  timeLeft: number;
  phase: "WORK" | "REST" | "IDLE";
  totalTime: number;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export default function Timer({ timeLeft, phase, totalTime }: TimerProps) {
  const phaseConfig = {
    WORK: {
      color: "var(--accent-work)",
      dimColor: "var(--accent-work-dim)",
      label: "WORK",
    },
    REST: {
      color: "var(--accent-rest)",
      dimColor: "var(--accent-rest-dim)",
      label: "REST",
    },
    IDLE: {
      color: "var(--accent-idle)",
      dimColor: "var(--accent-idle)",
      label: "READY",
    },
  };

  const config = phaseConfig[phase];
  const progress = phase === "IDLE" ? 0 : ((totalTime - timeLeft) / totalTime) * 100;

  // SVG circle calculations
  const glowPadding = 24;
  const circleSize = 320;
  const size = circleSize + glowPadding * 2;
  const strokeWidth = 6;
  const radius = (circleSize - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center flex-1 relative">
      {/* Progress Ring */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
          style={{ "--glow-color": config.color } as React.CSSProperties}
        >
          {/* Background ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="var(--ring-bg)"
            strokeWidth={strokeWidth}
          />
          {/* Progress ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={config.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`progress-ring ${phase !== "IDLE" ? "progress-ring-glow" : ""}`}
          />
        </svg>

        {/* Timer content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className="font-[family-name:var(--font-display)] text-[5.5rem] leading-none tracking-wide"
            style={{ color: config.color }}
          >
            {formatTime(timeLeft)}
          </div>
          <div
            className="text-sm font-medium tracking-[0.3em] mt-2"
            style={{ color: config.dimColor }}
          >
            {config.label}
          </div>
        </div>
      </div>
    </div>
  );
}

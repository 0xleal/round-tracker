"use client";

interface RoundCounterProps {
  round: number;
}

export default function RoundCounter({ round }: RoundCounterProps) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="text-xs font-medium tracking-[0.2em] uppercase"
        style={{ color: "var(--text-muted)" }}
      >
        Round
      </span>
      <span
        className="font-[family-name:var(--font-display)] text-2xl"
        style={{ color: "var(--text-primary)" }}
      >
        {round.toString().padStart(2, "0")}
      </span>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  getSessions,
  deleteSession as removeSession,
  type Session,
} from "@/lib/storage";

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSessions(getSessions());
    setMounted(true);
  }, []);

  function handleDelete(id: string) {
    removeSession(id);
    setSessions((prev) => prev.filter((s) => s.id !== id));
  }

  if (!mounted) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--bg-primary)" }}
      >
        <p style={{ color: "var(--text-muted)" }}>Loading...</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Header */}
      <header className="flex justify-between items-center px-5 py-4 mb-4">
        <h1
          className="font-[family-name:var(--font-display)] text-2xl tracking-wide"
          style={{ color: "var(--text-primary)" }}
        >
          History
        </h1>
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] uppercase transition-colors hover:text-[var(--text-secondary)]"
          style={{ color: "var(--text-muted)" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back
        </Link>
      </header>

      <div className="px-5 pb-8">
        {sessions.length === 0 ? (
          <div className="text-center mt-32">
            <div
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ background: "var(--bg-secondary)" }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "var(--text-muted)" }}
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <p
              className="text-sm font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              No sessions yet
            </p>
            <p
              className="text-xs mt-1"
              style={{ color: "var(--text-muted)" }}
            >
              Complete a workout to see it here
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {sessions.map((session, index) => (
              <div
                key={session.id}
                className="session-card rounded-xl p-4 flex justify-between items-center animate-slide-up"
                style={{
                  background: "var(--bg-secondary)",
                  animationDelay: `${index * 0.05}s`,
                }}
              >
                <div className="flex items-center gap-4">
                  {/* Round count badge */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-[family-name:var(--font-display)] text-xl"
                    style={{
                      background: "var(--bg-tertiary)",
                      color: "var(--accent-work)",
                    }}
                  >
                    {session.totalRounds}
                  </div>
                  <div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {session.totalRounds === 1 ? "1 Round" : `${session.totalRounds} Rounds`}
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {formatDate(session.createdAt)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className="text-right text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <div className="flex items-center gap-1.5 justify-end">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--accent-work)" }}
                      />
                      {formatTime(session.workoutTime)}
                    </div>
                    <div className="flex items-center gap-1.5 justify-end mt-1">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--accent-rest)" }}
                      />
                      {formatTime(session.restTime)}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(session.id)}
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-red-500/10"
                    style={{ color: "var(--text-muted)" }}
                    aria-label="Delete session"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

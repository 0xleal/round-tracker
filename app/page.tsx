"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Timer from "@/components/Timer";
import Controls from "@/components/Controls";
import RoundCounter from "@/components/RoundCounter";
import SettingsModal from "@/components/SettingsModal";
import InstallBanner from "@/components/InstallBanner";
import { saveSession, getSettings, saveSettings } from "@/lib/storage";

type Phase = "WORK" | "REST" | "IDLE";

function playBeep(frequency: number, duration: number, count: number = 1) {
  const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();

  for (let i = 0; i < count; i++) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    const startTime = audioContext.currentTime + (i * (duration + 0.1));
    gainNode.gain.setValueAtTime(0.3, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  }
}

export default function Home() {
  const [workoutTime, setWorkoutTime] = useState(180);
  const [restTime, setRestTime] = useState(60);
  const [timeLeft, setTimeLeft] = useState(180);
  const [phase, setPhase] = useState<Phase>("IDLE");
  const [round, setRound] = useState(1);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    const saved = getSettings();
    if (saved) {
      setWorkoutTime(saved.workoutTime);
      setRestTime(saved.restTime);
      setTimeLeft(saved.workoutTime);
    }
  }, []);

  const handleSaveSession = useCallback(() => {
    if (round > 0 && hasStartedRef.current) {
      saveSession({
        workoutTime,
        restTime,
        totalRounds: round,
      });
    }
  }, [round, workoutTime, restTime]);

  const handleStart = useCallback(() => {
    if (phase === "IDLE") {
      setPhase("WORK");
      setTimeLeft(workoutTime);
      hasStartedRef.current = true;
    }
    setIsRunning(true);
    setIsPaused(false);
  }, [phase, workoutTime]);

  const handlePause = useCallback(() => {
    setIsRunning(false);
    setIsPaused(true);
  }, []);

  const handleStop = useCallback(() => {
    setIsRunning(false);
    setIsPaused(false);
    handleSaveSession();
    setPhase("IDLE");
    setTimeLeft(workoutTime);
    setRound(1);
    hasStartedRef.current = false;
  }, [handleSaveSession, workoutTime]);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setIsPaused(false);
    setPhase("IDLE");
    setTimeLeft(workoutTime);
    setRound(1);
    hasStartedRef.current = false;
  }, [workoutTime]);

  const handleSettingsSave = useCallback((newWorkout: number, newRest: number) => {
    setWorkoutTime(newWorkout);
    setRestTime(newRest);
    if (phase === "IDLE") {
      setTimeLeft(newWorkout);
    }
    saveSettings({ workoutTime: newWorkout, restTime: newRest });
  }, [phase]);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (phase === "WORK") {
            playBeep(440, 0.2, 2);
            setPhase("REST");
            return restTime;
          } else {
            playBeep(880, 0.3, 1);
            setPhase("WORK");
            setRound((r) => r + 1);
            return workoutTime;
          }
        }
        // Countdown beeps at 3, 2, 1
        if (prev === 4 || prev === 3 || prev === 2) {
          playBeep(880, 0.1, 1);
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, phase, workoutTime, restTime]);

  const totalTime = phase === "WORK" ? workoutTime : phase === "REST" ? restTime : workoutTime;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Header */}
      <header className="flex justify-between items-center px-5 py-4">
        <RoundCounter round={round} />
        <div className="flex gap-4 items-center">
          <Link
            href="/history"
            className="text-xs font-medium tracking-[0.15em] uppercase transition-colors hover:text-[var(--text-secondary)]"
            style={{ color: "var(--text-muted)" }}
          >
            History
          </Link>
          <button
            onClick={() => setSettingsOpen(true)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--bg-tertiary)]"
            style={{ background: "var(--bg-secondary)" }}
            aria-label="Settings"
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
              className="transition-colors group-hover:text-[var(--text-secondary)]"
              style={{ color: "var(--text-muted)" }}
            >
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      </header>

      {/* Install Banner */}
      <InstallBanner />

      {/* Timer */}
      <Timer timeLeft={timeLeft} phase={phase} totalTime={totalTime} />

      {/* Controls */}
      <Controls
        isRunning={isRunning}
        isPaused={isPaused}
        phase={phase}
        onStart={handleStart}
        onPause={handlePause}
        onStop={handleStop}
        onReset={handleReset}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        workoutTime={workoutTime}
        restTime={restTime}
        onSave={handleSettingsSave}
      />
    </div>
  );
}

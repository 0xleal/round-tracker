"use client";

import { useState, useEffect } from "react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  workoutTime: number;
  restTime: number;
  onSave: (workoutTime: number, restTime: number) => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  workoutTime,
  restTime,
  onSave,
}: SettingsModalProps) {
  const [workMins, setWorkMins] = useState(Math.floor(workoutTime / 60));
  const [workSecs, setWorkSecs] = useState(workoutTime % 60);
  const [restMins, setRestMins] = useState(Math.floor(restTime / 60));
  const [restSecs, setRestSecs] = useState(restTime % 60);

  useEffect(() => {
    if (isOpen) {
      setWorkMins(Math.floor(workoutTime / 60));
      setWorkSecs(workoutTime % 60);
      setRestMins(Math.floor(restTime / 60));
      setRestSecs(restTime % 60);
    }
  }, [isOpen, workoutTime, restTime]);

  if (!isOpen) return null;

  const handleSave = () => {
    const newWorkoutTime = workMins * 60 + workSecs;
    const newRestTime = restMins * 60 + restSecs;
    onSave(newWorkoutTime, newRestTime);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 modal-backdrop flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-sm rounded-2xl p-6 animate-slide-up"
        style={{ background: "var(--bg-secondary)" }}
      >
        <h2
          className="font-[family-name:var(--font-display)] text-2xl tracking-wide mb-6"
          style={{ color: "var(--text-primary)" }}
        >
          Settings
        </h2>

        <div className="space-y-5">
          {/* Work Duration */}
          <div>
            <label
              className="block text-xs font-medium tracking-[0.15em] uppercase mb-3"
              style={{ color: "var(--accent-work-dim)" }}
            >
              Work Duration
            </label>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min="0"
                max="59"
                value={workMins}
                onChange={(e) => setWorkMins(parseInt(e.target.value) || 0)}
                className="w-16 px-3 py-2.5 rounded-lg text-center text-lg font-medium focus:outline-none focus:ring-2"
                style={{
                  background: "var(--bg-tertiary)",
                  color: "var(--text-primary)",
                  borderColor: "transparent",
                }}
              />
              <span
                className="text-xs uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                min
              </span>
              <input
                type="number"
                min="0"
                max="59"
                value={workSecs}
                onChange={(e) => setWorkSecs(parseInt(e.target.value) || 0)}
                className="w-16 px-3 py-2.5 rounded-lg text-center text-lg font-medium focus:outline-none focus:ring-2"
                style={{
                  background: "var(--bg-tertiary)",
                  color: "var(--text-primary)",
                }}
              />
              <span
                className="text-xs uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                sec
              </span>
            </div>
          </div>

          {/* Rest Duration */}
          <div>
            <label
              className="block text-xs font-medium tracking-[0.15em] uppercase mb-3"
              style={{ color: "var(--accent-rest-dim)" }}
            >
              Rest Duration
            </label>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min="0"
                max="59"
                value={restMins}
                onChange={(e) => setRestMins(parseInt(e.target.value) || 0)}
                className="w-16 px-3 py-2.5 rounded-lg text-center text-lg font-medium focus:outline-none focus:ring-2"
                style={{
                  background: "var(--bg-tertiary)",
                  color: "var(--text-primary)",
                }}
              />
              <span
                className="text-xs uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                min
              </span>
              <input
                type="number"
                min="0"
                max="59"
                value={restSecs}
                onChange={(e) => setRestSecs(parseInt(e.target.value) || 0)}
                className="w-16 px-3 py-2.5 rounded-lg text-center text-lg font-medium focus:outline-none focus:ring-2"
                style={{
                  background: "var(--bg-tertiary)",
                  color: "var(--text-primary)",
                }}
              />
              <span
                className="text-xs uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                sec
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="btn flex-1 px-4 py-3 rounded-full text-sm hover:bg-[var(--bg-secondary)]"
            style={{
              background: "var(--bg-tertiary)",
              color: "var(--text-secondary)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="btn flex-1 px-4 py-3 rounded-full text-sm hover:brightness-110"
            style={{
              background: "var(--accent-work)",
              color: "var(--bg-primary)",
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

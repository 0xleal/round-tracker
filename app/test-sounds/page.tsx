"use client";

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

const sounds = [
  { label: "Current countdown (660Hz)", frequency: 660, duration: 0.1, count: 1 },
  { label: "Lower countdown (440Hz)", frequency: 440, duration: 0.1, count: 1 },
  { label: "Higher countdown (880Hz)", frequency: 880, duration: 0.1, count: 1 },
  { label: "Very high (1000Hz)", frequency: 1000, duration: 0.1, count: 1 },
  { label: "Short beep (660Hz, 0.05s)", frequency: 660, duration: 0.05, count: 1 },
  { label: "Longer beep (660Hz, 0.2s)", frequency: 660, duration: 0.2, count: 1 },
  { label: "Double beep (660Hz)", frequency: 660, duration: 0.1, count: 2 },
  { label: "Triple beep (660Hz)", frequency: 660, duration: 0.1, count: 3 },
  { label: "Current REST transition (440Hz x2)", frequency: 440, duration: 0.2, count: 2 },
  { label: "Current WORK transition (880Hz x3)", frequency: 880, duration: 0.15, count: 3 },
  { label: "Soft low (330Hz)", frequency: 330, duration: 0.15, count: 1 },
  { label: "Alert high (1200Hz)", frequency: 1200, duration: 0.08, count: 1 },
  { label: "Ping (1500Hz short)", frequency: 1500, duration: 0.05, count: 1 },
];

export default function TestSoundsPage() {
  return (
    <div
      className="min-h-screen p-6"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <h1
        className="font-[family-name:var(--font-display)] text-2xl tracking-wide mb-6"
      >
        Test Sounds
      </h1>

      <div className="space-y-3 max-w-md">
        {sounds.map((sound, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg"
            style={{ background: "var(--bg-secondary)" }}
          >
            <div>
              <div className="text-sm font-medium">{sound.label}</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                {sound.frequency}Hz, {sound.duration}s, x{sound.count}
              </div>
            </div>
            <button
              onClick={() => playBeep(sound.frequency, sound.duration, sound.count)}
              className="px-4 py-2 rounded-full text-sm font-medium hover:brightness-110 transition-all"
              style={{
                background: "var(--accent-work)",
                color: "var(--bg-primary)",
              }}
            >
              Play
            </button>
          </div>
        ))}
      </div>

      <div
        className="mt-8 p-4 rounded-lg"
        style={{ background: "var(--bg-secondary)" }}
      >
        <h2 className="text-sm font-medium mb-3">Custom Test</h2>
        <div className="flex gap-2 flex-wrap">
          <input
            type="number"
            id="freq"
            placeholder="Freq (Hz)"
            defaultValue={660}
            className="w-24 px-3 py-2 rounded-lg text-sm"
            style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)" }}
          />
          <input
            type="number"
            id="dur"
            placeholder="Duration"
            defaultValue={0.1}
            step={0.05}
            className="w-24 px-3 py-2 rounded-lg text-sm"
            style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)" }}
          />
          <input
            type="number"
            id="cnt"
            placeholder="Count"
            defaultValue={1}
            className="w-20 px-3 py-2 rounded-lg text-sm"
            style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)" }}
          />
          <button
            onClick={() => {
              const freq = parseFloat((document.getElementById("freq") as HTMLInputElement).value) || 660;
              const dur = parseFloat((document.getElementById("dur") as HTMLInputElement).value) || 0.1;
              const cnt = parseInt((document.getElementById("cnt") as HTMLInputElement).value) || 1;
              playBeep(freq, dur, cnt);
            }}
            className="px-4 py-2 rounded-full text-sm font-medium hover:brightness-110 transition-all"
            style={{
              background: "var(--accent-rest)",
              color: "var(--bg-primary)",
            }}
          >
            Test
          </button>
        </div>
      </div>

      <a
        href="/"
        className="inline-block mt-6 text-sm hover:text-[var(--text-secondary)] transition-colors"
        style={{ color: "var(--text-muted)" }}
      >
        ← Back to Timer
      </a>
    </div>
  );
}

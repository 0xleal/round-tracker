"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "roundTracker.installBannerDismissed";

export default function InstallBanner() {
  const [visible, setVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Don't show if already dismissed
    if (localStorage.getItem(STORAGE_KEY)) return;

    // Don't show if already installed as PWA
    if (window.matchMedia("(display-mode: standalone)").matches) return;

    // Detect iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);
    setVisible(true);
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="mx-5 mb-4 p-3 rounded-xl text-xs flex items-start gap-3 animate-slide-up"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="flex-1">
        <p style={{ color: "var(--text-secondary)" }}>
          <span style={{ color: "var(--text-primary)" }}>Install this app:</span>{" "}
          {isIOS ? (
            <>Tap <span style={{ color: "var(--accent-work)" }}>Share</span> then <span style={{ color: "var(--accent-work)" }}>&quot;Add to Home Screen&quot;</span></>
          ) : (
            <>Click the <span style={{ color: "var(--accent-work)" }}>install icon</span> in your browser&apos;s address bar</>
          )}
        </p>
      </div>
      <button
        onClick={dismiss}
        className="p-1 -m-1 rounded-full transition-colors"
        style={{ color: "var(--text-muted)" }}
        aria-label="Dismiss"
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
  );
}

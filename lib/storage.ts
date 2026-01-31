export interface Session {
  id: string;
  createdAt: string;
  workoutTime: number;
  restTime: number;
  totalRounds: number;
}

const SESSIONS_KEY = "roundTracker.sessions";
const SETTINGS_KEY = "roundTracker.settings";

export interface Settings {
  workoutTime: number;
  restTime: number;
}

export function getSessions(): Session[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(SESSIONS_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function saveSession(session: Omit<Session, "id" | "createdAt">): Session {
  const sessions = getSessions();
  const newSession: Session = {
    ...session,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  sessions.unshift(newSession);
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  return newSession;
}

export function deleteSession(id: string): void {
  const sessions = getSessions();
  const filtered = sessions.filter((s) => s.id !== id);
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(filtered));
}

export function getSettings(): Settings | null {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(SETTINGS_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

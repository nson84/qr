export function readPreference<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(`qua-nho:${key}`);
    return value === null ? fallback : JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function writePreference(key: string, value: unknown): void {
  try {
    localStorage.setItem(`qua-nho:${key}`, JSON.stringify(value));
  } catch {
    // The preference still applies for the current visit.
  }
}

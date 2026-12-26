/** A small value kept in localStorage and shared by every component (and tab). */
export function persisted<T>(key: string, empty: T, read: (raw: unknown) => T) {
  let cache: { raw: string | null; value: T } = { raw: null, value: empty };
  const listeners = new Set<() => void>();

  const load = (): T => {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(key);
    } catch {
      return cache.value; // storage blocked (private mode): stay in memory
    }
    if (raw === cache.raw) return cache.value;
    let value = empty;
    try {
      if (raw) value = read(JSON.parse(raw));
    } catch {
      /* unreadable data counts as empty */
    }
    cache = { raw, value };
    return value;
  };

  return {
    get: load,
    server: () => empty,
    set(value: T) {
      const raw = JSON.stringify(value);
      cache = { raw, value };
      try {
        localStorage.setItem(key, raw);
      } catch {
        cache = { raw: null, value };
      }
      listeners.forEach((l) => l());
    },
    subscribe(l: () => void) {
      const onStorage = (e: StorageEvent) => (e.key === key || e.key === null) && l();
      listeners.add(l);
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(l);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}

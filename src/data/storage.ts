import { DEFAULT_SETTINGS, DEFAULT_STORE, StoreState } from './catalog';

const LOCAL_STORAGE_KEY = 'welmox_showcase_store_v1';

function normalizeStore(raw: Partial<StoreState> | null | undefined): StoreState {
  if (!raw) return DEFAULT_STORE;
  return {
    bottles: Array.isArray(raw.bottles) ? raw.bottles : DEFAULT_STORE.bottles,
    boxes: Array.isArray(raw.boxes) ? raw.boxes : DEFAULT_STORE.boxes,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(raw.settings || {}),
    },
  };
}

export async function loadStore(): Promise<StoreState> {
  try {
    const res = await fetch('/api/store', { cache: 'no-store' });
    if (res.ok) {
      const json = (await res.json()) as {
        exists?: boolean;
        data?: Partial<StoreState>;
      };
      if (json.exists && json.data) {
        const normalized = normalizeStore(json.data);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(normalized));
        return normalized;
      }
    }
  } catch {
    // Fall back to localStorage when API is unavailable
  }

  try {
    const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (cached) {
      return normalizeStore(JSON.parse(cached) as Partial<StoreState>);
    }
  } catch {
    // Ignore malformed local cache
  }

  return DEFAULT_STORE;
}

export async function persistStore(state: StoreState): Promise<{ syncedToDisk: boolean }> {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));

  try {
    const res = await fetch('/api/store', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
    return { syncedToDisk: res.ok };
  } catch {
    return { syncedToDisk: false };
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

export async function uploadImageAsset(file: File): Promise<string> {
  const dataUrl = await readFileAsDataUrl(file);
  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        filename: file.name,
        dataUrl,
      }),
    });
    if (res.ok) {
      const json = (await res.json()) as { url?: string };
      if (json.url) return json.url;
    }
  } catch {
    // Fallback to inline data URL when running statically
  }
  return dataUrl;
}

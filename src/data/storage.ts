import { DEFAULT_SETTINGS, DEFAULT_STORE, StoreState } from './catalog';

const LOCAL_STORAGE_KEY = 'welmox_showcase_store_v1';

function normalizeStore(raw: Partial<StoreState> | null | undefined): StoreState {
  if (!raw) return DEFAULT_STORE;
  const mergedSettings = {
    ...DEFAULT_SETTINGS,
    ...(raw.settings || {}),
  };
  if (mergedSettings.logoUrl === '/images/welmox-logo.jpg') {
    mergedSettings.logoUrl = '/images/welmox-logo.png';
  }
  return {
    bottles: Array.isArray(raw.bottles) ? raw.bottles : DEFAULT_STORE.bottles,
    boxes: Array.isArray(raw.boxes) ? raw.boxes : DEFAULT_STORE.boxes,
    settings: mergedSettings,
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

export async function verifyAdminPin(pin: string): Promise<boolean> {
  try {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin }),
    });
    if (!res.ok) return false;
    const json = (await res.json()) as { ok?: boolean };
    return Boolean(json.ok);
  } catch {
    return false;
  }
}

export async function persistStore(
  state: StoreState,
  adminPin: string,
  newPin?: string
): Promise<{ syncedToCloud: boolean; error?: string }> {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));

  try {
    const res = await fetch('/api/store', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Pin': adminPin,
      },
      body: JSON.stringify({
        ...state,
        ...(newPin && newPin.trim() ? { newAdminPin: newPin.trim() } : {}),
      }),
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      return {
        syncedToCloud: false,
        error: err.error || `Server error (${res.status})`,
      };
    }
    return { syncedToCloud: true };
  } catch {
    return { syncedToCloud: false, error: 'Network error' };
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

async function compressImageToDataUrl(file: File): Promise<string> {
  const rawDataUrl = await readFileAsDataUrl(file);
  if (typeof document === 'undefined') return rawDataUrl;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1400;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      const webp = canvas.toDataURL('image/webp', 0.86);
      if (webp.startsWith('data:image/webp') && webp.length < 750_000) {
        resolve(webp);
        return;
      }
      const jpeg = canvas.toDataURL('image/jpeg', 0.84);
      resolve(jpeg.length < rawDataUrl.length ? jpeg : rawDataUrl);
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

export async function uploadImageAsset(
  file: File,
  adminPin: string
): Promise<string> {
  const dataUrl = await compressImageToDataUrl(file);
  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Pin': adminPin,
      },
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
    // Fallback to compressed inline data URL
  }
  return dataUrl;
}

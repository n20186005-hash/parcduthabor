export const GA_MEASUREMENT_ID = 'G-HXM22WWPKP';
export const ANALYTICS_FRAME_PATH = '/analytics-frame';

export type ConsentPrefs = {
  analytics: boolean;
  marketing: boolean;
};

const STORAGE_KEY = 'cookiePrefs';
const BLOCK_KEY = 'cookiePrefsBlocked';
const CHANNEL = 'cookiePrefsSync';

let blocked = false;
let channel: BroadcastChannel | undefined;
let frame: HTMLIFrameElement | undefined;
let frameLoaded = false;
let lastView: string | undefined;

function readPair(): ConsentPrefs | null {
  try {
    const prefix = `${STORAGE_KEY}=`;
    const cookie = document.cookie.split(';').map(part => part.trim()).find(part => part.startsWith(prefix));
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw || !cookie || decodeURIComponent(cookie.slice(prefix.length)) !== raw) return null;

    const value = JSON.parse(raw);
    return typeof value?.analytics === 'boolean' && typeof value?.marketing === 'boolean' ? value : null;
  } catch {
    return null;
  }
}

export function readStoredPrefs(): ConsentPrefs | null {
  try {
    if (blocked || sessionStorage.getItem(BLOCK_KEY)) return null;
    return readPair();
  } catch {
    return null;
  }
}

export function stopAnalytics(): void {
  frame?.remove();
  frame = undefined;
  frameLoaded = false;
}

function blockSession(): void {
  blocked = true;
  stopAnalytics();
  try {
    sessionStorage.setItem(BLOCK_KEY, '1');
  } catch {
    // The current document still keeps the fail-closed state in memory.
  }
}

function matches(left: ConsentPrefs | null, right: ConsentPrefs): boolean {
  return left?.analytics === right.analytics && left.marketing === right.marketing;
}

export function storePrefs(prefs: ConsentPrefs): boolean {
  // Withdraw immediately, even if either storage API rejects the write.
  if (!prefs.analytics) stopAnalytics();
  const raw = JSON.stringify(prefs);
  try { localStorage.setItem(STORAGE_KEY, raw); } catch {}
  try {
    document.cookie = `${STORAGE_KEY}=${encodeURIComponent(raw)};path=/;max-age=31536000;SameSite=Lax${location.protocol === 'https:' ? ';Secure' : ''}`;
  } catch {}

  if (matches(readPair(), prefs)) {
    try {
      sessionStorage.removeItem(BLOCK_KEY);
      blocked = false;
    } catch {
      // Full readback below must succeed before displaying a saved state.
    }
  }

  const saved = matches(readStoredPrefs(), prefs);
  if (!saved) blockSession();
  channel?.postMessage(saved ? 'refresh' : 'block');
  window.dispatchEvent(new Event(CHANNEL));
  return saved;
}

export function watchConsent(refresh: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) refresh();
  };
  const onBroadcast = (event: MessageEvent) => {
    if (event.data === 'block') blockSession();
    if (event.data === 'refresh' || event.data === 'block') refresh();
  };
  try {
    channel = new BroadcastChannel(CHANNEL);
    channel.addEventListener('message', onBroadcast);
  } catch {
    // Storage, focus and page lifecycle events remain available.
  }
  const onFrameReady = (event: MessageEvent) => {
    if (!frame || event.source !== frame.contentWindow || event.origin !== location.origin || event.data !== 'analytics-ready') return;
    frameLoaded = true;
    syncAnalytics();
  };
  // Cookies can change without a storage event when one store rejects a write.
  const check = window.setInterval(refresh, 1_000);
  window.addEventListener('message', onFrameReady);
  window.addEventListener(CHANNEL, refresh);
  window.addEventListener('storage', onStorage);
  window.addEventListener('focus', refresh);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('pagehide', stopAnalytics);
  document.addEventListener('visibilitychange', refresh);

  return () => {
    window.clearInterval(check);
    window.removeEventListener('message', onFrameReady);
    channel?.close();
    channel = undefined;
    window.removeEventListener(CHANNEL, refresh);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('focus', refresh);
    window.removeEventListener('pageshow', refresh);
    window.removeEventListener('pagehide', stopAnalytics);
    document.removeEventListener('visibilitychange', refresh);
  };
}

export function syncAnalytics(): void {
  const prefs = readStoredPrefs();
  if (!prefs?.analytics || document.visibilityState === 'hidden') {
    stopAnalytics();
    return;
  }
  if (lastView === location.href) return;

  if (!frame) {
    const nextFrame = document.createElement('iframe');
    nextFrame.src = ANALYTICS_FRAME_PATH;
    nextFrame.title = 'Analytics';
    nextFrame.hidden = true;
    nextFrame.referrerPolicy = 'no-referrer';
    frame = nextFrame;
    document.body.append(nextFrame);
    return;
  }

  const child = frame.contentWindow;
  if (!frameLoaded || !child) return;
  child.postMessage({
    type: 'page-view',
    location: location.href,
    title: document.title,
    referrer: document.referrer,
  }, location.origin);
  lastView = location.href;
}

import { AppPreferences, ReadingRecord, TreatiseDoc } from '../types';

const KEYS = {
  theme: 'ifa_criollo_theme',
  prefs: 'ifa_criollo_prefs_v1',
  bookmarksOdu: 'ifa_criollo_bookmarks_odu_v1',
  bookmarksDoc: 'ifa_criollo_bookmarks_doc_v1',
  history: 'ifa_criollo_history_v1',
  notes: 'ifa_criollo_notes_v1',
  customDocs: 'ifa_criollo_custom_docs_v1',
};

const DEFAULT_PREFS: AppPreferences = {
  theme: 'light',
  notation: 'criollo',
  showShellMarks: true,
  soundEnabled: true,
  fontScale: 'md',
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Cuota llena o navegación privada
  }
}

export function loadPreferences(): AppPreferences {
  const saved = readJson<Partial<AppPreferences>>(KEYS.prefs, {});
  let theme = saved.theme ?? DEFAULT_PREFS.theme;
  try {
    const directTheme = window.localStorage.getItem(KEYS.theme);
    if (directTheme === 'dark' || directTheme === 'light') {
      theme = directTheme;
    }
  } catch {
    // Ignorar
  }
  return { ...DEFAULT_PREFS, ...saved, theme };
}

export function savePreferences(prefs: AppPreferences): void {
  writeJson(KEYS.prefs, prefs);
  try {
    window.localStorage.setItem(KEYS.theme, prefs.theme);
  } catch {
    // Ignorar
  }
}

export function loadOduBookmarks(): string[] {
  return readJson<string[]>(KEYS.bookmarksOdu, ['baba-eyiogbe', 'oshe-tura', 'otura-she']);
}

export function saveOduBookmarks(ids: string[]): void {
  writeJson(KEYS.bookmarksOdu, ids);
}

export function loadDocBookmarks(): string[] {
  return readJson<string[]>(KEYS.bookmarksDoc, ['tratado-ekuele']);
}

export function saveDocBookmarks(ids: string[]): void {
  writeJson(KEYS.bookmarksDoc, ids);
}

export function loadHistory(): ReadingRecord[] {
  return readJson<ReadingRecord[]>(KEYS.history, []);
}

export function saveHistory(records: ReadingRecord[]): void {
  writeJson(KEYS.history, records);
}

export function loadNotes(): Record<string, string> {
  return readJson<Record<string, string>>(KEYS.notes, {});
}

export function saveNotes(notes: Record<string, string>): void {
  writeJson(KEYS.notes, notes);
}

export function loadCustomDocs(): TreatiseDoc[] {
  return readJson<TreatiseDoc[]>(KEYS.customDocs, []);
}

export function saveCustomDocs(docs: TreatiseDoc[]): void {
  writeJson(KEYS.customDocs, docs);
}

// LocalStorage Preferences — Reading & Interface Preferences (PRD Sec 11.4 & 18)

export type ReadingTheme = "paper" | "sepia" | "night" | "contrast";
export type ReadingFontFamily = "serif" | "sans";

export type ReadingPreferences = {
  theme: ReadingTheme;
  fontSize: number; // default 17px
  lineHeight: number; // default 1.8
  width: number; // default 720px
  fontFamily: ReadingFontFamily;
  focusMode: boolean;
  distractionFree: boolean;
  /** Study Mode — เน้นเชิงอรรถ/แหล่งอ้างอิง/รากศัพท์ให้เห็นพร้อมกันขณะอ่าน */
  studyMode: boolean;
};

export type InterfacePreferences = {
  reducedMotion: boolean;
  language: "th" | "en";
};

export const DEFAULT_READING_PREFS: ReadingPreferences = {
  theme: "paper",
  fontSize: 17,
  lineHeight: 1.8,
  width: 720,
  fontFamily: "serif",
  focusMode: false,
  distractionFree: false,
  studyMode: false,
};

export const DEFAULT_INTERFACE_PREFS: InterfacePreferences = {
  reducedMotion: false,
  language: "th",
};

const READING_KEY = "archron_reading_prefs_v1";
const INTERFACE_KEY = "archron_interface_prefs_v1";

export function loadReadingPreferences(): ReadingPreferences {
  if (typeof window === "undefined") return DEFAULT_READING_PREFS;
  try {
    const raw = window.localStorage.getItem(READING_KEY);
    if (!raw) return DEFAULT_READING_PREFS;
    const parsed = JSON.parse(raw) as Partial<ReadingPreferences>;
    return { ...DEFAULT_READING_PREFS, ...parsed };
  } catch {
    return DEFAULT_READING_PREFS;
  }
}

export function saveReadingPreferences(prefs: ReadingPreferences): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(READING_KEY, JSON.stringify(prefs));
    window.dispatchEvent(new CustomEvent("archron:reading-prefs", { detail: prefs }));
    return true;
  } catch {
    return false;
  }
}

export function resetReadingPreferences(): ReadingPreferences {
  saveReadingPreferences(DEFAULT_READING_PREFS);
  return DEFAULT_READING_PREFS;
}

export function loadInterfacePreferences(): InterfacePreferences {
  if (typeof window === "undefined") return DEFAULT_INTERFACE_PREFS;
  try {
    const raw = window.localStorage.getItem(INTERFACE_KEY);
    if (!raw) return DEFAULT_INTERFACE_PREFS;
    const parsed = JSON.parse(raw) as Partial<InterfacePreferences>;
    return { ...DEFAULT_INTERFACE_PREFS, ...parsed };
  } catch {
    return DEFAULT_INTERFACE_PREFS;
  }
}

export function saveInterfacePreferences(prefs: InterfacePreferences): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(INTERFACE_KEY, JSON.stringify(prefs));
    return true;
  } catch {
    return false;
  }
}

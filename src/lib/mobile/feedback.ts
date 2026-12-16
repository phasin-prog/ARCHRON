// Micro-haptics for touch feedback (mobile-app-design: pressed state is the
// touch equivalent of hover). Short, subtle, and silently no-ops on devices
// or browsers without Vibration API - never throws, never delays the action.
export function haptic(ms = 10): void {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(ms);
    }
  } catch {
    // ignore - feedback must never break the interaction it decorates
  }
}

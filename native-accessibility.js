export async function applyNativeAccessibilityPreferences() {
  const plugin = globalThis.Capacitor?.Plugins?.NativeAccessibility;
  if (!plugin) return { native: false, textScale: 1 };

  try {
    const preferences = await plugin.getPreferences();
    const textScale = Math.min(2, Math.max(1, Number(preferences.textScale) || 1));
    const root = document.documentElement;
    root.style.setProperty("--text-scale", String(textScale));
    root.dataset.textScale = textScale >= 1.5 ? "large" : textScale > 1.05 ? "increased" : "standard";
    root.classList.toggle("reduce-motion", Boolean(preferences.reduceMotion));
    root.classList.toggle("increase-contrast", Boolean(preferences.increaseContrast));
    return { native: true, textScale };
  } catch {
    return { native: false, textScale: 1 };
  }
}

if (typeof document !== "undefined" && document.documentElement.dataset.nativeAccessibilityPage === "standalone") {
  applyNativeAccessibilityPreferences();
}

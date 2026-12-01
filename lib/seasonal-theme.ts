/**
 * Seasonal theme configuration for SwiftRun.
 *
 * Currently applied to the Navbar. To revert the Navbar back to the
 * original design, change `DEFAULT_ACTIVE_THEME` below to `"default"`
 * (or set `NEXT_PUBLIC_SEASONAL_THEME=default` in your environment).
 */
export type SeasonalTheme = "default" | "christmas";

const DEFAULT_ACTIVE_THEME: SeasonalTheme = "christmas";

export const ACTIVE_THEME: SeasonalTheme =
  process.env.NEXT_PUBLIC_SEASONAL_THEME === "default" ||
  process.env.NEXT_PUBLIC_SEASONAL_THEME === "christmas"
    ? process.env.NEXT_PUBLIC_SEASONAL_THEME
    : DEFAULT_ACTIVE_THEME;

export const isChristmasTheme = (): boolean => ACTIVE_THEME === "christmas";

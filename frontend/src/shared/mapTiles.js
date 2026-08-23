import { useTheme } from "./ThemeContext";

/**
 * Basemap sources for every Leaflet map in the app. Kept in one place so
 * the citizen picker, the issue detail map and the city map cannot drift
 * apart — and so a self-hosted tile server is a two-variable change.
 */
export const LIGHT_TILE_URL =
  import.meta.env.VITE_MAP_TILE_URL ??
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

export const LIGHT_TILE_ATTRIBUTION =
  import.meta.env.VITE_MAP_TILE_ATTRIBUTION ??
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

export const DARK_TILE_URL =
  import.meta.env.VITE_MAP_TILE_URL_DARK ??
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

export const DARK_TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

/**
 * Tile source for the active theme. A genuinely dark basemap beats
 * CSS-filtering the light one: a filter would also invert our own pins
 * and popups, and it mangles the label text.
 *
 * @param {"light"|"dark"} [override] Force a theme regardless of the app's.
 */
export function useMapTiles(override) {
  const { theme } = useTheme();
  const resolved = override ?? theme;

  return resolved === "dark"
    ? { url: DARK_TILE_URL, attribution: DARK_TILE_ATTRIBUTION, theme: "dark" }
    : { url: LIGHT_TILE_URL, attribution: LIGHT_TILE_ATTRIBUTION, theme: "light" };
}

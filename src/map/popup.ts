import Autolinker from 'autolinker';
import type { GeoJsonProperties } from 'geojson';

const autolinker = new Autolinker({ truncate: { length: 30, location: 'smart' } });

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatValue(value: unknown): string {
  // geo_point_2d est un objet {lon, lat} : l'ancienne page affichait « [object Object] ».
  if (value !== null && typeof value === 'object') {
    const point = value as { lat?: unknown; lon?: unknown };
    if (typeof point.lat === 'number' && typeof point.lon === 'number') {
      return `${point.lat.toFixed(5)}, ${point.lon.toFixed(5)}`;
    }
    return JSON.stringify(value);
  }
  return String(value);
}

/**
 * Contenu d'une popup, comme dans l'export qgis2web : un tableau avec une ligne par
 * attribut, qui ne montre que la valeur. Les attributs vides sont omis.
 */
export function popupHtml(properties: GeoJsonProperties, fields: string[]): string {
  const rows = fields
    .map((field) => properties?.[field])
    .filter((value) => value !== null && value !== undefined && value !== '')
    .map((value) => `<tr><td colspan="2">${autolinker.link(escapeHtml(formatValue(value)))}</td></tr>`);
  return `<table class="qgis-popup">${rows.join('')}</table>`;
}

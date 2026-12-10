import type { Map as LeafletMap } from 'leaflet';

/**
 * Écrit la vue de la carte dans l'URL sous la forme `#zoom/lat/lng` et la relit, comme le
 * plugin leaflet-hash de l'ancienne page : les liens partagés depuis celle-ci restent valables.
 *
 * Renvoie `true` si l'URL contenait déjà une vue valide, qui a alors été appliquée.
 * La fonction rendue par `stop` retire les écouteurs.
 */
export function useMapHash(map: LeafletMap): { applied: boolean; stop: () => void } {
  let lastHash = '';

  function parse(hash: string): { zoom: number; lat: number; lng: number } | null {
    const parts = hash.replace(/^#/, '').split('/');
    if (parts.length !== 3) return null;
    const zoom = parseInt(parts[0] ?? '', 10);
    const lat = parseFloat(parts[1] ?? '');
    const lng = parseFloat(parts[2] ?? '');
    if ([zoom, lat, lng].some((n) => Number.isNaN(n))) return null;
    return { zoom, lat, lng };
  }

  function format(): string {
    const center = map.getCenter();
    const zoom = map.getZoom();
    const precision = Math.max(0, Math.ceil(Math.log(zoom) / Math.LN2));
    return `#${zoom}/${center.lat.toFixed(precision)}/${center.lng.toFixed(precision)}`;
  }

  function applyFromUrl(): boolean {
    if (window.location.hash === lastHash) return false;
    const view = parse(window.location.hash);
    if (!view) return false;
    lastHash = window.location.hash;
    map.setView([view.lat, view.lng], view.zoom);
    return true;
  }

  function writeToUrl() {
    const hash = format();
    if (hash === lastHash) return;
    lastHash = hash;
    // replaceState sans nouvelle entrée d'historique, en gardant l'état de vue-router.
    window.history.replaceState(window.history.state, '', hash);
  }

  const applied = applyFromUrl();
  map.on('moveend', writeToUrl);
  window.addEventListener('hashchange', applyFromUrl);

  return {
    applied,
    stop() {
      map.off('moveend', writeToUrl);
      window.removeEventListener('hashchange', applyFromUrl);
    },
  };
}

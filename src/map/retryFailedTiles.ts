import type { TileErrorEvent, TileLayer } from 'leaflet';

/**
 * Redemande les tuiles qui n'ont pas pu être chargées.
 *
 * Le serveur de la Géoplateforme IGN renvoie parfois un 404 pour une tuile qui existe :
 * redemandée juste après, elle arrive bien. Leaflet, lui, ne réessaie jamais et laisse un
 * carré gris à la place. Ici, chaque tuile en échec est redemandée jusqu'à `maxRetries`
 * fois, avec un délai qui augmente à chaque essai. Le paramètre `retry` ajouté à l'URL
 * évite que le navigateur ne resserve la réponse en erreur depuis son cache.
 */
export function retryFailedTiles(layer: TileLayer, maxRetries = 3, delayMs = 1000): void {
  layer.on('tileerror', (event: TileErrorEvent) => {
    const tile = event.tile;
    const attempt = Number(tile.dataset.retry ?? 0) + 1;
    if (attempt > maxRetries) return;

    tile.dataset.retry = String(attempt);
    const url = tile.src.replace(/&retry=\d+$/, '');
    // Les écouteurs load/error posés par Leaflet restent en place : si l'image arrive,
    // Leaflet marque la tuile comme chargée et l'affiche normalement.
    setTimeout(() => {
      tile.src = `${url}&retry=${attempt}`;
    }, delayMs * attempt);
  });
}

import L from 'leaflet';

/** Parties internes de Leaflet utilisées pour dessiner sur le canvas. */
interface CanvasInternals {
  _drawing: boolean;
  _ctx: CanvasRenderingContext2D;
  _fillStroke(ctx: CanvasRenderingContext2D, layer: L.Path): void;
}
interface CircleMarkerInternals {
  _point: L.Point;
  _radius: number;
  _renderer: unknown;
  _empty(): boolean;
}

/**
 * Marqueur en croix « + », comme le symbole des observations dans QGIS.
 *
 * Il hérite de CircleMarker, donc de sa zone de clic circulaire, et remplace seulement le
 * dessin. Il est prévu pour le rendu canvas (L.canvas), bien plus rapide que le SVG pour
 * plus de 10 000 points.
 */
export const CrossMarker = L.CircleMarker.extend({
  _updatePath(this: CircleMarkerInternals & L.CircleMarker) {
    const renderer = this._renderer as CanvasInternals;
    if (!renderer._drawing || this._empty()) return;

    const { x, y } = this._point;
    const r = Math.max(Math.round(this._radius), 1);
    const ctx = renderer._ctx;

    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x + r, y);
    ctx.moveTo(x, y - r);
    ctx.lineTo(x, y + r);
    renderer._fillStroke(ctx, this);
  },
}) as unknown as new (latlng: L.LatLngExpression, options?: L.CircleMarkerOptions) => L.CircleMarker;

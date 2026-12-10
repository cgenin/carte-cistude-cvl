<template>
  <div ref="container" class="cistude-map" />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { FeatureCollection, MultiPolygon, Point } from 'geojson';
import {
  ATTRIBUTION_PREFIX,
  BASEMAP,
  COMMUNE_FILL_OPACITY,
  COMMUNE_STROKE,
  COMMUNES,
  CROSS_STYLE,
  INITIAL_BOUNDS,
  MAX_ZOOM,
  MIN_ZOOM,
  OBSERVATIONS,
  colorFor,
} from 'src/map/config';
import { CrossMarker } from 'src/map/CrossMarker';
import { popupHtml } from 'src/map/popup';
import { retryFailedTiles } from 'src/map/retryFailedTiles';
import { useMapHash } from 'src/map/useMapHash';
import type { LayerVisibility } from 'components/LayerPanel.vue';

defineOptions({ name: 'CistudeMap' });

const props = defineProps<{
  observations: FeatureCollection<Point>;
  communes: FeatureCollection<MultiPolygon>;
  visibility: LayerVisibility;
}>();

const container = ref<HTMLDivElement | null>(null);

// Les objets Leaflet restent hors de la réactivité de Vue (variables simples).
let map: L.Map | null = null;
let layers: Record<keyof LayerVisibility, L.Layer> | null = null;
let communesLayer: L.GeoJSON | null = null;
let stopHash: (() => void) | null = null;
let resizeObserver: ResizeObserver | null = null;

function communeFillOpacity(): number {
  return props.visibility.basemap
    ? COMMUNE_FILL_OPACITY.withBasemap
    : COMMUNE_FILL_OPACITY.withoutBasemap;
}

onMounted(() => {
  if (!container.value) return;

  map = L.map(container.value, {
    zoomControl: false,
    minZoom: MIN_ZOOM,
    maxZoom: MAX_ZOOM,
    preferCanvas: true,
  });
  L.control.zoom({ position: 'topleft' }).addTo(map);
  map.attributionControl.setPrefix(ATTRIBUTION_PREFIX);

  const basemap = L.tileLayer(BASEMAP.url, {
    maxNativeZoom: BASEMAP.maxNativeZoom,
    maxZoom: MAX_ZOOM,
    attribution: BASEMAP.attribution,
  });
  retryFailedTiles(basemap);

  // Les deux couches sont dessinées dans un seul canvas, celui que Leaflet crée par défaut
  // (preferCanvas). Avec un canvas par couche, celui du dessus recouvrirait toute la carte et
  // intercepterait les clics destinés aux communes. L'ordre d'empilement est géré dans
  // applyVisibility().
  const communesOptions: L.GeoJSONOptions = {
    style: (feature) => ({
      color: COMMUNE_STROKE.color,
      weight: COMMUNE_STROKE.weight,
      lineCap: 'butt',
      lineJoin: 'miter',
      fillColor: colorFor(COMMUNES, feature?.properties?.[COMMUNES.styleField]),
      fillOpacity: communeFillOpacity(),
    }),
    onEachFeature: (feature, layer) => {
      layer.bindPopup(popupHtml(feature.properties, COMMUNES.popupFields), { maxHeight: 400 });
    },
  };
  communesLayer = L.geoJSON(props.communes, communesOptions);

  const observationsLayer = L.geoJSON(props.observations, {
    pointToLayer: (feature, latlng) =>
      new CrossMarker(latlng, {
        radius: CROSS_STYLE.radius,
        weight: CROSS_STYLE.weight,
        color: colorFor(OBSERVATIONS, feature.properties?.[OBSERVATIONS.styleField]),
        opacity: 1,
        fill: false,
      }),
    onEachFeature: (feature, layer) => {
      layer.bindPopup(popupHtml(feature.properties, OBSERVATIONS.popupFields), { maxHeight: 400 });
    },
  });

  layers = { basemap, communes: communesLayer, observations: observationsLayer };
  applyVisibility();

  // Vue de départ : celle de l'URL (#zoom/lat/lng) si présente, sinon la région entière.
  const hash = useMapHash(map);
  if (!hash.applied) map.fitBounds(INITIAL_BOUNDS);
  stopHash = hash.stop;

  // La zone de carte change de taille sans que la fenêtre change forcément (en-tête et
  // pied de page qui changent entre mobile et ordinateur) : Leaflet doit le savoir.
  resizeObserver = new ResizeObserver(() => map?.invalidateSize());
  resizeObserver.observe(container.value);
});

function applyVisibility() {
  if (!map || !layers) return;
  for (const key of Object.keys(layers) as (keyof LayerVisibility)[]) {
    const layer = layers[key];
    const visible = props.visibility[key];
    if (visible && !map.hasLayer(layer)) {
      map.addLayer(layer);
      // Les communes restent sous les observations, même réaffichées après elles
      // (dans le canvas, la dernière couche ajoutée est dessinée par-dessus).
      if (layer === communesLayer) communesLayer.bringToBack();
    }
    if (!visible && map.hasLayer(layer)) map.removeLayer(layer);
  }
  communesLayer?.setStyle({ fillOpacity: communeFillOpacity() });
}

watch(() => props.visibility, applyVisibility, { deep: true });

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  stopHash?.();
  map?.remove();
  map = null;
  layers = null;
  communesLayer = null;
});
</script>

<style scoped>
.cistude-map {
  position: absolute;
  inset: 0;
}
</style>

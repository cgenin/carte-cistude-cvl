/**
 * Paramètres de la carte, repris de l'export qgis2web d'origine.
 * La légende (LayerPanel.vue) et les styles Leaflet (CistudeMap.vue) lisent tous
 * les deux ce fichier : modifier une couleur ici la change partout.
 */
import type { LatLngBoundsLiteral } from 'leaflet';

/** Emprise de départ : la région Centre-Val de Loire. */
export const INITIAL_BOUNDS: LatLngBoundsLiteral = [
  [46.13069546607301, -0.10116383945871113],
  [47.5422124173653, 3.545431530306742],
];
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 28;

export interface LegendClass {
  /** Valeur de l'attribut dans les données. */
  value: string;
  /** Texte affiché dans la légende. */
  label: string;
  color: string;
}

export interface QgisLayerConfig {
  id: 'observations' | 'communes';
  title: string;
  /** Fichier dans public/data/ (export qgis2web, laissé tel quel). */
  file: string;
  /** Nom de la variable globale déclarée par ce fichier. */
  varName: string;
  /** Attribut qui détermine la couleur. */
  styleField: string;
  classes: LegendClass[];
  /** Couleur des entités dont la valeur ne figure pas dans `classes`. */
  defaultColor: string;
  /** Attributs affichés dans la popup, dans cet ordre. */
  popupFields: string[];
}

/** Observations de cistude, dessinées en croix « + » comme dans le style QGIS. */
export const OBSERVATIONS: QgisLayerConfig = {
  id: 'observations',
  title: 'Observations (emys_V3)',
  file: 'emys_V3_1.js',
  varName: 'json_emys_V3_1',
  styleField: 'Precision',
  classes: [
    { value: 'Carré kilométrique', label: 'Carré kilométrique', color: '#00a000' },
    { value: 'Centroïde Commune', label: 'Centroïde Commune', color: '#1a35ff' },
    { value: 'Centroïde ligne/polygone', label: 'Centroïde ligne/polygone', color: '#b74ba3' },
    { value: 'Centroïde maille 10x10km', label: 'Centroïde maille 10x10km', color: '#00a000' },
    { value: 'Lieu-dit', label: 'Lieu-dit', color: '#fe0000' },
    { value: 'X/Y', label: 'X/Y', color: '#000000' },
  ],
  defaultColor: '#ec9d84',
  popupFields: ['fid', 'Date', 'Precision', 'nb_max', 'source'],
};

/** Communes colorées selon la période de la dernière observation, dessinées sous les observations. */
export const COMMUNES: QgisLayerConfig = {
  id: 'communes',
  title: 'Communes par période (carte_emysV3)',
  file: 'carte_emysV3communes_periode_0.js',
  varName: 'json_carte_emysV3communes_periode_0',
  styleField: 'periode',
  classes: [
    { value: '2000-2009', label: '2000-2009', color: '#fcffb1' },
    { value: '2010-2019', label: '2010-2019', color: '#f59053' },
    { value: '2020 et plus', label: '2020 et plus', color: '#fe0000' },
    { value: 'Aucune donnée', label: 'Aucune donnée', color: '#b3b3b3' },
    { value: 'Avant 2000', label: 'Avant 2000', color: '#91cba8' },
  ],
  defaultColor: '#ffffff',
  popupFields: [
    'fid', 'geo_point_2d', 'reg_name', 'dep_code', 'ze2010_name', 'insee_com', 'dep_name',
    'arrdep_code', 'com_area_code', 'com_type', 'arrdep_name', 'reg_code', 'ze2010_code',
    'bv2012_code', 'epci_name', 'com_name', 'epci_code', 'com_tuu2017_code', 'com_tuu2017_name',
    'com_cataeu2010_code', 'com_cataeu2010_name', 'com_uu2010_code', 'com_uu2010_status',
    'com_tau2017_code', 'com_tau2017_name', 'com_tduu2017_code', 'com_tduu2017_name',
    'com_au2010_code', 'com_cv_code', 'com_siren_code', 'n_obs', 'n_sans_date', 'date_max',
    'annee', 'periode',
  ],
};

/** Contour des communes. */
export const COMMUNE_STROKE = { color: '#232323', weight: 1 };
/** Opacité du remplissage des communes : opaque sans fond de carte, translucide avec. */
export const COMMUNE_FILL_OPACITY = { withBasemap: 0.7, withoutBasemap: 1 };

/** Taille des croix d'observation (demi-longueur d'une branche, en pixels) et épaisseur du trait. */
export const CROSS_STYLE = { radius: 4, weight: 1.5 };

/** Fond Plan IGN (Géoplateforme, WMTS servi en tuiles XYZ). */
export const BASEMAP = {
  title: 'Plan IGN',
  url:
    'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0' +
    '&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&TILEMATRIXSET=PM' +
    '&FORMAT=image/png&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}',
  maxNativeZoom: 19,
  attribution: '&copy; <a href="https://www.ign.fr/" target="_blank" rel="noopener">IGN</a>',
};

export const ATTRIBUTION_PREFIX =
  '<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a> &middot; ' +
  '<a href="https://qgis.org" target="_blank" rel="noopener">QGIS</a>';

/** Couleur d'une entité selon la valeur de son attribut de style. */
export function colorFor(layer: QgisLayerConfig, value: unknown): string {
  const match = layer.classes.find((c) => c.value === String(value));
  return match ? match.color : layer.defaultColor;
}

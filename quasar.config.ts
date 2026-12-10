// Configuration Quasar : https://quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app/wrappers';

export default defineConfig(() => ({
  boot: [],
  css: ['app.scss'],
  extras: ['material-icons'],

  build: {
    target: {
      browser: ['es2022', 'firefox115', 'chrome115', 'safari15'],
      node: 'node22',
    },
    typescript: {
      strict: true,
      vueShim: true,
    },
    // Mode « history » : le fragment #zoom/lat/lng de l'URL reste libre pour la carte
    // (même format que l'ancienne page qgis2web, les liens partagés restent valables).
    vueRouterMode: 'history',
    // Publication sur GitHub Pages : https://assoepimethee.github.io/carte-cistude-cvl/
    publicPath: '/carte-cistude-cvl/',
  },

  devServer: {
    open: false,
  },

  framework: {
    lang: 'fr',
    config: {},
    plugins: [],
  },
}));

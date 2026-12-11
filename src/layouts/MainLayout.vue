<template>
  <q-layout view="hHh lpR fFf">
    <q-header class="site-header">
      <!-- Mobile : petite icône, titre court et menu burger -->
      <q-toolbar v-if="isMobile" class="mobile-toolbar">
        <img :src="logoUrl" alt="Logo de l'association Épiméthée" class="logo-small" />
        <q-toolbar-title class="mobile-title">
          <h1 class="mobile-title-h1">
            <span class="mobile-title-main">Cistude d'Europe </span>
            <span class="mobile-title-sub">Centre-Val de Loire</span>
          </h1>
        </q-toolbar-title>
        <a :href="PNA.url" target="_blank" rel="noopener" class="pna-link" :aria-label="PNA.label">
          <img :src="pnaBadgeUrl" alt="Logo PNA" class="pna-badge pna-badge--small" />
        </a>
        <q-btn flat round dense icon="menu" aria-label="Ouvrir le menu" @click="drawerOpen = true" />
      </q-toolbar>

      <!-- Ordinateur : logo, slogan de l'association et titre de la carte -->
      <div v-else class="header-inner row no-wrap items-center">
        <a
          :href="ASSOCIATION.url"
          target="_blank"
          rel="noopener"
          class="logo-link"
          aria-label="Site de l'association Épiméthée (nouvel onglet)"
        >
          <img :src="logoUrl" alt="Logo de l'association Épiméthée" class="logo" />
          <q-tooltip anchor="bottom middle" self="top left">Site de l'association Épiméthée</q-tooltip>
        </a>

        <div class="slogan col text-center">
          <div class="slogan-big">Association Naturaliste</div>
          <div class="slogan-small">pour la</div>
          <div class="slogan-big">Biologie de la Conservation</div>
        </div>

        <!-- Facebook, titre de la carte et logo PNA, alignés à droite -->
        <div class="header-end row no-wrap items-center">
          <div class="header-right column items-end">
            <q-btn
              :href="ASSOCIATION.facebook"
              target="_blank"
              rel="noopener"
              round
              dense
              unelevated
              class="facebook"
              :icon="mdiFacebook"
              aria-label="Page Facebook de l'association"
            />
            <h1 class="map-title">Carte de la Cistude d'Europe <br />en Centre-Val de Loire</h1>
          </div>

          <a :href="PNA.url" target="_blank" rel="noopener" class="pna-link" :aria-label="PNA.label">
            <img :src="pnaBadgeUrl" alt="Logo PNA" class="pna-badge" />
            <q-tooltip anchor="bottom middle" self="top right">{{ PNA.title }}</q-tooltip>
          </a>
        </div>
      </div>
    </q-header>

    <!-- Menu burger (mobile uniquement) -->
    <q-drawer v-if="isMobile" v-model="drawerOpen" side="right" overlay behavior="mobile" :width="270">
      <div class="drawer-head column items-center q-pa-md">
        <img :src="logoUrl" alt="" class="logo" />
        <div class="slogan text-center q-mt-sm">
          <div class="slogan-small">Association Naturaliste pour la Biologie de la Conservation</div>
        </div>
      </div>
      <q-list>
        <q-item clickable tag="a" :href="ASSOCIATION.url" target="_blank" rel="noopener">
          <q-item-section avatar><q-icon name="public" /></q-item-section>
          <q-item-section>Site de l'association</q-item-section>
        </q-item>
        <q-item clickable tag="a" :href="ASSOCIATION.facebook" target="_blank" rel="noopener">
          <q-item-section avatar><q-icon :name="mdiFacebook" /></q-item-section>
          <q-item-section>Facebook</q-item-section>
        </q-item>
        <q-separator spaced />
        <q-item clickable @click="openLegal">
          <q-item-section avatar><q-icon name="gavel" /></q-item-section>
          <q-item-section>Mentions légales</q-item-section>
        </q-item>
      </q-list>
      <q-separator spaced />
      <a :href="PNA.url" target="_blank" rel="noopener" class="drawer-pna column items-center" :aria-label="PNA.label">
        <div class="drawer-pna-label">Dans le cadre des PNA</div>
        <img :src="pnaLogoUrl" :alt="PNA.title" class="drawer-pna-logo" />
      </a>
    </q-drawer>

    <!-- Mentions légales : pied de page sur ordinateur, fenêtre modale sur mobile -->
    <q-footer v-if="!isMobile" class="site-footer">
      <div class="text-center q-py-sm">
        <LegalNotice />
      </div>
    </q-footer>

    <q-dialog v-model="legalOpen">
      <q-card class="legal-card">
        <q-card-section class="row items-center q-pb-none">
          <div class="text-h6">Mentions légales</div>
          <q-space />
          <q-btn v-close-popup flat round dense icon="close" aria-label="Fermer" />
        </q-card-section>
        <q-card-section class="legal-text">
          <LegalNotice />
        </q-card-section>
      </q-card>
    </q-dialog>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, ref } from 'vue';
import { useQuasar } from 'quasar';
import { mdiFacebook } from '@quasar/extras/mdi-v7';
import '@fontsource/playfair-display/700-italic.css';
import logoUrl from 'src/assets/logo-epimethee.png';
import pnaBadgeUrl from 'src/assets/logo-pna-badge.jpg';
import pnaLogoUrl from 'src/assets/logo-pna.jpg';

defineOptions({ name: 'MainLayout' });

/** Informations reprises du site de l'association. */
const ASSOCIATION = {
  url: 'https://assoepimethee.wixsite.com/epimethee/l-association-epimethee',
  facebook: 'https://www.facebook.com/asso.epimethee/',
  address: '1, le Gué de Laveau - 36370 Prissac',
  siret: '802 649 590 00022',
};

/** Plans nationaux d'actions (PNA) en Centre-Val de Loire, dont relève la cistude. */
const PNA = {
  url: 'https://www.centre-val-de-loire.developpement-durable.gouv.fr/plan-national-d-action-pna-des-especes-r739.html',
  title: "Plans nationaux d'actions en faveur des espèces menacées – Centre-Val de Loire",
  label: "Plans nationaux d'actions en Centre-Val de Loire (nouvel onglet)",
};

/** Texte des mentions légales, partagé par le pied de page et la fenêtre modale. */
const LegalNotice = defineComponent(() => () => [
  'Épiméthée est une association à but non lucratif régie par la loi 1901.',
  h('br'),
  `Siège social : ${ASSOCIATION.address}`,
  h('br'),
  `N° de SIRET : ${ASSOCIATION.siret}`,
  h('br'),
  'Non assujettie à la TVA',
]);

const $q = useQuasar();
/** Mobile : en dessous de 600 px de large (point de rupture « sm » de Quasar). */
const isMobile = computed(() => $q.screen.lt.sm);

const drawerOpen = ref(false);
const legalOpen = ref(false);

function openLegal() {
  drawerOpen.value = false;
  legalOpen.value = true;
}
</script>

<style scoped>
/*
 * Bandeau vert foncé : texte blanc à 6,4:1 (WCAG AA). Le vert clair du site de l'association
 * (#72b886) ne donnait que 2,4:1 avec du blanc et 2,7:1 avec le vert du slogan.
 */
.site-header {
  background: #2e6b3f;
  color: #fff;
  border-bottom: 1px solid #1f4d2c;
}
.header-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 6px 16px;
  gap: 16px;
}
/* Le logo Épiméthée, vert foncé, est posé sur une tuile blanche pour rester visible. */
.logo {
  display: block;
  height: 64px;
  width: auto;
  padding: 4px 8px;
  box-sizing: content-box;
  background: #fff;
  border-radius: 10px;
}
.slogan {
  font-family: 'Playfair Display', Georgia, serif;
  font-style: italic;
  font-weight: 700;
  color: #fff;
  line-height: 1.1;
}
.slogan-big {
  font-size: 1.55rem;
}
.slogan-small {
  font-size: 1.05rem;
}
.header-end {
  gap: 14px;
  margin-left: auto;
}
.header-right {
  gap: 6px;
}
/* Logo PNA : pastille ronde (le cercle du logo, recadré dans logo-pna-badge.jpg). */
.pna-link {
  display: block;
  flex: none;
  border-radius: 50%;
  transition: transform 0.15s ease;
}
.pna-link:hover,
.pna-link:focus-visible {
  transform: scale(1.05);
}
.pna-badge {
  display: block;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 2px #fff, 0 1px 4px rgba(0, 0, 0, 0.35);
}
.pna-badge--small {
  width: 36px;
  height: 36px;
  margin-right: 6px;
}
/* Anneau blanc : le bleu Facebook se détache mal du vert foncé. */
.facebook {
  background: #3b5998;
  color: #fff;
  box-shadow: 0 0 0 2px #fff;
}
.map-title {
  margin: 0;
  letter-spacing: normal;
  text-align: right;
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.2;
  color: #fff;
}
/* Tablette : en-tête plus compact pour que le slogan tienne à côté des deux logos. */
@media (max-width: 1023px) {
  .header-inner {
    gap: 12px;
  }
  .header-inner .logo {
    height: 54px;
  }
  .slogan-big {
    font-size: 1.2rem;
  }
  .slogan-small {
    font-size: 0.9rem;
  }
  .map-title {
    font-size: 0.75rem;
  }
  .header-end .pna-badge {
    width: 64px;
    height: 64px;
  }
}
.site-footer {
  background: #fff;
  color: #333;
  border-top: 1px solid #e0e0e0;
  font-size: 0.8rem;
  line-height: 1.4;
}

/* Mobile */
.mobile-toolbar {
  min-height: 48px;
  padding: 0 4px 0 10px;
  color: #fff;
}
.logo-small {
  display: block;
  height: 30px;
  width: auto;
  padding: 2px 4px;
  box-sizing: content-box;
  background: #fff;
  border-radius: 6px;
}
.mobile-title {
  padding-left: 10px;
  line-height: 1.1;
}
.mobile-title-h1 {
  margin: 0;
  font-size: inherit;
  line-height: inherit;
  letter-spacing: normal;
  font-weight: inherit;
}
.mobile-title-main,
.mobile-title-sub {
  display: block;
}
.mobile-title-main {
  font-family: 'Playfair Display', Georgia, serif;
  font-style: italic;
  font-weight: 700;
  font-size: 1.15rem;
}
.mobile-title-sub {
  font-size: 0.75rem;
}
.drawer-head {
  background: #2e6b3f;
}
.drawer-head .slogan-small {
  font-size: 0.95rem;
}
.drawer-pna {
  padding: 4px 20px 20px;
  text-decoration: none;
}
.drawer-pna-label {
  font-size: 0.75rem;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
}
.drawer-pna-logo {
  width: 170px;
  height: auto;
}
.legal-card {
  width: 100%;
  max-width: 420px;
}
.legal-text {
  line-height: 1.6;
}
</style>

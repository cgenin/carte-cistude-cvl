<template>
  <q-layout view="hHh lpR fFf">
    <q-header class="site-header">
      <!-- Mobile : petite icône, titre court et menu burger -->
      <q-toolbar v-if="isMobile" class="mobile-toolbar">
        <img :src="logoUrl" alt="Logo de l'association Épiméthée" class="logo-small" />
        <q-toolbar-title class="mobile-title">
          <div class="mobile-title-main">Cistude d'Europe</div>
          <div class="mobile-title-sub">Centre-Val de Loire</div>
        </q-toolbar-title>
        <q-btn flat round dense icon="menu" aria-label="Ouvrir le menu" @click="drawerOpen = true" />
      </q-toolbar>

      <!-- Ordinateur : logo, slogan de l'association et titre de la carte -->
      <div v-else class="header-inner row no-wrap items-center">
        <a :href="ASSOCIATION.url" target="_blank" rel="noopener" class="logo-link" title="Site de l'association Épiméthée">
          <img :src="logoUrl" alt="Logo de l'association Épiméthée" class="logo" />
        </a>

        <div class="slogan col text-center">
          <div class="slogan-big">Association Naturaliste</div>
          <div class="slogan-small">pour la</div>
          <div class="slogan-big">Biologie de la Conservation</div>
        </div>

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
          <div class="map-title">Carte de la Cistude d'Europe<br />en Centre-Val de Loire</div>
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

defineOptions({ name: 'MainLayout' });

/** Informations reprises du site de l'association. */
const ASSOCIATION = {
  url: 'https://assoepimethee.wixsite.com/epimethee/l-association-epimethee',
  facebook: 'https://www.facebook.com/asso.epimethee/',
  address: '1, le Gué de Laveau - 36370 Prissac',
  siret: '802 649 590 00022',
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
/* Couleurs relevées sur le site de l'association. */
.site-header {
  background: #72b886;
  color: #1f5a1f;
  border-bottom: 1px solid #5a9c6c;
}
.header-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 6px 16px;
  gap: 16px;
}
.logo {
  display: block;
  height: 72px;
  width: auto;
}
.slogan {
  font-family: 'Playfair Display', Georgia, serif;
  font-style: italic;
  font-weight: 700;
  color: #2f6b2a;
  line-height: 1.1;
  text-shadow: 0 0 2px #fff, 1px 1px 2px rgba(255, 255, 255, 0.8);
}
.slogan-big {
  font-size: 1.55rem;
}
.slogan-small {
  font-size: 1.05rem;
}
.header-right {
  gap: 6px;
  margin-left: auto;
}
.facebook {
  background: #3b5998;
  color: #fff;
}
.map-title {
  text-align: right;
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.2;
  color: #fff;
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
  height: 34px;
  width: auto;
}
.mobile-title {
  padding-left: 10px;
  line-height: 1.1;
}
.mobile-title-main {
  font-family: 'Playfair Display', Georgia, serif;
  font-style: italic;
  font-weight: 700;
  font-size: 1.15rem;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
}
.mobile-title-sub {
  font-size: 0.75rem;
  opacity: 0.95;
}
.drawer-head {
  background: #72b886;
}
.drawer-head .slogan-small {
  font-size: 0.95rem;
}
.legal-card {
  width: 100%;
  max-width: 420px;
}
.legal-text {
  line-height: 1.6;
}
</style>

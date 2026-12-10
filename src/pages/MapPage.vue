<template>
  <q-page :style-fn="fillScreen" class="relative-position">
    <CistudeMap
      v-if="observations && communes"
      :observations="observations"
      :communes="communes"
      :visibility="visibility"
    />

    <LayerPanel v-model="visibility" />

    <q-inner-loading :showing="loading" label="Chargement des données…" label-class="text-grey-9" />

    <q-banner v-if="error" class="absolute-top bg-negative text-white q-ma-md" rounded>
      <template #avatar>
        <q-icon name="error" />
      </template>
      {{ error }}
    </q-banner>
  </q-page>
</template>

<script setup lang="ts">
import { markRaw, onMounted, ref, shallowRef } from 'vue';
import type { FeatureCollection, MultiPolygon, Point } from 'geojson';
import CistudeMap from 'components/CistudeMap.vue';
import LayerPanel from 'components/LayerPanel.vue';
import type { LayerVisibility } from 'components/LayerPanel.vue';
import { COMMUNES, OBSERVATIONS } from 'src/map/config';
import { loadQgis2webData } from 'src/map/loadQgis2webData';

defineOptions({ name: 'MapPage' });

const visibility = ref<LayerVisibility>({ observations: true, communes: true, basemap: true });

// shallowRef + markRaw : les données (14 Mo) ne doivent pas devenir réactives.
const observations = shallowRef<FeatureCollection<Point> | null>(null);
const communes = shallowRef<FeatureCollection<MultiPolygon> | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

function fillScreen(offset: number) {
  return { height: offset ? `calc(100vh - ${offset}px)` : '100vh' };
}

onMounted(async () => {
  try {
    const [obs, com] = await Promise.all([
      loadQgis2webData<Point>(OBSERVATIONS.file, OBSERVATIONS.varName),
      loadQgis2webData<MultiPolygon>(COMMUNES.file, COMMUNES.varName),
    ]);
    observations.value = markRaw(obs);
    communes.value = markRaw(com);
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e);
  } finally {
    loading.value = false;
  }
});
</script>

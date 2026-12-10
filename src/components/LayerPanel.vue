<template>
  <div class="layer-panel">
    <q-btn
      v-if="!open"
      round
      color="white"
      text-color="grey-9"
      icon="layers"
      aria-label="Afficher les couches et la légende"
      @click="open = true"
    >
      <q-tooltip>Couches et légende</q-tooltip>
    </q-btn>

    <q-card v-else class="layer-card">
      <q-card-section class="row items-center q-py-sm">
        <div class="text-subtitle2">Couches</div>
        <q-space />
        <q-btn flat round dense icon="close" aria-label="Fermer" @click="open = false" />
      </q-card-section>

      <q-separator />

      <q-card-section class="scroll q-pt-sm">
        <div v-for="layer in layers" :key="layer.id" class="q-mb-sm">
          <q-toggle
            :model-value="visibility[layer.id]"
            :label="layer.title"
            dense
            class="text-weight-medium"
            @update:model-value="(v: boolean) => set(layer.id, v)"
          />
          <div class="legend q-ml-lg q-mt-xs">
            <div v-for="item in layer.classes" :key="item.value" class="row items-center no-wrap q-py-xs">
              <svg v-if="layer.id === 'observations'" width="14" height="14" viewBox="0 0 14 14">
                <path d="M7 1 V13 M1 7 H13" :stroke="item.color" stroke-width="2" />
              </svg>
              <span v-else class="swatch" :style="{ background: item.color }" />
              <span class="q-ml-sm">{{ item.label }}</span>
            </div>
          </div>
        </div>

        <q-separator class="q-my-sm" />
        <q-toggle
          :model-value="visibility.basemap"
          :label="`Fond ${BASEMAP.title}`"
          dense
          @update:model-value="(v: boolean) => set('basemap', v)"
        />
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BASEMAP, COMMUNES, OBSERVATIONS } from 'src/map/config';

export interface LayerVisibility {
  observations: boolean;
  communes: boolean;
  basemap: boolean;
}

defineOptions({ name: 'LayerPanel' });

const visibility = defineModel<LayerVisibility>({ required: true });

// Même ordre que l'ancien contrôle : observations au-dessus, communes en dessous.
const layers = [OBSERVATIONS, COMMUNES];
function set(key: keyof LayerVisibility, value: boolean) {
  visibility.value = { ...visibility.value, [key]: value };
}

// Replié au démarrage, comme le contrôle qgis2web (collapsed: true).
const open = ref(false);
</script>

<style scoped>
.layer-panel {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1000; /* au-dessus des panes Leaflet */
  /* Ne déborde pas de la zone de carte, entre l'en-tête et le pied de page. */
  max-height: calc(100% - 20px);
  display: flex;
}
.layer-card {
  width: 290px;
  max-height: 100%;
  display: flex;
  flex-direction: column;
}
.legend {
  font-size: 0.85rem;
}
.swatch {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 1px solid #232323;
}
</style>

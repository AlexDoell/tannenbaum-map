<script setup lang="ts">
defineProps<{
  showPoints: boolean
  showPolygons: boolean
  showRadii: boolean
  locating: boolean
  locationMessage: string
}>()

defineEmits<{
  'update:showPoints': [value: boolean]
  'update:showPolygons': [value: boolean]
  'update:showRadii': [value: boolean]
  locate: []
}>()
</script>

<template>
  <div>
    <button
      class="locate-button"
      type="button"
      :disabled="locating"
      @click="$emit('locate')"
    >
      {{ locating ? 'Standort wird ermittelt …' : 'Meinen Standort prüfen' }}
    </button>

    <p v-if="locationMessage" class="location-status" role="status">
      {{ locationMessage }}
    </p>
  </div>
</template>
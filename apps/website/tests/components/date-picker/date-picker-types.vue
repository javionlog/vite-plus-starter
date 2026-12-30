<script setup lang="ts">
import { ref } from 'vue'
import GlDatePicker from '../../../src/components/date-picker/index.vue'

const picker = ref<InstanceType<typeof GlDatePicker>>()
picker.value?.focus()
</script>

<template>
  <GlDatePicker picker="date">
    <template #renderExtraFooter="mode">{{ mode.toUpperCase() }}</template>
  </GlDatePicker>
  <!-- @vue-expect-error invalid picker type -->
  <GlDatePicker picker="invalid" />
  <GlDatePicker>
    <template #renderExtraFooter="mode">
      <!-- @vue-expect-error invalid footer mode property -->
      {{ mode.nonexistentProperty }}
    </template>
  </GlDatePicker>
</template>

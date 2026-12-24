<script setup lang="ts">
import type { AutoCompleteExpose, AutoCompleteProps, AutoCompleteSlots } from './type'
import { AutoComplete } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlAutoComplete', inheritAttrs: false })

type Props = /* @vue-ignore */ AutoCompleteProps
type Slots = AutoCompleteSlots
type Expose = AutoCompleteExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <AutoComplete :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </AutoComplete>
</template>

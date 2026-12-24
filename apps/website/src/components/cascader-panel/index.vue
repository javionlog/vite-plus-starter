<script setup lang="ts">
import type { CascaderPanelExpose, CascaderPanelProps, CascaderPanelSlots } from './type'
import { CascaderPanel } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlCascaderPanel', inheritAttrs: false })

type Props = /* @vue-ignore */ CascaderPanelProps
type Slots = CascaderPanelSlots
type Expose = CascaderPanelExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <CascaderPanel :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </CascaderPanel>
</template>

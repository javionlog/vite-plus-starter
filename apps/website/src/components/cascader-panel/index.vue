<script setup lang="ts">
import type { CascaderPanelExpose, CascaderPanelProps, CascaderPanelSlots } from './type'
import { CascaderPanel } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlCascaderPanel', inheritAttrs: false })

type Props = /* @vue-ignore */ CascaderPanelProps
type Slots = CascaderPanelSlots
type Expose = CascaderPanelExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(CascaderPanel, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>

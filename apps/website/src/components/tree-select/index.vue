<script setup lang="ts">
import type { TreeSelectExpose, TreeSelectProps, TreeSelectSlots } from './type'
import { TreeSelect } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTreeSelect', inheritAttrs: false })

type Props = /* @vue-ignore */ TreeSelectProps
type Slots = TreeSelectSlots
type Expose = TreeSelectExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(TreeSelect, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>

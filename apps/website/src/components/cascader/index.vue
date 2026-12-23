<script setup lang="ts">
import type { CascaderExpose, CascaderProps, CascaderSlots } from './type'
import { Cascader } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlCascader', inheritAttrs: false })

type Props = /* @vue-ignore */ CascaderProps
type Slots = CascaderSlots
type Expose = CascaderExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Cascader, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>

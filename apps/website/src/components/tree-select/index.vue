<script setup lang="ts">
import type { TreeSelectExpose, TreeSelectProps, TreeSelectSlots } from './type'
import { TreeSelect } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTreeSelect', inheritAttrs: false })

type Props = /* @vue-ignore */ TreeSelectProps
type Slots = TreeSelectSlots
type Expose = TreeSelectExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <TreeSelect :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </TreeSelect>
</template>

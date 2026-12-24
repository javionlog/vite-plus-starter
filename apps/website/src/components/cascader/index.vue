<script setup lang="ts">
import type { CascaderExpose, CascaderProps, CascaderSlots } from './type'
import { Cascader } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlCascader', inheritAttrs: false })

type Props = /* @vue-ignore */ CascaderProps
type Slots = CascaderSlots
type Expose = CascaderExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Cascader :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Cascader>
</template>

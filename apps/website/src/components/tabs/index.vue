<script setup lang="ts">
import type { TabsExpose, TabsProps, TabsSlots } from './type'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({
  name: 'GlTabs',
  inheritAttrs: false,
})

type Props = /* @vue-ignore */ TabsProps
type Slots = TabsSlots
type Expose = TabsExpose

const props = withDefaults(defineProps<Props>(), {})

const slots = defineSlots<Slots>()

const { exposed, setRef } = forwardRef<Expose>()

defineExpose<Expose>(exposed)
</script>

<template>
  <ATabs :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </ATabs>
</template>

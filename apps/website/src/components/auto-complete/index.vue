<script setup lang="ts">
import type { AutoCompleteExpose, AutoCompleteProps, AutoCompleteSlots } from './type'
import { AutoComplete } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlAutoComplete', inheritAttrs: false })

type Props = /* @vue-ignore */ AutoCompleteProps
type Slots = AutoCompleteSlots
type Expose = AutoCompleteExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(AutoComplete, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>

<script setup lang="ts">
import type { MentionsExpose, MentionsProps, MentionsSlots } from './type'
import { Mentions } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlMentions', inheritAttrs: false })

type Props = /* @vue-ignore */ MentionsProps
type Slots = MentionsSlots
type Expose = MentionsExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Mentions, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>

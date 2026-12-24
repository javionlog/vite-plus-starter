<script setup lang="ts">
import type { MentionsExpose, MentionsProps, MentionsSlots } from './type'
import { Mentions } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlMentions', inheritAttrs: false })

type Props = /* @vue-ignore */ MentionsProps
type Slots = MentionsSlots
type Expose = MentionsExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Mentions :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Mentions>
</template>

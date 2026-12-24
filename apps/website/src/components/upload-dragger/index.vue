<script setup lang="ts">
import type { UploadDraggerExpose, UploadDraggerProps, UploadDraggerSlots } from './type'
import { UploadDragger } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlUploadDragger', inheritAttrs: false })

type Props = /* @vue-ignore */ UploadDraggerProps
type Slots = UploadDraggerSlots
type Expose = UploadDraggerExpose

const props = withDefaults(defineProps<Props>(), {
  directory: undefined,
  showUploadList: undefined,
  multiple: undefined,
  supportServerRender: undefined,
  disabled: undefined,
  withCredentials: undefined,
  openFileDialogOnClick: undefined,
  capture: undefined,
  hasControlInside: undefined,
  pastable: undefined,
})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <UploadDragger :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </UploadDragger>
</template>

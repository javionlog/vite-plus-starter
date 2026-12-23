<script setup lang="ts">
import type { UploadDraggerExpose, UploadDraggerProps, UploadDraggerSlots } from './type'
import { UploadDragger } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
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
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(UploadDragger, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>

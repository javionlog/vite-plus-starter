<script setup lang="ts">
import type { UploadExpose, UploadProps, UploadSlots } from './type'
import { Upload } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlUpload', inheritAttrs: false })

type Props = UploadProps
type Slots = UploadSlots
type Expose = UploadExpose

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

const InnerControl = () => h(Upload, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>

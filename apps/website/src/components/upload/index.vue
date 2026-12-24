<script setup lang="ts">
import type { UploadExpose, UploadProps, UploadSlots } from './type'
import { Upload } from 'antdv-next'
import { mergeProps } from 'vue'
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
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Upload :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Upload>
</template>

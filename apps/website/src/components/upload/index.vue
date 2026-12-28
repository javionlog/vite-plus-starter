<script lang="ts">
import type { SlotsType } from 'vue'
import type { UploadExpose, UploadProps, UploadSlots } from './type'
import { Upload } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlUpload = defineComponent(
  (_props: UploadProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<UploadExpose>()
    expose(exposed)
    return () => h(Upload, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlUpload',
    inheritAttrs: false,
    slots: Object as SlotsType<UploadSlots>,
  },
)

export default GlUpload as typeof GlUpload & {
  new (): InstanceType<typeof GlUpload> & UploadExpose
}
</script>

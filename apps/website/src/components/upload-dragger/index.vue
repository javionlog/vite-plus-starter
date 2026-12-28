<script lang="ts">
import type { SlotsType } from 'vue'
import type { UploadDraggerExpose, UploadDraggerProps, UploadDraggerSlots } from './type'
import { UploadDragger } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlUploadDragger = defineComponent(
  (_props: UploadDraggerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<UploadDraggerExpose>()
    expose(exposed)
    return () => h(UploadDragger, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlUploadDragger',
    inheritAttrs: false,
    slots: Object as SlotsType<UploadDraggerSlots>,
  },
)

export default GlUploadDragger as typeof GlUploadDragger & {
  new (): InstanceType<typeof GlUploadDragger> & UploadDraggerExpose
}
</script>

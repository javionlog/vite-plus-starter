<script lang="ts">
import type { SlotsType } from 'vue'
import type { AlertExpose, AlertProps, AlertSlots } from './type'
import { Alert } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlAlert = defineComponent(
  (_props: AlertProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<AlertExpose>()
    expose(exposed)
    return () => h(Alert, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlAlert', inheritAttrs: false, slots: Object as SlotsType<AlertSlots> },
)

export default GlAlert as typeof GlAlert & {
  new (): InstanceType<typeof GlAlert> & AlertExpose
}
</script>

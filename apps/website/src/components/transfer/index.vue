<script lang="ts">
import type { SlotsType } from 'vue'
import type { TransferExpose, TransferProps, TransferSlots } from './type'
import { Transfer } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTransfer = defineComponent(
  (_props: TransferProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TransferExpose>()
    expose(exposed)
    return () => h(Transfer, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlTransfer',
    inheritAttrs: false,
    slots: Object as SlotsType<TransferSlots>,
  },
)

export default GlTransfer as typeof GlTransfer & {
  new (): InstanceType<typeof GlTransfer> & TransferExpose
}
</script>

<script lang="ts">
import type { SlotsType } from 'vue'
import type { QRCodeExpose, QRCodeProps, QRCodeSlots } from './type'
import { QRCode } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlQRCode = defineComponent(
  (_props: QRCodeProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<QRCodeExpose>()
    expose(exposed)
    return () => h(QRCode, { ...attrs, ref: setRef } as unknown as QRCodeProps, slots)
  },
  { name: 'GlQRCode', inheritAttrs: false, slots: Object as SlotsType<QRCodeSlots> },
)

Object.assign(GlQRCode, {
  install: (app: import('vue').App) => app.component('GlQRCode', GlQRCode),
})
export default GlQRCode as typeof GlQRCode & {
  install: (app: import('vue').App) => void
  new (): InstanceType<typeof GlQRCode> & QRCodeExpose
}
</script>

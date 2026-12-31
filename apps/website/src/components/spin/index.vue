<script lang="ts">
import type { SlotsType } from 'vue'
import type { SpinExpose, SpinProps, SpinSlots } from './type'
import { Spin } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSpin = defineComponent(
  (_props: SpinProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SpinExpose>()
    expose(exposed)
    return () => h(Spin, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlSpin', inheritAttrs: false, slots: Object as SlotsType<SpinSlots> },
)

export default Object.assign(GlSpin, {
  setDefaultIndicator: Spin.setDefaultIndicator,
  install: (Spin as typeof Spin & { install: (app: import('vue').App) => void }).install,
}) as unknown as typeof GlSpin &
  typeof Spin & {
    new (): InstanceType<typeof GlSpin> & SpinExpose
  }
</script>

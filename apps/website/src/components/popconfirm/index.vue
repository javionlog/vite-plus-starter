<script lang="ts">
import type { SlotsType } from 'vue'
import type { PopconfirmExpose, PopconfirmProps, PopconfirmSlots } from './type'
import { Popconfirm } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlPopconfirm = defineComponent(
  (_props: PopconfirmProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<PopconfirmExpose>()
    expose(exposed)
    return () => h(Popconfirm, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlPopconfirm', inheritAttrs: false, slots: Object as SlotsType<PopconfirmSlots> },
)

export default Object.assign(GlPopconfirm, {
  install: Popconfirm.install,
  _InternalPanelDoNotUseOrYouWillBeFired: Popconfirm._InternalPanelDoNotUseOrYouWillBeFired,
}) as typeof GlPopconfirm &
  typeof Popconfirm & {
    new (): InstanceType<typeof GlPopconfirm> & PopconfirmExpose
  }
</script>

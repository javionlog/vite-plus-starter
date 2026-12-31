<script lang="ts">
import type { SlotsType } from 'vue'
import type { ResultExpose, ResultProps, ResultSlots } from './type'
import { Result } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlResult = defineComponent(
  (_props: ResultProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<ResultExpose>()
    expose(exposed)
    return () => h(Result, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlResult', inheritAttrs: false, slots: Object as SlotsType<ResultSlots> },
)

export default Object.assign(GlResult, {
  PRESENTED_IMAGE_403: Result.PRESENTED_IMAGE_403,
  PRESENTED_IMAGE_404: Result.PRESENTED_IMAGE_404,
  PRESENTED_IMAGE_500: Result.PRESENTED_IMAGE_500,
  install: (Result as typeof Result & { install: (app: import('vue').App) => void }).install,
}) as unknown as typeof GlResult &
  typeof Result & {
    new (): InstanceType<typeof GlResult> & ResultExpose
  }
</script>

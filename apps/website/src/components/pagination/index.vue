<script lang="ts">
import type { SlotsType } from 'vue'
import type { PaginationExpose, PaginationProps, PaginationSlots } from './type'
import { Pagination } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlPagination = defineComponent(
  (_props: PaginationProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<PaginationExpose>()
    expose(exposed)
    return () => h(Pagination, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlPagination', inheritAttrs: false, slots: Object as SlotsType<PaginationSlots> },
)

export default GlPagination as typeof GlPagination & {
  new (): InstanceType<typeof GlPagination> & PaginationExpose
}
</script>

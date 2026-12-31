<script lang="ts">
import type { SlotsType } from 'vue'
import type { SkeletonExpose, SkeletonProps, SkeletonSlots } from './type'
import { Skeleton } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSkeleton = defineComponent(
  (_props: SkeletonProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SkeletonExpose>()
    expose(exposed)
    return () => h(Skeleton, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlSkeleton', inheritAttrs: false, slots: Object as SlotsType<SkeletonSlots> },
)

export default Object.assign(GlSkeleton, {
  Avatar: Skeleton.Avatar,
  Button: Skeleton.Button,
  Image: Skeleton.Image,
  Input: Skeleton.Input,
  Node: Skeleton.Node,
  install: (Skeleton as typeof Skeleton & { install: (app: import('vue').App) => void }).install,
}) as unknown as typeof GlSkeleton &
  typeof Skeleton & {
    new (): InstanceType<typeof GlSkeleton> & SkeletonExpose
  }
</script>

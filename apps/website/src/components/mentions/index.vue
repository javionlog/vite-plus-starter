<script lang="ts">
import type { SlotsType } from 'vue'
import type { MentionsExpose, MentionsProps, MentionsSlots } from './type'
import { Mentions } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlMentions = defineComponent(
  (_props: MentionsProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<MentionsExpose>()
    expose(exposed)
    return () => h(Mentions, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlMentions',
    inheritAttrs: false,
    slots: Object as SlotsType<MentionsSlots>,
  },
)

export default GlMentions as typeof GlMentions & {
  new (): InstanceType<typeof GlMentions> & MentionsExpose
}
</script>

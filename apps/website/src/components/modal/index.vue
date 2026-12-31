<script lang="ts">
import type { SlotsType } from 'vue'
import type { ModalExpose, ModalProps, ModalSlots } from './type'
import { Modal } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlModal = defineComponent(
  (_props: ModalProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<ModalExpose>()
    expose(exposed)
    return () => h(Modal, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlModal', inheritAttrs: false, slots: Object as SlotsType<ModalSlots> },
)

export default Object.assign(GlModal, {
  useModal: Modal.useModal,
  confirm: Modal.confirm,
  info: Modal.info,
  success: Modal.success,
  error: Modal.error,
  warning: Modal.warning,
  warn: Modal.warn,
  destroyAll: Modal.destroyAll,
  config: Modal.config,
  install: (Modal as typeof Modal & { install: (app: import('vue').App) => void }).install,
  _InternalPanelDoNotUseOrYouWillBeFired: (
    Modal as typeof Modal & {
      _InternalPanelDoNotUseOrYouWillBeFired: unknown
    }
  )._InternalPanelDoNotUseOrYouWillBeFired,
}) as typeof GlModal & typeof Modal
</script>

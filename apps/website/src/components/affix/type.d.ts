import type { AffixProps as AntAffixProps, AffixRef } from 'antdv-next'
import type { VNodeChild } from 'vue'

export type AffixProps = AntAffixProps
export type AffixSlots = { default?: () => VNodeChild }
export type AffixExpose = AffixRef

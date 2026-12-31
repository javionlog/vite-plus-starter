import type { StyleProvider } from 'antdv-next'
import type { VNodeChild } from 'vue'

export type StyleProviderProps = InstanceType<typeof StyleProvider>['$props']
export type StyleProviderSlots = { default?: () => VNodeChild }

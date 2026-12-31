import type { UniqueProvider } from 'antdv-next'
import type { VNodeChild } from 'vue'

export type UniqueProviderProps = InstanceType<typeof UniqueProvider>['$props']
export type UniqueProviderSlots = { default?: () => VNodeChild }

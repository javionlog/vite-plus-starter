import type { ConfigProvider, ConfigProviderProps as AntConfigProviderProps } from 'antdv-next'
import type { ConfigProviderSlots as AntConfigProviderSlots } from 'antdv-next/dist/config-provider/define'
import type { VNodeChild } from 'vue'

export type ConfigProviderProps = AntConfigProviderProps
export type ConfigProviderSlots = AntConfigProviderSlots & { default?: () => VNodeChild }
export type ConfigProviderContext = ReturnType<typeof ConfigProvider.useConfig>
export type GlobalConfigProps = Parameters<typeof ConfigProvider.config>[0]

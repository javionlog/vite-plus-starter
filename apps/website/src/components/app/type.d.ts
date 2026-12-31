import type { App, AppProps as AntAppProps } from 'antdv-next'
import type { VNodeChild } from 'vue'

export type AppProps = AntAppProps
export type AppSlots = { default?: () => VNodeChild }
export type AppExpose = ReturnType<typeof App.useApp>

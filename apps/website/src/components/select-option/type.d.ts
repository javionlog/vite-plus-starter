import type { SelectOption } from 'antdv-next'

export type SelectOptionProps = Parameters<typeof SelectOption>[0]
export type SelectOptionSlots = NonNullable<Parameters<typeof SelectOption>[1]['slots']>

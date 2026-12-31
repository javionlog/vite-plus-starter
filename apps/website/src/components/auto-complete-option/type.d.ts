import type { AutoCompleteOption } from 'antdv-next'

export type AutoCompleteOptionProps = Parameters<typeof AutoCompleteOption>[0]
export type AutoCompleteOptionSlots = NonNullable<Parameters<typeof AutoCompleteOption>[1]['slots']>

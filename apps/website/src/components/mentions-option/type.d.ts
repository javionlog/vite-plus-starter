import type { MentionsOption } from 'antdv-next'

export type MentionsOptionProps = Parameters<typeof MentionsOption>[0]
export type MentionsOptionSlots = NonNullable<Parameters<typeof MentionsOption>[1]['slots']>

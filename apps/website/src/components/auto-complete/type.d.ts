import type {
  AutoCompleteProps as AntAutoCompleteProps,
  AutoCompleteSlots as AntAutoCompleteSlots,
} from 'antdv-next'
import { AutoComplete } from 'antdv-next'

export type AutoCompleteProps = AntAutoCompleteProps & {}
export type AutoCompleteSlots = AntAutoCompleteSlots & {}

export type AutoCompleteExpose = {
  focus: () => void
  blur: () => void
  scrollTo: (arg: any) => void
}

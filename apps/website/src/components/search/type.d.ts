import type { ButtonProps } from '../button/type'
import type { FormExpose, FormProps } from '../form/type'

export type SearchProps<Values = Record<string, any>> = FormProps<Values> & {
  actions?: {
    search?: ButtonProps
    reset?: ButtonProps
  } | null
}

export type SearchExpose<Values = any> = FormExpose<Values>

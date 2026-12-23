import type { RateProps as AntRateProps } from 'antdv-next'

export type RateProps = AntRateProps & {}
export type RateSlots = Record<string, (...args: any[]) => any> & {}
export type RateExpose = {
  focus: () => void
  blur: () => void
}

import type {
  CascaderPanelProps as AntCascaderPanelProps,
  CascaderProps as AntCascaderProps,
} from 'antdv-next'
import type { AutoCompleteProps } from '../../../src/components/auto-complete/type'
import type { CascaderPanelProps } from '../../../src/components/cascader-panel/type'
import type { CascaderProps, CascaderSlots } from '../../../src/components/cascader/type'
import type { CheckboxExpose, CheckboxProps } from '../../../src/components/checkbox/type'
import type { ColorPickerProps } from '../../../src/components/color-picker/type'
import type { InputNumberProps } from '../../../src/components/input-number/type'
import type { InputOTPProps } from '../../../src/components/input-otp/type'
import type { InputPasswordProps } from '../../../src/components/input-password/type'
import type { InputSearchProps } from '../../../src/components/input-search/type'
import type { InputExpose, InputProps } from '../../../src/components/input/type'
import type { MentionsProps } from '../../../src/components/mentions/type'
import type { RadioExpose, RadioProps } from '../../../src/components/radio/type'
import type { RateProps } from '../../../src/components/rate/type'
import { expectTypeOf, test } from 'vite-plus/test'

type Option = { value: number; label: string; custom: string }

test('form control type exports preserve upstream contracts', () => {
  expectTypeOf<CascaderProps<Option, 'value', true>>().toEqualTypeOf<
    AntCascaderProps<Option, 'value', true>
  >()
  expectTypeOf<CascaderPanelProps<Option, 'value', false>>().toEqualTypeOf<
    AntCascaderPanelProps<Option, 'value', false>
  >()
  expectTypeOf<
    Parameters<NonNullable<CascaderSlots<Option>['optionRender']>>[0]
  >().toEqualTypeOf<Option>()
  expectTypeOf<CheckboxExpose>().toEqualTypeOf<RadioExpose>()
  expectTypeOf<InputExpose>().toHaveProperty('focus')

  // @ts-expect-error Upstream AutoCompleteProps is not generic.
  expectTypeOf<AutoCompleteProps<Option>>()
  // @ts-expect-error Upstream CheckboxProps is not generic.
  expectTypeOf<CheckboxProps<Option>>()
  // @ts-expect-error Upstream ColorPickerProps is not generic.
  expectTypeOf<ColorPickerProps<Option>>()
  // @ts-expect-error Upstream InputProps is not generic.
  expectTypeOf<InputProps<Option>>()
  // @ts-expect-error Upstream InputNumberProps is not generic.
  expectTypeOf<InputNumberProps<Option>>()
  // @ts-expect-error Upstream OTPProps is not generic.
  expectTypeOf<InputOTPProps<Option>>()
  // @ts-expect-error Upstream PasswordProps is not generic.
  expectTypeOf<InputPasswordProps<Option>>()
  // @ts-expect-error Upstream SearchProps is not generic.
  expectTypeOf<InputSearchProps<Option>>()
  // @ts-expect-error Upstream MentionsProps is not generic.
  expectTypeOf<MentionsProps<Option>>()
  // @ts-expect-error Upstream RadioProps is not generic.
  expectTypeOf<RadioProps<Option>>()
  // @ts-expect-error Upstream RateProps is not generic.
  expectTypeOf<RateProps<Option>>()
})

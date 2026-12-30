import type { FunctionalComponent } from 'vue'
import type { FormItemProps } from '../../../src/components/form/type'
import { defineComponent, h } from 'vue'
import GlInput from '../../../src/components/input/index.vue'

type Values = {
  title: string
  user: { name: string }
  rows: { label: string }[]
  custom: string
  render: string
}

const functional: FunctionalComponent<{ label: string }> = props => h('span', props.label)

export const items: FormItemProps<Values>[] = [
  { name: 'title', component: 'input' },
  { name: ['user', 'name'], component: { is: 'input' } },
  { name: ['rows', 0, 'label'], component: { is: 'checkbox' } },
  {
    name: 'custom',
    component: { is: functional, props: { label: 'Custom' }, slots: { default: () => 'slot' } },
  },
  { name: 'render', component: () => h('span', 'render') },
  { name: 'custom', component: defineComponent({ render: () => h('span', 'component') }) },
  { name: 'title', component: GlInput },
]

// Vue component props in these fixtures are checked by vue-tsc, not Oxlint's TypeScript service.
const inputProps = { disabled: true }
const checkboxProps = { checked: true }
export const inputItem: FormItemProps<Values> = {
  name: 'title',
  component: { is: 'input', props: inputProps },
}
export const checkboxItem: FormItemProps<Values> = {
  name: ['rows', 0, 'label'],
  component: { is: 'checkbox', props: checkboxProps },
}

// @ts-expect-error Every form item requires a name.
export const missingName: FormItemProps<Values> = { component: 'input' }
// @ts-expect-error Unknown top-level field.
export const invalidField: FormItemProps<Values> = { name: 'missing' }
// @ts-expect-error Nested field paths must match the model.
export const invalidPath: FormItemProps<Values> = { name: ['user', 'missing'] }
// @ts-expect-error Array paths require a numeric index.
export const invalidIndex: FormItemProps<Values> = { name: ['rows', '0', 'label'] }
// @ts-expect-error Functional components must be configured with { is: functional }.
export const invalidFunctional: FormItemProps<Values> = { name: 'custom', component: functional }
export const invalidInput: FormItemProps<Values> = {
  name: 'title',
  // @ts-expect-error Input's disabled prop is boolean.
  component: { is: 'input', props: { disabled: 'yes' } },
}
export const invalidCheckbox: FormItemProps<Values> = {
  name: 'title',
  // @ts-expect-error Checkbox's indeterminate prop is boolean.
  component: { is: 'checkbox', props: { indeterminate: 'yes' } },
}

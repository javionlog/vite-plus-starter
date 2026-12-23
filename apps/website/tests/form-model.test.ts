import { describe, expect, test, vi } from 'vite-plus/test'
import { shallowRef } from 'vue'
import {
  createControlBindingProps,
  getControlValueProp,
} from '../src/components/form/use-form-controls'

describe('form model binding', () => {
  test('uses the default value prop for unknown component names', () => {
    expect(getControlValueProp('toString')).toBe('value')
  })

  test('reads, writes, and emits updates while preserving configured listeners', () => {
    const original = { user: { name: 'Alice' }, untouched: { active: true } }
    const model = shallowRef<Record<string, any>>(original)
    const listener = vi.fn()
    const binding = createControlBindingProps({
      model,
      field: 'user.name',
      component: 'input',
      props: { 'onUpdate:value': listener },
    })
    expect(binding.value).toBe('Alice')
    for (const handler of binding['onUpdate:value'] as ((value: string) => void)[]) handler('Bob')
    expect(model.value.user.name).toBe('Bob')
    expect(original.user.name).toBe('Alice')
    expect(model.value).not.toBe(original)
    expect(model.value.user).not.toBe(original.user)
    expect(model.value.untouched).toBe(original.untouched)
    expect(listener).toHaveBeenCalledWith('Bob')
    model.value = { user: { name: 'Carol' } }
    expect(createControlBindingProps({ model, field: 'user.name', component: 'input' }).value).toBe(
      'Carol',
    )
  })

  test.each([
    ['checkbox', 'checked'],
    ['radio', 'checked'],
    ['switch', 'checked'],
    ['transfer', 'targetKeys'],
    ['upload', 'fileList'],
    ['uploadDragger', 'fileList'],
    ['select', 'value'],
  ])('binds %s through %s', (component, prop) => {
    const original = { field: 'initial' }
    const model = shallowRef<Record<string, unknown>>(original)
    const binding = createControlBindingProps({ model, field: 'field', component })
    expect(binding[prop]).toBe('initial')
    ;(binding[`onUpdate:${prop}`] as (value: unknown) => void)('updated')
    expect(model.value.field).toBe('updated')
    expect(original.field).toBe('initial')
  })

  test('handles literal dotted keys and numeric array paths', () => {
    const original = { 'a.b': 'literal', users: [{ name: 'Bob' }, { name: 'Carol' }] }
    const model = shallowRef<Record<string, any>>(original)
    const literal = createControlBindingProps({ model, field: ['a.b'], component: 'input' })
    expect(literal.value).toBe('literal')
    ;(literal['onUpdate:value'] as (value: unknown) => void)('updated')
    const nested = createControlBindingProps({
      model,
      field: ['users', 0, 'name'],
      component: 'input',
    })
    ;(nested['onUpdate:value'] as (value: unknown) => void)('Alice')
    expect(model.value).toEqual({ 'a.b': 'updated', users: [{ name: 'Alice' }, { name: 'Carol' }] })
    expect(original).toEqual({ 'a.b': 'literal', users: [{ name: 'Bob' }, { name: 'Carol' }] })
    expect(model.value.users).not.toBe(original.users)
    expect(model.value.users[0]).not.toBe(original.users[0])
    expect(model.value.users[1]).toBe(original.users[1])
  })

  test('creates missing nested objects and arrays without mutating the original', () => {
    const original = { users: null }
    const model = shallowRef<Record<string, any>>(original)
    const binding = createControlBindingProps({
      model,
      field: ['users', 0, 'name'],
      component: 'input',
    })
    ;(binding['onUpdate:value'] as (value: unknown) => void)('Alice')
    expect(model.value).toEqual({ users: [{ name: 'Alice' }] })
    expect(original).toEqual({ users: null })
  })

  test('updates the latest model when a prior control handler fires', () => {
    const model = shallowRef<Record<string, unknown>>({ field: 'first' })
    const binding = createControlBindingProps({ model, field: 'field', component: 'input' })
    model.value = { field: 'second', other: true }
    ;(binding['onUpdate:value'] as (value: unknown) => void)('third')
    expect(model.value).toEqual({ field: 'third', other: true })
  })

  test('does not bind missing models, names, custom components, or unsafe paths', () => {
    const props = { placeholder: 'example' }
    const model = shallowRef<Record<string, unknown> | undefined>({})
    expect(
      createControlBindingProps({
        model: shallowRef(undefined),
        field: 'x',
        component: 'input',
        props,
      }),
    ).toBe(props)
    expect(createControlBindingProps({ model, field: undefined, component: 'input', props })).toBe(
      props,
    )
    expect(createControlBindingProps({ model, field: 'x', component: undefined, props })).toBe(
      props,
    )
    expect(
      createControlBindingProps({ model, field: '__proto__.polluted', component: 'input', props }),
    ).toBe(props)
  })
})

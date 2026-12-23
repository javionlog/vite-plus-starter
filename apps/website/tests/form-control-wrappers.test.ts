import type { Component } from 'vue'
import { describe, expect, test, vi } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlAutoComplete from '../src/components/auto-complete/index.vue'
import GlCascaderPanel from '../src/components/cascader-panel/index.vue'
import GlCascader from '../src/components/cascader/index.vue'
import GlInputNumber from '../src/components/input-number/index.vue'
import GlInputOTP from '../src/components/input-otp/index.vue'
import GlInputPassword from '../src/components/input-password/index.vue'
import GlInputSearch from '../src/components/input-search/index.vue'
import GlMentions from '../src/components/mentions/index.vue'
import GlSelect from '../src/components/select/index.vue'
import GlTextArea from '../src/components/text-area/index.vue'
import GlTreeSelect from '../src/components/tree-select/index.vue'

vi.mock('antdv-next', async () => {
  const { defineComponent, h, onServerPrefetch } = await import('vue')
  const control = (name: string) =>
    defineComponent({
      name,
      inheritAttrs: false,
      props: ['value'],
      emits: ['update:value'],
      setup(props, { attrs, slots, emit }) {
        onServerPrefetch(() => emit('update:value', 'changed'))
        return () =>
          h('div', { ...attrs, 'data-control': name, 'data-value': props.value }, [
            slots.optionRender?.({ label: 'scoped' }),
            slots.arraySlot?.(['first', 'second']),
            slots.vnodeSlot?.(h('strong', 'upstream vnode')),
            slots.multiSlot?.('first', 42, ['third']),
          ])
      },
    })
  return Object.fromEntries(
    [
      'AutoComplete',
      'Cascader',
      'CascaderPanel',
      'InputNumber',
      'InputOTP',
      'InputPassword',
      'InputSearch',
      'Mentions',
      'Select',
      'TextArea',
      'TreeSelect',
    ].map(name => [name, control(name)]),
  )
})

const wrappers: [string, Component][] = [
  ['AutoComplete', GlAutoComplete],
  ['Cascader', GlCascader],
  ['CascaderPanel', GlCascaderPanel],
  ['InputNumber', GlInputNumber],
  ['InputOTP', GlInputOTP],
  ['InputPassword', GlInputPassword],
  ['InputSearch', GlInputSearch],
  ['Mentions', GlMentions],
  ['Select', GlSelect],
  ['TextArea', GlTextArea],
  ['TreeSelect', GlTreeSelect],
]

describe('form control wrappers', () => {
  test.each(wrappers)(
    '%s forwards attributes, listeners and scoped slots',
    async (name, wrapper) => {
      const listener = vi.fn()
      const html = await renderToString(
        createSSRApp({
          render: () =>
            h(
              wrapper,
              {
                value: 'value',
                'data-extra': 'extra',
                'onUpdate:value': listener,
              },
              { optionRender: (scope: { label: string }) => h('span', scope.label) },
            ),
        }),
      )

      expect(html).toContain(`data-control="${name}"`)
      expect(html).toContain('data-value="value"')
      expect(html).toContain('data-extra="extra"')
      expect(html).toContain('<span>scoped</span>')
      expect(listener).toHaveBeenCalledExactlyOnceWith('changed')
    },
  )

  test.each(wrappers)(
    '%s preserves non-object and multiple slot arguments',
    async (_name, wrapper) => {
      const arraySlot = vi.fn((value: string[]) => h('span', value.join('|')))
      const vnodeSlot = vi.fn((value: ReturnType<typeof h>) => value)
      const multiSlot = vi.fn((first: string, second: number, third: string[]) =>
        h('span', `${first}|${second}|${third.join('|')}`),
      )
      const html = await renderToString(
        createSSRApp({
          render: () => h(wrapper, {}, { arraySlot, vnodeSlot, multiSlot }),
        }),
      )

      expect(arraySlot).toHaveBeenCalledExactlyOnceWith(['first', 'second'])
      expect(vnodeSlot).toHaveBeenCalledOnce()
      expect(vnodeSlot.mock.calls[0]![0]).toMatchObject({
        type: 'strong',
        children: 'upstream vnode',
      })
      expect(multiSlot).toHaveBeenCalledExactlyOnceWith('first', 42, ['third'])
      expect(html).toContain('<span>first|second</span>')
      expect(html).toContain('<strong>upstream vnode</strong>')
      expect(html).toContain('<span>first|42|third</span>')
    },
  )
})

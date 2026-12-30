import { describe, expect, test, vi } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlSearch from '../../../src/components/search/index.vue'

vi.mock('antdv-next', async importOriginal => {
  const original = await importOriginal<typeof import('antdv-next')>()
  const { defineComponent, h } = await import('vue')
  return {
    ...original,
    DatePicker: defineComponent({
      setup(_props, { slots }) {
        return () => h('div', slots.renderExtraFooter?.('date'))
      },
    }),
  }
})

describe('search picker slots', () => {
  test('forwards a configured footer and its mode through the form and picker', async () => {
    const footer = vi.fn((mode: string) => mode)
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            model: { birthday: '' },
            items: [
              {
                name: 'birthday',
                component: { is: 'datePicker', props: {}, slots: { renderExtraFooter: footer } },
              },
            ],
          }),
      }),
    )

    expect(html).toContain('date')
    expect(footer).toHaveBeenCalledExactlyOnceWith('date')
  })
})

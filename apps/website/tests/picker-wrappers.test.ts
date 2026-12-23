import { describe, expect, test, vi } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlDateMonthPicker from '../src/components/date-month-picker/index.vue'
import GlDatePicker from '../src/components/date-picker/index.vue'
import GlDateQuarterPicker from '../src/components/date-quarter-picker/index.vue'
import GlDateRangePicker from '../src/components/date-range-picker/index.vue'
import GlDateWeekPicker from '../src/components/date-week-picker/index.vue'
import GlDateYearPicker from '../src/components/date-year-picker/index.vue'
import GlTimePicker from '../src/components/time-picker/index.vue'
import GlTimeRangePicker from '../src/components/time-range-picker/index.vue'

vi.mock('antdv-next', async () => {
  const { defineComponent, h, onServerPrefetch } = await import('vue')
  const picker = (name: string) =>
    defineComponent({
      name,
      inheritAttrs: false,
      props: { value: String },
      emits: ['update:value'],
      setup(props, { attrs, slots, emit }) {
        onServerPrefetch(() => emit('update:value', 'updated'))
        return () =>
          h('div', { ...attrs, 'data-value': props.value, 'data-picker': name }, [
            slots.cellRender?.({ current: 'current', info: 'info' }),
            slots.renderExtraFooter?.('month'),
          ])
      },
    })
  return {
    DateMonthPicker: picker('DateMonthPicker'),
    DatePicker: picker('DatePicker'),
    DateQuarterPicker: picker('DateQuarterPicker'),
    DateRangePicker: picker('DateRangePicker'),
    DateWeekPicker: picker('DateWeekPicker'),
    DateYearPicker: picker('DateYearPicker'),
    TimePicker: picker('TimePicker'),
    TimeRangePicker: picker('TimeRangePicker'),
  }
})

describe('picker wrappers', () => {
  test.each([
    ['DateMonthPicker', GlDateMonthPicker],
    ['DatePicker', GlDatePicker],
    ['DateQuarterPicker', GlDateQuarterPicker],
    ['DateRangePicker', GlDateRangePicker],
    ['DateWeekPicker', GlDateWeekPicker],
    ['DateYearPicker', GlDateYearPicker],
    ['TimePicker', GlTimePicker],
    ['TimeRangePicker', GlTimeRangePicker],
  ])('%s forwards attrs, scoped slots and events', async (name, component) => {
    const cellRender = vi.fn(() => [])
    const renderExtraFooter = vi.fn(() => [])
    const onUpdate = vi.fn()
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(
            component,
            { value: 'initial', 'data-test': 'forwarded', 'onUpdate:value': onUpdate },
            { cellRender, renderExtraFooter },
          ),
      }),
    )

    expect(html).toContain(`data-picker="${name}"`)
    expect(html).toContain('data-value="initial"')
    expect(html).toContain('data-test="forwarded"')
    expect(cellRender).toHaveBeenCalledWith({ current: 'current', info: 'info' })
    expect(renderExtraFooter).toHaveBeenCalledWith('month')
    expect(onUpdate).toHaveBeenCalledOnce()
    expect(onUpdate).toHaveBeenCalledWith('updated')
  })
})

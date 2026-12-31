import {
  AutoCompleteOption,
  MentionsOption,
  SelectOptGroup,
  SelectOption,
  TabPane,
} from 'antdv-next'
import { describe, expect, test } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlAutoCompleteOption from '../../../src/components/auto-complete-option/index.vue'
import GlMentionsOption from '../../../src/components/mentions-option/index.vue'
import GlRadioButton from '../../../src/components/radio-button/index.vue'
import GlSelectOptGroup from '../../../src/components/select-opt-group/index.vue'
import GlSelectOption from '../../../src/components/select-option/index.vue'
import GlTabPane from '../../../src/components/tab-pane/index.vue'
import GlTabs from '../../../src/components/tabs/index.vue'

describe('additional wrappers with antdv-next', () => {
  test('preserves declarative component identity and upstream markers', () => {
    expect(GlAutoCompleteOption).toBe(AutoCompleteOption)
    expect(GlMentionsOption).toBe(MentionsOption)
    expect(GlSelectOption).toBe(SelectOption)
    expect(GlSelectOptGroup).toBe(SelectOptGroup)
    expect(GlTabPane).toBe(TabPane)
    expect(Reflect.get(GlSelectOption, 'isSelectOption')).toBe(true)
    expect(Reflect.get(GlSelectOptGroup, 'isSelectOptGroup')).toBe(true)
  })

  test('renders declarative tabs', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(
            GlTabs,
            { defaultActiveKey: 'first' },
            {
              default: () => [
                h(
                  GlTabPane,
                  { key: 'first', tab: 'First tab' },
                  { default: () => 'First content' },
                ),
              ],
            },
          ),
      }),
    )
    expect(html).toContain('First tab')
    expect(html).toContain('First content')
  })

  test('renders radio button slots', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () => h(GlRadioButton, { value: 'a', checked: true }, { default: () => 'Choice' }),
      }),
    )
    expect(html).toContain('Choice')
    expect(html).toContain('ant-radio-button')
  })
})

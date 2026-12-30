import type { Component } from 'vue'
import { describe, expect, test } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlAutoComplete from '../../../src/components/auto-complete/index.vue'
import GlCascaderPanel from '../../../src/components/cascader-panel/index.vue'
import GlCascader from '../../../src/components/cascader/index.vue'
import GlInputNumber from '../../../src/components/input-number/index.vue'
import GlInputOTP from '../../../src/components/input-otp/index.vue'
import GlInputPassword from '../../../src/components/input-password/index.vue'
import GlInputSearch from '../../../src/components/input-search/index.vue'
import GlMentions from '../../../src/components/mentions/index.vue'
import GlSelect from '../../../src/components/select/index.vue'
import GlTextArea from '../../../src/components/text-area/index.vue'
import GlTreeSelect from '../../../src/components/tree-select/index.vue'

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

describe('real form control wrappers', () => {
  test.each(wrappers)('%s renders the upstream control', async (_name, wrapper) => {
    const html = await renderToString(
      createSSRApp({
        render: () => h(wrapper, { 'data-wrapper-test': 'present' }),
      }),
    )
    expect(html).toContain('data-wrapper-test="present"')
    expect(html).toContain('ant-')
  })
})

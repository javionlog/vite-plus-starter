import { describe, expect, test } from 'vite-plus/test'
import GlCheckboxGroup from '../src/components/checkbox-group/index.vue'
import GlCheckbox from '../src/components/checkbox/index.vue'
import GlInputPassword from '../src/components/input-password/index.vue'
import GlInputSearch from '../src/components/input-search/index.vue'
import GlInput from '../src/components/input/index.vue'
import GlRadioGroup from '../src/components/radio-group/index.vue'
import GlRadio from '../src/components/radio/index.vue'
import GlSlider from '../src/components/slider/index.vue'
import GlSwitch from '../src/components/switch/index.vue'
import GlTransfer from '../src/components/transfer/index.vue'
import GlUpload from '../src/components/upload/index.vue'

describe('wrapper boolean defaults', () => {
  test.each([
    GlCheckbox,
    GlCheckboxGroup,
    GlInput,
    GlInputPassword,
    GlInputSearch,
    GlRadio,
    GlRadioGroup,
    GlSlider,
    GlSwitch,
    GlTransfer,
    GlUpload,
  ])('preserves upstream defaults for $name', component => {
    const props = (
      component as unknown as { props: Record<string, { type: unknown; default?: unknown }> }
    ).props
    const booleanProps = Object.entries(props).filter(([, prop]) =>
      Array.isArray(prop.type) ? prop.type.includes(Boolean) : prop.type === Boolean,
    )

    expect(booleanProps.length).toBeGreaterThan(0)
    for (const [name, prop] of booleanProps) {
      expect(Object.hasOwn(prop, 'default'), name).toBe(true)
      expect(prop.default, name).toBeUndefined()
    }
  })
})

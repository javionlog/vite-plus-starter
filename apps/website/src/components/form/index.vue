<script setup lang="ts">
import type { FormProps as AntFormProps } from 'antdv-next'
import type { FormExpose, FormProps } from './type'
import { computed, mergeProps } from 'vue'
import { forwardRef } from '@/utils'
import GlGridItem from '../grid-item/index.vue'
import GlGrid from '../grid/index.vue'
import { components } from './components'
import { useFormControls } from './use-form-controls'

defineOptions({
  name: 'GlForm',
  inheritAttrs: false,
})

type Props = FormProps
type Expose = FormExpose

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  colon: undefined,
  labelWrap: undefined,
  disabled: undefined,
  scrollToFirstError: undefined,
  requiredMark: undefined,
  validateTrigger: undefined,
  preserve: undefined,
  clearOnDestroy: undefined,
  validateOnRuleChange: undefined,
})

const model = defineModel<AntFormProps['model']>()
const {
  isComponentConfig,
  getItemControlProps,
  getFormItemProps,
  getGridItemProps,
  FormControlRenderer,
} = useFormControls(model)

const formProps = computed(() => {
  const { items: _, grid: _grid, ...rest } = props
  return rest
})

const { exposed, setRef } = forwardRef<Expose>()

defineExpose<Expose>(exposed)
</script>

<template>
  <AForm :ref="setRef" v-bind="mergeProps($attrs, formProps)" :model="model">
    <GlGrid v-bind="{ collapsed: false, ...grid }" v-slot="{ getItemProps }" class="gl-form-grid">
      <GlGridItem
        v-for="(item, index) in items"
        :key="index"
        v-bind="getGridItemProps(item.gridItem, getItemProps)"
      >
        <AFormItem v-bind="getFormItemProps(item)">
          <component
            :is="components[item.component.is]"
            v-if="isComponentConfig(item.component)"
            v-bind="getItemControlProps(item)"
          />
          <FormControlRenderer v-else-if="typeof item.component === 'function'" :item="item" />
          <component
            :is="typeof item.component === 'string' ? components[item.component] : item.component"
            v-else-if="item.component"
            v-bind="getItemControlProps(item)"
          />
        </AFormItem>
      </GlGridItem>
    </GlGrid>
    <slot />
  </AForm>
</template>

<style lang="scss" scoped>
.gl-form-grid {
  flex: 1 1 100%;
  min-width: 0;
}

:deep(.ant-form-item-control) {
  max-width: 100%;

  .ant-picker {
    width: 100%;
  }
}
</style>

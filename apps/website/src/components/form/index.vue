<script setup lang="ts">
import type { FormItemProps as AntFormItemProps, FormProps as AntFormProps } from 'antdv-next'
import type { FormExpose, FormItemProps, FormProps } from './type'
import { computed, mergeProps } from 'vue'
import { forwardRef } from '@/utils'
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
const { isComponentConfig, getItemControlProps, FormControlRenderer } = useFormControls(model)

const formProps = computed(() => {
  const { items: _, ...rest } = props
  return rest
})

function formItemProps({ component: _, ...item }: FormItemProps): AntFormItemProps {
  return item
}

const { exposed, setRef } = forwardRef<Expose>()

defineExpose<Expose>(exposed)
</script>

<template>
  <AForm :ref="setRef" v-bind="mergeProps($attrs, formProps)" :model="model">
    <AFormItem v-for="(item, index) in items" :key="index" v-bind="formItemProps(item)">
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
  </AForm>
</template>

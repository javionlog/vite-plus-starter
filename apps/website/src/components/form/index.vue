<script setup lang="ts">
import type { FormExpose, FormProps } from './type'
import { computed, mergeProps, toRaw, toRef } from 'vue'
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

const {
  isComponentConfig,
  getItemControlProps,
  getFormItemProps,
  getGridItems,
  ConfigControl,
  RenderControl,
} = useFormControls(toRef(props, 'model'))

const formProps = computed(() => {
  const { items: _, grid: _grid, ...rest } = props
  return rest
})

const { exposed, setRef } = forwardRef<Expose>()

defineExpose<Expose>(exposed)
</script>

<template>
  <AForm :ref="setRef" v-bind="mergeProps($attrs, formProps)" :model="model">
    <GlGrid v-bind="{ collapsed: false, ...grid }" v-slot="{ getItemsProps }" class="gl-form-grid">
      <GlGridItem
        v-for="{ item, gridItemProps } in getGridItems(items, getItemsProps)"
        :key="Array.isArray(item.name) ? JSON.stringify(item.name) : item.name"
        v-bind="gridItemProps"
      >
        <AFormItem v-bind="getFormItemProps(item)">
          <ConfigControl v-if="isComponentConfig(item.component)" :item="item" />
          <RenderControl v-else-if="typeof item.component === 'function'" :item="item" />
          <component
            :is="
              typeof item.component === 'string'
                ? components[item.component]
                : toRaw(item.component)
            "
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

:deep(.#{$prefix}form-item-horizontal > .#{$prefix}form-item-row > .#{$prefix}form-item-label) {
  flex: 0 0 100px;
  max-width: 100px;
  padding: 0;
  text-align: end;
}

:deep(
  .#{$prefix}form-item-horizontal > .#{$prefix}form-item-row > .#{$prefix}form-item-label-left
) {
  text-align: start;
}

:deep(
  .#{$prefix}form-item-horizontal
    > .#{$prefix}form-item-row
    > .#{$prefix}form-item-label
    > label::after
) {
  visibility: visible;
}

:deep(.#{$prefix}form-item-horizontal > .#{$prefix}form-item-row > .#{$prefix}form-item-control) {
  flex: 1 1 0;
  min-width: 0;
}

:deep(.#{$prefix}form-item-control) {
  max-width: 100%;

  .#{$prefix}picker {
    width: 100%;
  }
}
</style>

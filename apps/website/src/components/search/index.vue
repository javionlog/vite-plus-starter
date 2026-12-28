<script setup lang="ts">
import type { FormProps as AntFormProps } from 'antdv-next'
import type { ScreenSizeKey } from '@/constants'
import type { SearchExpose, SearchProps } from './type'
import { DownOutlined, ReloadOutlined, SearchOutlined, UpOutlined } from '@antdv-next/icons'
import { Divider, FormItem } from 'antdv-next'
import { computed, ref, useAttrs, useTemplateRef } from 'vue'
import { useScreen } from '@/composables'
import { forwardRef } from '@/utils'
import GlButton from '../button/index.vue'
import GlForm from '../form/index.vue'

defineOptions({ name: 'GlSearch', inheritAttrs: false })

type Props = SearchProps
type Expose = SearchExpose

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
const attrs = useAttrs()
const container = useTemplateRef<HTMLElement>('container')
const { breakpoint } = useScreen(container)
const collapsed = ref(true)
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const defaultColumns: Record<ScreenSizeKey, number> = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 5,
  '2xl': 6,
}

const column = computed(() => {
  if (props.grid?.columns === undefined) return defaultColumns[breakpoint.value]
  if (typeof props.grid.columns === 'object') return props.grid.columns[breakpoint.value]
  return props.grid.columns
})

const collapseVisible = computed(() => {
  let usedColumns = 0
  for (const item of props.items) {
    const span = Math.max(1, Math.min(item.gridItem?.column?.span ?? 1, column.value))
    const offset = Math.max(0, Math.min(item.gridItem?.column?.offset ?? 0, column.value - span))
    usedColumns += span + offset
  }
  return usedColumns > (props.grid?.maxRows ?? 1) * column.value
})

const formProps = computed(() => {
  const { actions: _actions, grid: _grid, ...rest } = props
  return rest
})

const searchProps = computed(() => {
  return {
    ...props.actions?.search,
    disabled: props.items.some(item => {
      if (!item.required || item.name === null || item.name === undefined) return false
      const path = Array.isArray(item.name)
        ? item.name
        : typeof item.name === 'string'
          ? item.name.split('.')
          : [item.name]
      if (!path.length) return false
      const value = path.reduce<unknown>(
        (parent, key) =>
          parent !== null && typeof parent === 'object'
            ? (parent as Record<string | number, unknown>)[key]
            : undefined,
        model.value,
      )
      return (
        value === null ||
        value === undefined ||
        (typeof value === 'string' && value.trim() === '') ||
        (Array.isArray(value) && value.length === 0)
      )
    }),
  }
})

const getFormAttrs = () => {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
}
</script>

<template>
  <div :class="['gl-search', $attrs.class]" :style="$attrs.style">
    <div ref="container">
      <GlForm
        :ref="setRef"
        v-model="model"
        v-bind="{ ...getFormAttrs(), ...formProps }"
        :grid="{ ...grid, collapsed, columns: column }"
        class="gl-search-form"
      >
        <component
          :is="layout === 'vertical' ? FormItem : 'div'"
          class="gl-search-actions-item"
          v-bind="
            layout === 'vertical' && items.some(item => item.label && !item.hidden)
              ? { label: '\u00a0' }
              : {}
          "
        >
          <div class="gl-search-actions">
            <GlButton html-type="submit" type="primary" aria-label="Search" v-bind="searchProps">
              <template v-if="column === 1 && !searchProps.icon" #icon><SearchOutlined /></template>
              <template v-if="column > 1">Search</template>
            </GlButton>
            <GlButton html-type="reset" aria-label="Reset" v-bind="actions?.reset">
              <template v-if="column === 1 && !actions?.reset?.icon" #icon
                ><ReloadOutlined
              /></template>
              <template v-if="column > 1">Reset</template>
            </GlButton>
          </div>
        </component>
      </GlForm>
    </div>
    <Divider v-if="collapseVisible" class="gl-search-divider">
      <GlButton
        type="text"
        size="small"
        :aria-expanded="!collapsed"
        :aria-label="collapsed ? 'Expand' : 'Collapse'"
        @click="collapsed = !collapsed"
      >
        <DownOutlined v-if="collapsed" />
        <UpOutlined v-else />
      </GlButton>
    </Divider>
  </div>
</template>

<style scoped>
:deep(.gl-search-form) {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

:deep(.ant-form-item) {
  margin: 0;
}

.gl-search-actions {
  display: flex;
  flex: none;
  gap: 16px;
}

.gl-search-actions-item {
  flex: none;
}

.gl-search-actions-item :deep(.ant-form-item-label) {
  visibility: hidden;
}

.gl-search-divider {
  margin: 8px 0 0;
}
</style>

import type { FormItemProps, FormProps } from 'antdv-next'
import type { Component, PropType, Ref, VNode } from 'vue'
import type { GridItemProps } from '../grid-item/type'
import type { ComponentConfig, FormItemProps as GlFormItemProps } from './type'
import { cloneVNode, defineComponent, h, isVNode, mergeProps } from 'vue'
import { components } from './components'

function isComponentConfig(component: GlFormItemProps['component']): component is ComponentConfig {
  return (
    typeof component === 'object' &&
    component !== null &&
    !isVNode(component) &&
    !('render' in component || 'setup' in component || 'template' in component) &&
    'is' in component &&
    typeof component.is === 'string' &&
    Object.hasOwn(components, component.is)
  )
}

export const useFormControls = (model: Readonly<Ref<FormProps['model']>>) => {
  const generatedKeys = new WeakMap<object, number>()
  let generatedKey = 0

  function getKeyedItems(items: GlFormItemProps[] | undefined) {
    if (!items?.length) return []
    const names = items.map(item => {
      if (item.name === null || item.name === undefined) return undefined
      const path = Array.isArray(item.name)
        ? item.name
        : typeof item.name === 'string'
          ? item.name.split('.')
          : [item.name]
      return JSON.stringify(path)
    })
    const usedNames = new Set<string>()
    return items.map((item, index) => {
      const name = names[index]
      let key: string
      if (name !== undefined && !usedNames.has(name)) {
        key = `name:${name}`
        usedNames.add(name)
      } else {
        let generated = generatedKeys.get(item)
        if (generated === undefined) {
          generated = generatedKey++
          generatedKeys.set(item, generated)
        }
        key = `generated:${generated}`
      }
      return { item, key }
    })
  }

  function getFormItemProps({
    component: _component,
    gridItem: _gridItem,
    ...item
  }: GlFormItemProps): FormItemProps {
    return item
  }

  function getGridItemProps(
    item: GridItemProps | undefined,
    getItemProps: (item: GridItemProps) => GridItemProps,
  ) {
    const layout = getItemProps(item ?? {})
    return { ...layout, ...item, hidden: layout.hidden || item?.hidden }
  }

  function getItemControlProps(item: GlFormItemProps) {
    const component = item.component
    const config = isComponentConfig(component) ? component : undefined
    const name = typeof component === 'string' ? component : config?.is
    return createControlBindingProps({
      model,
      field: item.name,
      component: name,
      props: config?.props as Record<string, unknown> | undefined,
    })
  }

  const ConfigControl = defineComponent({
    inheritAttrs: false,
    props: {
      item: { type: Object as PropType<GlFormItemProps>, required: true },
    },
    setup(props, { attrs }) {
      return () => {
        const config = props.item.component
        if (!isComponentConfig(config)) return null
        return h(
          components[config.is] as Component,
          mergeProps(attrs, getItemControlProps(props.item)),
          config.slots,
        )
      }
    },
  })

  const RenderControl = defineComponent({
    inheritAttrs: false,
    props: {
      item: { type: Object as PropType<GlFormItemProps>, required: true },
    },
    setup(props, { attrs }) {
      return () => {
        const render = props.item.component as () => VNode
        const vnode = render()
        if (!isVNode(vnode)) return vnode

        const name = (Object.keys(components) as (keyof typeof components)[]).find(
          key => components[key] === vnode.type,
        )
        if (!name) return cloneVNode(vnode, attrs)

        const binding = createControlBindingProps({
          model,
          field: props.item.name,
          component: name,
        })
        return cloneVNode(vnode, mergeProps(attrs, binding))
      }
    },
  })

  return {
    isComponentConfig,
    getItemControlProps,
    getFormItemProps,
    getGridItemProps,
    getKeyedItems,
    ConfigControl,
    RenderControl,
  }
}

export function createControlBindingProps({
  model,
  field,
  component,
  props,
}: {
  model: Readonly<Ref<FormProps['model']>>
  field: FormItemProps['name']
  component: string | undefined
  props?: Record<string, unknown>
}) {
  const path = Array.isArray(field)
    ? [...field]
    : typeof field === 'string'
      ? field.split('.')
      : field === null || field === undefined
        ? []
        : [field]
  const currentModel = model.value

  if (
    !component ||
    !currentModel ||
    !path.length ||
    path.some(key => key === '__proto__' || key === 'constructor' || key === 'prototype')
  ) {
    return props ?? {}
  }

  const valueProp = getControlValueProp(component)
  const value = path.reduce<unknown>(
    (parent, key) =>
      parent !== null && parent !== undefined && typeof parent === 'object'
        ? (parent as Record<string | number, unknown>)[key]
        : undefined,
    currentModel,
  )

  return mergeProps(props ?? {}, {
    [valueProp]: value,
    [`onUpdate:${valueProp}`]: (nextValue: unknown) => {
      const activeModel = model.value
      if (!activeModel) return
      let parent: Record<string | number, any> = activeModel
      for (let index = 0; index < path.length - 1; index++) {
        const key = path[index]!
        const value = parent[key]
        if (value === null || typeof value !== 'object') {
          parent[key] = typeof path[index + 1] === 'number' ? [] : {}
        }
        parent = parent[key]
      }
      parent[path[path.length - 1]!] = nextValue
    },
  })
}

const controlValueProps: Record<string, string> = {
  checkbox: 'checked',
  radio: 'checked',
  switch: 'checked',
  upload: 'fileList',
  uploadDragger: 'fileList',
  transfer: 'targetKeys',
}

export function getControlValueProp(component: string) {
  return Object.hasOwn(controlValueProps, component) ? controlValueProps[component]! : 'value'
}

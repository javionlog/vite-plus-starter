import type { FormItemProps, FormProps } from 'antdv-next'
import type { Component, PropType, Ref, VNode } from 'vue'
import type { GridItemProps } from '../grid-item/type'
import type { ComponentConfig, FormItemProps as GlFormItemProps } from './type'
import { cloneVNode, defineComponent, h, isVNode, mergeProps, toRaw } from 'vue'
import { forwardRef } from '@/utils'
import { components } from './components'

function isComponentConfig(component: GlFormItemProps['component']): component is ComponentConfig {
  return (
    typeof component === 'object' &&
    component !== null &&
    !isVNode(component) &&
    !('render' in component || 'setup' in component || 'template' in component) &&
    'is' in component &&
    ((typeof component.is === 'string' && Object.hasOwn(components, component.is)) ||
      typeof component.is === 'function')
  )
}

function getRegisteredName(component: unknown) {
  const raw = component && typeof component === 'object' ? toRaw(component) : component
  return (Object.keys(components) as (keyof typeof components)[]).find(
    key => components[key] === raw,
  )
}

function forwardControlRef() {
  const forwarded = forwardRef<Record<string, unknown>>()
  let element: Element | null = null
  const setRef = (instance: Parameters<typeof forwarded.setRef>[0]) => {
    element = instance && !('$' in instance) ? instance : null
    forwarded.setRef(instance)
  }
  const exposed = new Proxy(forwarded.exposed, {
    get(target, key, receiver) {
      if (element && !(typeof key === 'string' && key.startsWith('$')) && key in element) {
        const value: unknown = Reflect.get(element, key, element)
        return typeof value === 'function' ? value.bind(element) : value
      }
      return Reflect.get(target, key, receiver)
    },
    has(target, key) {
      return (
        Reflect.has(target, key) ||
        (!!element && !(typeof key === 'string' && key.startsWith('$')) && key in element)
      )
    },
  })
  return { exposed, setRef }
}

export const useFormControls = (model: Readonly<Ref<FormProps['model']>>) => {
  function getFormItemProps({
    component: _component,
    gridItem: _gridItem,
    ...item
  }: GlFormItemProps): FormItemProps {
    return item
  }

  function getGridItems(
    items: GlFormItemProps[],
    getItemsProps: (items: GridItemProps[]) => GridItemProps[],
  ) {
    const layouts = getItemsProps(
      items.map(item => ({
        ...item.gridItem,
        hidden: item.hidden || item.gridItem?.hidden,
      })),
    )
    return items.map((item, index) => ({
      item,
      gridItemProps: {
        ...layouts[index],
        ...item.gridItem,
        hidden: item.hidden || item.gridItem?.hidden || layouts[index]?.hidden,
      },
    }))
  }

  function getItemControlProps(item: GlFormItemProps) {
    const component = item.component
    const config = isComponentConfig(component) ? component : undefined
    const selected = config ? config.is : component
    const name = typeof selected === 'string' ? selected : getRegisteredName(selected)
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
    setup(props, { attrs, expose }) {
      const { exposed, setRef } = forwardControlRef()
      // Keep the merged ref shape stable so Vue clears a removed user ref.
      const emptyRef = () => {}
      expose(exposed)
      return () => {
        const config = props.item.component
        if (!isComponentConfig(config)) return null
        const controlProps = mergeProps(attrs, getItemControlProps(props.item))
        return cloneVNode(
          h(
            (typeof config.is === 'string' ? components[config.is] : config.is) as Component,
            { ...controlProps, ref: controlProps.ref ?? emptyRef },
            config.slots,
          ),
          { ref: setRef },
          true,
        )
      }
    },
  })

  const RenderControl = defineComponent({
    inheritAttrs: false,
    props: {
      item: { type: Object as PropType<GlFormItemProps>, required: true },
    },
    setup(props, { attrs, expose }) {
      const { exposed, setRef } = forwardControlRef()
      expose(exposed)
      return () => {
        const render = props.item.component as () => VNode
        const vnode = render()
        if (!isVNode(vnode)) return vnode

        const name = getRegisteredName(vnode.type)
        if (!name) return cloneVNode(vnode, mergeProps(attrs, { ref: setRef }), true)

        const binding = createControlBindingProps({
          model,
          field: props.item.name,
          component: name,
        })
        return cloneVNode(vnode, mergeProps(attrs, binding, { ref: setRef }), true)
      }
    },
  })

  return {
    isComponentConfig,
    getItemControlProps,
    getFormItemProps,
    getGridItems,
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

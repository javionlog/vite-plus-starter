import type {
  FormInstance,
  FormItemProps as AntFormItemProps,
  FormProps as AntFormProps,
} from 'antdv-next'
import type { Component, VNode } from 'vue'
import type { GridItemProps } from '../grid-item/type'
import type { GridProps } from '../grid/type'
import type { components } from './components'

type FormComponent = (Component & { is?: never; shapeFlag?: never }) | (() => VNode)

export type ComponentConfig = {
  [K in keyof typeof components]: {
    is: K
    props?: InstanceType<(typeof components)[K]>['$props']
  }
}[keyof typeof components]

export type FormItemProps<Values = any> = AntFormItemProps<Values> & {
  component?: keyof typeof components | ComponentConfig | FormComponent
  gridItem?: GridItemProps
}

export type FormProps<Values = Record<string, any>> = Omit<AntFormProps<Values>, 'model'> & {
  items?: FormItemProps<Values>[]
  grid?: GridProps
}

export type FormExpose<Values = any> = FormInstance<Values>

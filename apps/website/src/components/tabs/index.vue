<script setup lang="ts">
import { mergeProps } from "vue";

import type { TabsProps, TabsSlots, TabsRef } from "antdv-next";
import type { ComponentPublicInstance } from "vue";

defineOptions({
  name: "GlTabs",
  inheritAttrs: false,
});

type Props = TabsProps & {};
type Slots = TabsSlots & {};
type InstanceRef = TabsRef & {};

const props = withDefaults(defineProps<Props>(), {});

const slots = defineSlots<Slots>();

const exposed = {} as InstanceRef;

const instanceRef = (instance: Element | ComponentPublicInstance | null) => {
  // 子组件实例更新或卸载时，清除旧实例暴露的属性。
  for (const key of Object.keys(exposed)) {
    Reflect.deleteProperty(exposed, key);
  }
  // 函数式 ref 也可能收到 DOM 元素或 null，只处理组件实例。
  if (!instance || !("$" in instance)) {
    return;
  }
  // 通过 getter 动态转发属性，确保读取到最新值。
  for (const key of Object.keys(instance)) {
    Object.defineProperty(exposed, key, {
      configurable: true,
      enumerable: true,
      get() {
        const value: unknown = instance[key as keyof ComponentPublicInstance];
        return typeof value === "function" ? value.bind(instance) : value;
      },
    });
  }
};

defineExpose<InstanceRef>(exposed);
</script>

<template>
  <ATabs :ref="instanceRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </ATabs>
</template>

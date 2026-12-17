<script setup lang="ts">
import { mergeProps } from "vue";
import { forwardComponentRef } from "@/utils/forward-component-ref";

import type { TabsProps, TabsSlots, TabsRef } from "antdv-next";

defineOptions({
  name: "GlTabs",
  inheritAttrs: false,
});

type Props = TabsProps & {};
type Slots = TabsSlots & {};
type InstanceRef = TabsRef & {};

const props = withDefaults(defineProps<Props>(), {});

const slots = defineSlots<Slots>();

const { exposed, instanceRef } = forwardComponentRef<InstanceRef>();

defineExpose<InstanceRef>(exposed);
</script>

<template>
  <ATabs :ref="instanceRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </ATabs>
</template>

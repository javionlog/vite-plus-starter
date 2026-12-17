<script setup lang="ts">
import { mergeProps } from "vue";
import { forwardRef } from "@/utils";

import type { TabsProps, TabsSlots, TabsRef } from "antdv-next";

defineOptions({
  name: "GlTabs",
  inheritAttrs: false,
});

type Props = TabsProps & {};
type Slots = TabsSlots & {};
type Expose = TabsRef & {};

const props = withDefaults(defineProps<Props>(), {});

const slots = defineSlots<Slots>();

const { exposed, setRef } = forwardRef<Expose>();

defineExpose<Expose>(exposed);
</script>

<template>
  <ATabs :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </ATabs>
</template>

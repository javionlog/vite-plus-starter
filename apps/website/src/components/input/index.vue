<script setup lang="ts">
import { mergeProps } from "vue";
import { forwardComponentRef } from "@/utils/forward-component-ref";

import type { InputProps, InputSlots, InputRef } from "antdv-next";

defineOptions({
  name: "GlInput",
  inheritAttrs: false,
});

type Props = InputProps & {};
type Slots = InputSlots & {};
type InstanceRef = InputRef & {};

const props = withDefaults(defineProps<Props>(), {});

const slots = defineSlots<Slots>();

const { exposed, instanceRef } = forwardComponentRef<InstanceRef>();

defineExpose<InstanceRef>(exposed);
</script>

<template>
  <AInput :ref="instanceRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots">
      <slot :name="name" />
    </template>
  </AInput>
</template>

<script setup lang="ts">
import { mergeProps } from "vue";
import { forwardRef } from "@/utils";

import type { InputProps, InputSlots, InputRef } from "antdv-next";

defineOptions({
  name: "GlInput",
  inheritAttrs: false,
});

type Props = InputProps & {};
type Slots = InputSlots & {};
type Expose = InputRef & {};

const props = withDefaults(defineProps<Props>(), {});

const slots = defineSlots<Slots>();

const { exposed, setRef } = forwardRef<Expose>();

defineExpose<Expose>(exposed);
</script>

<template>
  <AInput :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots">
      <slot :name="name" />
    </template>
  </AInput>
</template>

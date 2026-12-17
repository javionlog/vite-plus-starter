<script setup lang="tsx">
import { UserOutlined } from "@antdv-next/icons";
import { ref, useTemplateRef, onMounted } from "vue";

import type { TabsProps, TabsSlots } from "antdv-next";

const modelValue = ref("hello");
const inputRef = useTemplateRef("input");

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "Tab 1",
    content: "Content of Tab Pane 1",
  },
  {
    key: "2",
    label: "Tab 2",
    content: "Content of Tab Pane 2",
  },
  {
    key: "3",
    label: "Tab 3",
    content: "Content of Tab Pane 3",
  },
];

const Tabs = (
  <GlTabs items={items}>
    {
      {
        contentRender: ({ item }) => item.content + "Wooooo",
      } satisfies Partial<TabsSlots>
    }
  </GlTabs>
);

onMounted(() => {
  inputRef.value?.focus();
});
</script>

<template>
  <AStyleProvider layer>
    <AConfigProvider>
      <AApp>
        <div>{{ modelValue }}</div>
        <GlInput ref="input" v-model:value="modelValue" show-count="abc">
          <template #suffix>
            <UserOutlined />
          </template>
        </GlInput>
        <component :is="Tabs" />
      </AApp>
    </AConfigProvider>
  </AStyleProvider>
</template>

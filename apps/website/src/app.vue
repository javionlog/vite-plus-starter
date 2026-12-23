<script setup lang="tsx">
import type { TabsProps, TabsSlots } from 'antdv-next'
import type { FormItemProps } from '@/components/form/type'
import { UserOutlined } from '@antdv-next/icons'
import { ref, useTemplateRef, onMounted } from 'vue'

const inputValue = ref('hello')
const inputRef = useTemplateRef('input')

const tabItems: TabsProps['items'] = [
  {
    key: '1',
    label: 'Tab 1',
    content: 'Content of Tab Pane 1',
  },
  {
    key: '2',
    label: 'Tab 2',
    content: 'Content of Tab Pane 2',
  },
  {
    key: '3',
    label: 'Tab 3',
    content: 'Content of Tab Pane 3',
  },
]

const Tabs = (
  <GlTabs items={tabItems}>
    {
      {
        contentRender: ({ item }) => item.content + 'Wooooo',
      } satisfies Partial<TabsSlots>
    }
  </GlTabs>
)

const formModel = ref({
  name: 'Alice',
  age: '18',
})

const formItems: FormItemProps<typeof formModel.value>[] = [
  {
    name: 'name',
    label: '姓名',
    component: 'input',
  },
  {
    name: 'age',
    label: '年龄',
    component: {
      is: 'select',
      props: {
        allowClear: true,
        options: [
          {
            label: '18',
            value: '18',
          },
          {
            label: '28',
            value: '28',
          },
        ],
      },
    },
  },
]

onMounted(() => {
  inputRef.value?.focus()
})
</script>

<template>
  <AStyleProvider layer>
    <AConfigProvider>
      <AApp>
        <div>{{ inputValue }}</div>
        <GlInput ref="input" v-model:value="inputValue">
          <template #suffix>
            <UserOutlined />
          </template>
        </GlInput>
        <component :is="Tabs" />
        <div class="mt-5">表单：{{ formModel }}</div>
        <GlForm v-model="formModel" :items="formItems"></GlForm>
      </AApp>
    </AConfigProvider>
  </AStyleProvider>
</template>

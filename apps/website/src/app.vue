<script setup lang="tsx">
import type { TabsProps, TabsSlots } from 'antdv-next'
import type { FormItemProps, FormExpose } from '@/components'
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

const formRef = useTemplateRef<FormExpose>('form')

formRef.value?.clearValidate()

const formModel = ref({
  name: 'Alice',
  gender: '',
  age: '18',
  height: '',
  weight: '',
  city: '',
  hobby: '',
})

const formItems: FormItemProps<typeof formModel.value>[] = [
  {
    name: 'name',
    label: '姓名',
    required: true,
    component: 'input',
  },
  {
    name: 'gender',
    label: '性别',
    component: {
      is: 'select',
      props: {
        allowClear: true,
        options: [
          {
            label: '男',
            value: 'male',
          },
          {
            label: '女',
            value: 'female',
          },
        ],
      },
    },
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
  {
    name: 'height',
    label: '身高',
    component: 'input',
  },
  {
    name: 'weight',
    label: '体重',
    component: 'input',
  },
  {
    name: 'city',
    label: '城市',
    component: {
      is: 'select',
      props: {
        allowClear: true,
        options: [
          {
            label: '北京',
            value: 'Beijing',
          },
          {
            label: '上海',
            value: 'Shanghai',
          },
          {
            label: '广州',
            value: 'Guangzhou',
          },
        ],
      },
    },
  },
  {
    name: 'hobby',
    label: '爱好',
    component: 'input',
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
        <GlSearch ref="form" v-model="formModel" :items="formItems" :label-col="{ span: 8 }" />
      </AApp>
    </AConfigProvider>
  </AStyleProvider>
</template>

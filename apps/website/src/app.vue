<script setup lang="tsx">
import type { FormProps, FormItemProps } from '@/components'
import { ref } from 'vue'

const formLayout = ref<FormProps['layout']>('horizontal')

const formModel = ref({
  name: '',
  gender: '',
  age: '',
  height: '',
  weight: '',
  city: '',
  hobby: '',
  birthday: '',
})

const layoutOptions = [
  {
    label: 'horizontal',
    value: 'horizontal',
  },
  {
    label: 'vertical',
    value: 'vertical',
  },
  {
    label: 'inline',
    value: 'inline',
  },
]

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
    required: true,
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
  {
    name: 'birthday',
    label: '生日',
    component: {
      is: 'datePicker',
      props: {},
      slots: {
        renderExtraFooter: mode => mode,
        cellRender: ({ current }) => {
          return '-' + current.$D
        },
      },
    },
  },
]
</script>

<template>
  <AStyleProvider layer>
    <AConfigProvider>
      <AApp>
        <div class="my-5">表单结果：{{ formModel }}</div>
        <GlRadioGroup v-model:value="formLayout" :options="layoutOptions" option-type="button" />
        <GlSearch ref="form" :model="formModel" :items="formItems" :layout="formLayout" />
      </AApp>
    </AConfigProvider>
  </AStyleProvider>
</template>

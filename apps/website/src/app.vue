<script setup lang="tsx">
import type { FormItemProps, FormExpose } from '@/components'
import { ref, useTemplateRef } from 'vue'

const formRef = useTemplateRef<FormExpose>('form')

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

const formItems: FormItemProps<typeof formModel.value>[] = [
  {
    name: 'name',
    label: '姓名',
    rules: [{ required: true }],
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
  {
    name: 'birthday',
    label: '生日',
    component: { is: 'datePicker', props: {}, slots: { renderExtraFooter: mode => mode } },
  },
]
</script>

<template>
  <AStyleProvider layer>
    <AConfigProvider>
      <AApp>
        <div class="my-5">表单结果：{{ formModel }}</div>
        <GlSearch
          ref="form"
          v-model="formModel"
          :items="formItems"
          :label-col="{ span: 8 }"
          :actions="{
            search: {
              disabled: !formModel.name?.trim(),
              onClick: () => {
                formRef?.validate()
              },
            },
          }"
        />
      </AApp>
    </AConfigProvider>
  </AStyleProvider>
</template>

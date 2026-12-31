# Memory

## 踩坑记录

- Vue JSX 在组件名无局部绑定时会调用 resolveComponent，可被 unplugin-vue-components 自动解析导入。
- Oxlint 的 Vue 插件只检查脚本，不检查 Vue 模板。
- 自动组件声明可能被格式化为 `(typeof import(...))`，从声明提取 Oxlint globals 的正则需兼容两种写法。
- Vue 3.5 SFC compiler needs TypeScript's JS APIs (ts.sys and resolveModuleName); TypeScript 7 lacks them.
- vue-tsc 3.4.1 的 jsxSlots 辅助类型读取全局 JSX；仅增强 vue/jsx-runtime 不足以给 SFC TSX 子元素推断类型。
- antdv-next FormItem 不会自动绑定子控件值；字段路径字符串按点拆分，数组路径保留字面键和数值索引。
- antdv-next 1.8.5 FormItem preserve 默认为 false；卸载或 SSR 清理时可能直接删除传入 model 的字段。
- Vue SFC 包装上游可选 Boolean props 时需显式 default: undefined，避免未传值被转换为 false 覆盖上游默认值。
- Vue SFC 的 `/* @vue-ignore */` 会跳过被忽略类型中的运行时 props，包括包装组件自定义的字段。
- Vue wrapper using a zero-prop InnerControl can miss dynamically added slots on updates; explicitly forward dynamic slots to the upstream component.
- Vue 组件实例不能依赖 Object.keys 枚举；生产环境键可能为空，ref 转发应按需读取属性。
- Vue SFC script setup 模板插槽作用域只接收首个参数；需在包装组件自身渲染函数直接透传 slots。
- Vite test SSR transforms template SFCs without client render; mounted custom-renderer tests need client template compilation or another transform.
- Vue 3.5 functional component refs resolve to the root host node; fragments expose their anchor, not an inner control.
- GlGrid 顺序 getItemProps 无法识别独立子组件渲染边界；子组件应使用 getItemsProps 一次计算完整列表。
- antdv-next 的 CollapsePanel、DescriptionsItem、TimelineItem 由父组件读取 vnode.type 标记与 props；须保持上游组件身份。
- vue-tsc rejects SFC `export { Component as default }` as duplicate default; import then `export default Component` preserves identity.
- @v-c/table detects fixed summaries by vnode.type.name === 'TableSummary'; wrappers must preserve the original component identity.
- Vite/Vitest 加载 unplugin-vue-components 配置时会重写 src/types/components.d.ts，可能影响并行工作。
- pnpm exec 在此环境可能触发自动安装并因未批准的构建脚本失败；可直接运行已安装的 vue-tsc bin。

## 工作方式反馈

- 表单项已有属性可表达时，不额外添加重复的 slots 配置。
- GlForm 表单项以必填 name 作为循环 key，不增加 itemKey 或复杂的身份管理。

## 技术约定

- 表单控件统一使用项目的二次封装组件，不保留原始 antdv-next 控件的自动绑定兼容。

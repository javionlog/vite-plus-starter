# Memory

## 踩坑记录

- Vue JSX 在组件名无局部绑定时会调用 resolveComponent，可被 unplugin-vue-components 自动解析导入。
- Oxlint 的 Vue 插件只检查脚本，不检查 Vue 模板。
- 自动组件声明可能被格式化为 `(typeof import(...))`，从声明提取 Oxlint globals 的正则需兼容两种写法。
- Vue 3.5 SFC compiler needs TypeScript's JS APIs (ts.sys and resolveModuleName); TypeScript 7 lacks them.
- vue-tsc 3.4.1 的 jsxSlots 辅助类型读取全局 JSX；仅增强 vue/jsx-runtime 不足以给 SFC TSX 子元素推断类型。

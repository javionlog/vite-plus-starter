import type { Component } from 'vue'
import * as antd from 'antdv-next'
import { describe, expect, test } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlAffix from '../affix/index.vue'
import GlAnchor from '../anchor/index.vue'
import GlBreadcrumbItem from '../breadcrumb-item/index.vue'
import GlBreadcrumbSeparator from '../breadcrumb-separator/index.vue'
import GlBreadcrumb from '../breadcrumb/index.vue'
import GlCol from '../col/index.vue'
import GlDivider from '../divider/index.vue'
import GlDropdown from '../dropdown/index.vue'
import GlFlex from '../flex/index.vue'
import GlLayoutContent from '../layout-content/index.vue'
import GlLayoutFooter from '../layout-footer/index.vue'
import GlLayoutHeader from '../layout-header/index.vue'
import GlLayoutSider from '../layout-sider/index.vue'
import GlMenuDivider from '../menu-divider/index.vue'
import GlMenuItemGroup from '../menu-item-group/index.vue'
import GlMenuItem from '../menu-item/index.vue'
import GlMenu from '../menu/index.vue'
import GlRow from '../row/index.vue'
import GlSpaceAddon from '../space-addon/index.vue'
import GlSpaceCompact from '../space-compact/index.vue'
import GlSpace from '../space/index.vue'
import GlSplitterPanel from '../splitter-panel/index.vue'
import GlSplitter from '../splitter/index.vue'
import GlSteps from '../steps/index.vue'
import GlSubMenu from '../sub-menu/index.vue'
import GlLayout from './index.vue'

const render = (component: Component, props: Record<string, unknown> = {}, children?: unknown) =>
  renderToString(createSSRApp({ render: () => h(component, props, children as never) }))

describe('layout and navigation wrappers', () => {
  test.each([
    [GlLayout, {}, 'ant-layout'],
    [GlLayoutHeader, {}, 'ant-layout-header'],
    [GlLayoutFooter, {}, 'ant-layout-footer'],
    [GlLayoutContent, {}, 'ant-layout-content'],
    [GlLayoutSider, {}, 'ant-layout-sider'],
    [GlRow, {}, 'ant-row'],
    [GlCol, { span: 12 }, 'ant-col-12'],
    [GlFlex, {}, 'ant-flex'],
    [GlSpace, {}, 'ant-space'],
    [GlSpaceCompact, {}, 'ant-space-compact'],
    [GlSpaceAddon, {}, 'ant-space-addon'],
    [GlDivider, {}, 'ant-divider'],
    [GlSplitter, {}, 'ant-splitter'],
    [GlAffix, {}, ''],
    [GlMenu, { items: [{ key: 'a', label: 'first' }] }, 'ant-menu'],
    [GlDropdown, {}, ''],
    [GlBreadcrumb, {}, 'ant-breadcrumb'],
    [GlSteps, { items: [{ title: 'first' }] }, 'ant-steps'],
    [GlAnchor, { affix: false, items: [{ key: 'a', href: '#a', title: 'first' }] }, 'ant-anchor'],
  ] as [Component, Record<string, unknown>, string][])(
    'forwards props and slots to upstream components',
    async (component, props, className) => {
      const html = await render(
        component,
        { ...props, class: 'custom-wrapper' },
        {
          default: () => h('span', 'child-content'),
        },
      )
      expect(html).toContain(className)
      if (className) expect(html).toContain('custom-wrapper')
    },
  )

  test('preserves declarative component identity', () => {
    expect(GlLayoutSider).toBe(antd.LayoutSider)
    expect(GlSplitterPanel).toBe(antd.SplitterPanel)
    expect(GlMenuItem).toBe(antd.MenuItem)
    expect(GlMenuItemGroup).toBe(antd.MenuItemGroup)
    expect(GlMenuDivider).toBe(antd.MenuDivider)
    expect(GlSubMenu).toBe(antd.SubMenu)
    expect(GlBreadcrumbItem).toBe(antd.BreadcrumbItem)
    expect(GlBreadcrumbSeparator).toBe(antd.BreadcrumbSeparator)
  })

  test('preserves static child members', () => {
    expect(GlSplitter.Panel).toBe(GlSplitterPanel)
    expect(GlMenu.Item).toBe(GlMenuItem)
    expect(GlMenu.ItemGroup).toBe(GlMenuItemGroup)
    expect(GlMenu.Divider).toBe(GlMenuDivider)
    expect(GlMenu.SubMenu).toBe(GlSubMenu)
    expect(GlBreadcrumb.Item).toBe(GlBreadcrumbItem)
    expect(GlBreadcrumb.Separator).toBe(GlBreadcrumbSeparator)
    expect(GlDropdown._InternalPanelDoNotUseOrYouWillBeFired).toBe(
      Reflect.get(antd.Dropdown, '_InternalPanelDoNotUseOrYouWillBeFired'),
    )
  })

  test('recognizes a sider during SSR', async () => {
    const html = await render(GlLayout, {}, { default: () => h(GlLayoutSider) })
    expect(html).toContain('ant-layout-has-sider')
  })

  test('renders declarative splitter panels and breadcrumb items', async () => {
    const splitter = await render(
      GlSplitter,
      {},
      {
        default: () => [
          h(GlSplitterPanel, { defaultSize: '30%' }, { default: () => 'first panel' }),
          h(GlSplitterPanel, null, { default: () => 'second panel' }),
        ],
      },
    )
    expect(splitter).toContain('first panel')
    expect(splitter).toContain('second panel')

    const breadcrumb = await render(
      GlBreadcrumb,
      { separator: '|' },
      {
        default: () => [
          h(GlBreadcrumbItem, null, { default: () => 'first crumb' }),
          h(GlBreadcrumbItem, null, { default: () => 'second crumb' }),
        ],
      },
    )
    expect(breadcrumb).toContain('first crumb')
    expect(breadcrumb).toContain('second crumb')
    expect(breadcrumb).toContain('|')
  })

  test('renders declarative menu items, groups, submenus and dividers', async () => {
    const html = await render(
      GlMenu,
      { mode: 'inline', defaultOpenKeys: ['sub'] },
      {
        default: () => [
          h(
            GlMenuItemGroup,
            { key: 'group', title: 'Group' },
            {
              default: () => h(GlMenuItem, { key: 'first' }, { default: () => 'First item' }),
            },
          ),
          h(GlMenuDivider, { key: 'divider' }),
          h(
            GlSubMenu,
            { key: 'sub', title: 'Submenu' },
            {
              default: () => h(GlMenuItem, { key: 'second' }, { default: () => 'Second item' }),
            },
          ),
        ],
      },
    )
    expect(html).toContain('Group')
    expect(html).toContain('First item')
    expect(html).toContain('ant-menu-item-divider')
    expect(html).toContain('Submenu')
    expect(html).toContain('Second item')
  })
})

import { describe, expect, test } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlSearch from '../src/components/search/index.vue'

describe('GlSearch', () => {
  test('renders a bound search form with native submit and reset buttons', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            modelValue: { name: 'Alice' },
            items: [{ name: 'name', component: 'input' }],
            grid: { columns: 2 },
            actions: { search: { disabled: true }, reset: { danger: true } },
            class: 'custom-search',
          }),
      }),
    )

    expect(html).toContain('gl-search custom-search')
    expect(html).toContain('grid-template-columns:repeat(2, 1fr)')
    expect(html).toContain('value="Alice"')
    expect(html).toContain('type="submit"')
    expect(html).toContain('type="reset"')
    expect(html).toContain('disabled')
    expect(html).toContain('Search')
    expect(html).toContain('Reset')
    expect(html).toContain('ant-btn-dangerous')
    expect(html).not.toContain('actions=')
    expect(html.indexOf('type="submit"')).toBeLessThan(html.indexOf('</form>'))
    expect(html.indexOf('type="reset"')).toBeLessThan(html.indexOf('</form>'))
  })

  test('uses span and offset to decide whether to show the expand control', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            grid: { columns: 3, maxRows: 1 },
            actions: { search: {}, reset: {} },
            items: [
              { label: 'First', gridItem: { column: { span: 1, offset: 1 } } },
              { label: 'Second' },
              { label: 'Third' },
            ],
          }),
      }),
    )

    expect(html).toContain('grid-column:span 2')
    expect(html).toContain('display:none')
    expect(html).toContain('aria-expanded="false"')
  })

  test('reserves a form label above actions in vertical layout', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            layout: 'vertical',
            grid: { columns: 2 },
            items: [{ label: 'Name', component: 'input' }],
          }),
      }),
    )

    const actionsItem = html.slice(html.indexOf('gl-search-actions-item'))
    expect(actionsItem).toContain('ant-form-item-label')
    expect(actionsItem).toContain('ant-form-item-control')
    expect(actionsItem.indexOf('ant-form-item-label')).toBeLessThan(
      actionsItem.indexOf('ant-form-item-control'),
    )
  })

  test('does not reserve a label for vertical forms without labels', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () => h(GlSearch, { layout: 'vertical', items: [{ component: 'input' }] }),
      }),
    )

    expect(html.slice(html.indexOf('gl-search-actions-item'))).not.toContain('ant-form-item-label')
  })

  test('renders accessible icon-only actions for a single column', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, { grid: { columns: 1 }, items: [], actions: { search: {}, reset: {} } }),
      }),
    )

    expect(html).toContain('aria-label="Search"')
    expect(html).toContain('aria-label="Reset"')
    expect(html).toContain('anticon-search')
    expect(html).toContain('anticon-reload')
    expect(html).not.toContain('aria-expanded')
  })

  test.each([null, undefined])('uses default buttons when actions is %s', async actions => {
    const html = await renderToString(
      createSSRApp({ render: () => h(GlSearch, { grid: { columns: 1 }, actions }) }),
    )

    expect(html).toContain('type="submit"')
    expect(html).toContain('type="reset"')
    expect(html).toContain('anticon-search')
    expect(html).toContain('anticon-reload')
  })

  test('resolves responsive column settings for both the grid and collapse control', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            grid: { columns: { xs: 1, sm: 1, md: 1, lg: 1, xl: 1, '2xl': 2 } },
            actions: { search: {}, reset: {} },
            items: [{ label: 'First' }, { label: 'Second' }, { label: 'Third' }],
          }),
      }),
    )

    expect(html).toContain('grid-template-columns:repeat(2, 1fr)')
    expect(html).toContain('display:none')
    expect(html).toContain('aria-expanded="false"')
  })
})

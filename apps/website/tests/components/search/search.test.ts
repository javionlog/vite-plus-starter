import type { Component } from 'vue'
import { describe, expect, test } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlSearch from '../../../src/components/search/index.vue'

describe('GlSearch', () => {
  test('declares model as a runtime prop', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            model: { name: 'Alice' },
            items: [{ name: 'name', required: true }],
          }),
      }),
    )

    const searchButton = html.match(/<button\b[^>]*type="submit"[^>]*>/)?.[0]
    expect(searchButton).toBeDefined()
    expect(searchButton).not.toContain('disabled')
  })

  test('renders a bound search form with native submit and reset buttons', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            model: { name: 'Alice' },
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
    expect(html.match(/<button\b[^>]*type="submit"[^>]*>/)?.[0]).toContain('disabled')
    expect(html).toContain('type="reset"')
    expect(html).toContain('Search')
    expect(html).toContain('Reset')
    expect(html).toContain('ant-btn-dangerous')
    expect(html).not.toContain('actions=')
    expect(html.indexOf('type="submit"')).toBeLessThan(html.indexOf('</form>'))
    expect(html.indexOf('type="reset"')).toBeLessThan(html.indexOf('</form>'))
  })

  test.each([
    [{ name: null }, true],
    [{ name: undefined }, true],
    [{ name: '' }, true],
    [{ name: '  \t' }, true],
    [{ name: [] }, true],
    [{ name: 'Alice', other: null }, false],
    [{ name: 'Alice' }, false],
    [{ name: ['Alice'] }, false],
    [{ name: 0, active: false }, false],
    [{}, true],
  ])('disables search based on required model values: %s', async (model, disabled) => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            model,
            items: [{ name: 'name', required: true }, { name: 'other' }],
            grid: { columns: 2 },
          }),
      }),
    )

    const searchButton = html.match(/<button\b[^>]*type="submit"[^>]*>/)?.[0]
    expect(searchButton).toBeDefined()
    expect(searchButton?.includes('disabled')).toBe(disabled)
  })

  test.each([
    [{ user: { name: 'Alice' } }, 'user.name', false],
    [{ user: { name: ' ' } }, 'user.name', true],
    [{ user: null }, 'user.name', true],
    [{ 'user.name': 'Alice' }, ['user.name'], false],
    [{ users: [{ name: 'Alice' }] }, ['users', 0, 'name'], false],
    [{ users: [] }, ['users', 0, 'name'], true],
  ])('checks required field paths in %s', async (model, name, disabled) => {
    const html = await renderToString(
      createSSRApp({
        render: () => h(GlSearch as Component, { model, items: [{ name, required: true }] }),
      }),
    )

    const searchButton = html.match(/<button\b[^>]*type="submit"[^>]*>/)?.[0]
    expect(searchButton).toBeDefined()
    expect(searchButton?.includes('disabled')).toBe(disabled)
  })

  test('ignores empty optional fields and items without names', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            model: { name: null },
            items: [{ name: 'name' }, { required: true } as any],
          }),
      }),
    )

    const searchButton = html.match(/<button\b[^>]*type="submit"[^>]*>/)?.[0]
    expect(searchButton).toBeDefined()
    expect(searchButton).not.toContain('disabled')
  })

  test('uses span and offset to decide whether to show the expand control', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            grid: { columns: 3, collapsedRows: 1 },
            actions: { search: {}, reset: {} },
            items: [
              { name: 'first', label: 'First', gridItem: { column: { span: 1, offset: 1 } } },
              { name: 'second', label: 'Second' },
              { name: 'third', label: 'Third' },
            ],
          }),
      }),
    )

    expect(html).toContain('grid-column:span 2')
    expect(html).toContain('display:none')
    expect(html).toContain('aria-expanded="false"')
  })

  test('wraps an item that does not fit in the remaining columns', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            grid: { columns: 3, collapsedRows: 2 },
            items: [
              { name: 'first', label: 'First', gridItem: { column: { span: 2 } } },
              { name: 'second', label: 'Second', gridItem: { column: { span: 2 } } },
              { name: 'third', label: 'Third', gridItem: { column: { span: 2 } } },
            ],
          }),
      }),
    )
    expect(html).toContain('aria-expanded="false"')
    expect(html.match(/display:none/g)).toHaveLength(1)
  })

  test.each(['form', 'grid'])(
    'excludes explicitly hidden %s items from layout but checks required values',
    async kind => {
      const html = await renderToString(
        createSSRApp({
          render: () =>
            h(GlSearch, {
              grid: { columns: 2 },
              model: { hidden: '', visible: 'ok' },
              items: [
                {
                  name: 'hidden',
                  required: true,
                  ...(kind === 'form' ? { hidden: true } : { gridItem: { hidden: true } }),
                },
                { name: 'visible', required: true },
                { name: 'last', label: 'Last' },
              ],
            }),
        }),
      )
      expect(html.match(/<button\b[^>]*type="submit"[^>]*>/)?.[0]).toContain('disabled')
      expect(html).not.toContain('aria-expanded')
    },
  )

  test('keeps collapsed required items in the required check', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            grid: { columns: 1 },
            model: { first: 'ok', second: '' },
            items: [{ name: 'first' }, { name: 'second', required: true }],
          }),
      }),
    )
    expect(html.match(/<button\b[^>]*type="submit"[^>]*>/)?.[0]).toContain('disabled')
    expect(html).toContain('aria-expanded="false"')
  })

  test('ignores hidden fields when deciding whether vertical actions need a label', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            layout: 'vertical',
            items: [
              { name: 'hidden', label: 'Hidden', gridItem: { hidden: true } },
              { name: 'input', component: 'input' },
            ],
          }),
      }),
    )
    expect(html.slice(html.indexOf('gl-search-actions-item'))).not.toContain('ant-form-item-label')
  })

  test.each([
    ['span 2', true],
    ['2 / 4', false],
  ])('uses supported gridColumn values for collapse: %s', async (gridColumn, expanded) => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            grid: { columns: 2 },
            items: [
              { name: 'first', gridItem: { gridColumn } },
              { name: 'second', label: 'Second' },
            ],
          }),
      }),
    )
    expect(html.includes('aria-expanded')).toBe(expanded)
    expect(html).toContain(`grid-column:${gridColumn}`)
  })

  test('reserves a form label above actions in vertical layout', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            layout: 'vertical',
            grid: { columns: 2 },
            items: [{ name: 'name', label: 'Name', component: 'input' }],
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
        render: () =>
          h(GlSearch, { layout: 'vertical', items: [{ name: 'input', component: 'input' }] }),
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
            items: [
              { name: 'first', label: 'First' },
              { name: 'second', label: 'Second' },
              { name: 'third', label: 'Third' },
            ],
          }),
      }),
    )

    expect(html).toContain('grid-template-columns:repeat(2, 1fr)')
    expect(html).toContain('display:none')
    expect(html).toContain('aria-expanded="false"')
  })
})

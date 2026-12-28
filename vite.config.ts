import { defineConfig } from 'vite-plus'
import { websiteLint } from './apps/website/lint.config'

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    ignorePatterns: [...websiteLint.ignorePatterns],
    semi: false,
    singleQuote: true,
    jsxSingleQuote: true,
    arrowParens: 'avoid',
    sortImports: {
      newlinesBetween: false,
      groups: [
        'type-import',
        'type-internal',
        ['type-parent', 'type-sibling', 'type-index'],
        ['value-builtin', 'value-external'],
        'value-internal',
        ['value-parent', 'value-sibling', 'value-index'],
        'unknown',
      ],
    },
    sortTailwindcss: {
      functions: ['clsx', 'cn'],
      preserveWhitespace: true,
    },
    sortPackageJson: {
      sortScripts: true,
    },
  },
  lint: {
    ignorePatterns: [...websiteLint.ignorePatterns],
    options: { typeCheck: true, typeAware: true },
    plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'import', 'promise', 'jsx-a11y'],
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    overrides: websiteLint.overrides,
    rules: {
      eqeqeq: ['error', 'always'],
      'no-console': ['error'],
      'typescript/no-empty-object-type': ['error'],
    },
  },
  run: {
    cache: true,
  },
})

import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";
import { websiteLint } from "./apps/website/lint.config";

export default defineConfig({
  staged: {
    "*": ["vp check --fix"],
  },
  fmt: {
    ignorePatterns: [...websiteLint.ignorePatterns],
    sortImports: {
      newlinesBetween: false,
      groups: [
        ["value-builtin", "value-external"],
        ["value-internal", "value-parent", "value-sibling", "value-index"],
        { newlinesBetween: true },
        "type-import",
        "unknown",
      ],
    },
    sortTailwindcss: {
      functions: ["clsx", "cn"],
      preserveWhitespace: true,
    },
    sortPackageJson: {
      sortScripts: true,
    },
  },
  lint: {
    extends: [cloudflare],
    env: { ...cloudflare.env },
    ignorePatterns: [...cloudflare.ignorePatterns, ...websiteLint.ignorePatterns],
    options: { typeCheck: true },
    plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "promise", "jsx-a11y"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    overrides: websiteLint.overrides,
    rules: {
      "no-console": ["error", { allow: ["error"] }],
      "typescript/no-empty-object-type": ["error"],
      "typescript/no-non-null-assertion": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
  },
  run: {
    cache: true,
  },
});

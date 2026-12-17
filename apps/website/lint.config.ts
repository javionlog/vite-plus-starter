import { readFileSync } from "node:fs";

import type { OxlintOverride } from "vite-plus/lint";

const componentTypes = new URL("./src/types/components.d.ts", import.meta.url);
let componentDeclarations = "";
try {
  componentDeclarations = readFileSync(componentTypes, "utf8");
} catch (error) {
  if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) {
    throw error;
  }
}
const componentGlobals = Object.fromEntries(
  [...componentDeclarations.matchAll(/^\s+const (\w+):\s*\(?typeof import\(/gm)].map((match) => [
    match[1],
    "readonly" as const,
  ]),
);

export const websiteLint = {
  ignorePatterns: ["apps/website/src/types/components.d.ts"],
  overrides: [
    {
      files: ["apps/website/**"],
      env: { vue: true },
      plugins: ["vue"],
    },
    {
      files: ["apps/website/src/**"],
      globals: componentGlobals,
    },
  ] satisfies Array<OxlintOverride>,
};

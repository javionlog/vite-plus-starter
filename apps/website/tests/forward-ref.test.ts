import { describe, expect, test } from "vite-plus/test";
import { forwardRef } from "../src/utils/forward-ref";

import type { ComponentPublicInstance } from "vue";

describe("forwardRef", () => {
  test("forwards current properties and binds methods to the instance", () => {
    const { exposed, setRef } = forwardRef<{ value: number; read: () => number }>();
    const instance = {
      $: {},
      value: 1,
      read() {
        return this.value;
      },
    };

    setRef(instance as unknown as ComponentPublicInstance);
    instance.value = 2;

    expect(exposed.value).toBe(2);
    expect(exposed.read()).toBe(2);
  });

  test("replaces and clears forwarded properties when the instance changes", () => {
    const { exposed, setRef } = forwardRef<Record<string, unknown>>();
    setRef({ $: {}, oldValue: 1 } as unknown as ComponentPublicInstance);
    setRef({ $: {}, newValue: 2 } as unknown as ComponentPublicInstance);

    expect(exposed).not.toHaveProperty("oldValue");
    expect(exposed.newValue).toBe(2);

    setRef(null);
    expect(Object.keys(exposed)).toEqual([]);
  });

  test("ignores DOM elements after clearing the previous instance", () => {
    const { exposed, setRef } = forwardRef<Record<string, unknown>>();
    setRef({ $: {}, value: 1 } as unknown as ComponentPublicInstance);
    setRef({} as Element);

    expect(Object.keys(exposed)).toEqual([]);
  });
});

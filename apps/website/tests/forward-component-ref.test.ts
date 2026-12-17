import { describe, expect, test } from "vite-plus/test";
import { forwardComponentRef } from "../src/utils/forward-component-ref";

import type { ComponentPublicInstance } from "vue";

describe("forwardComponentRef", () => {
  test("forwards current properties and binds methods to the instance", () => {
    const { exposed, instanceRef } = forwardComponentRef<{ value: number; read: () => number }>();
    const instance = {
      $: {},
      value: 1,
      read() {
        return this.value;
      },
    };

    instanceRef(instance as unknown as ComponentPublicInstance);
    instance.value = 2;

    expect(exposed.value).toBe(2);
    expect(exposed.read()).toBe(2);
  });

  test("replaces and clears forwarded properties when the instance changes", () => {
    const { exposed, instanceRef } = forwardComponentRef<Record<string, unknown>>();
    instanceRef({ $: {}, oldValue: 1 } as unknown as ComponentPublicInstance);
    instanceRef({ $: {}, newValue: 2 } as unknown as ComponentPublicInstance);

    expect(exposed).not.toHaveProperty("oldValue");
    expect(exposed.newValue).toBe(2);

    instanceRef(null);
    expect(Object.keys(exposed)).toEqual([]);
  });

  test("ignores DOM elements after clearing the previous instance", () => {
    const { exposed, instanceRef } = forwardComponentRef<Record<string, unknown>>();
    instanceRef({ $: {}, value: 1 } as unknown as ComponentPublicInstance);
    instanceRef({} as Element);

    expect(Object.keys(exposed)).toEqual([]);
  });
});

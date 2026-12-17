import type { ComponentPublicInstance } from "vue";

export const forwardComponentRef = <T extends object>() => {
  const exposed = {} as T;

  const instanceRef = (instance: Element | ComponentPublicInstance | null) => {
    for (const key of Object.keys(exposed)) {
      Reflect.deleteProperty(exposed, key);
    }
    if (!instance || !("$" in instance)) {
      return;
    }
    for (const key of Object.keys(instance)) {
      Object.defineProperty(exposed, key, {
        configurable: true,
        enumerable: true,
        get() {
          const value: unknown = instance[key as keyof ComponentPublicInstance];
          return typeof value === "function" ? value.bind(instance) : value;
        },
      });
    }
  };

  return { exposed, instanceRef };
};

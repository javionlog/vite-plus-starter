import type { ComponentPublicInstance } from 'vue'

export const forwardRef = <T extends object>() => {
  let current: ComponentPublicInstance | null = null
  const exposed = new Proxy({} as T, {
    get(target, key, receiver) {
      if (current && !(typeof key === 'string' && key.startsWith('$')) && key in current) {
        const value: unknown = Reflect.get(current, key)
        return typeof value === 'function' ? value.bind(current) : value
      }
      return Reflect.get(target, key, receiver)
    },
    has(target, key) {
      return (
        Reflect.has(target, key) ||
        (!!current && !(typeof key === 'string' && key.startsWith('$')) && key in current)
      )
    },
  })

  const setRef = (instance: Element | ComponentPublicInstance | null) => {
    current = instance && '$' in instance ? instance : null
  }

  return { exposed, setRef }
}

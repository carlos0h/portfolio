import { useEffect, useRef } from 'react'

/** Revela o elemento quando ele entra na tela. Elementos já visíveis nunca são escondidos. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return
    el.dataset.visible = 'false'
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.dataset.visible = 'true'
      observer.disconnect()
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      delete el.dataset.visible
    }
  }, [])

  return ref
}

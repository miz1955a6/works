import { useEffect, useRef } from 'react'

/** 画面に入った [data-reveal] に data-shown を付ける（フェードインは CSS 側） */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = [
      ...el.querySelectorAll<HTMLElement>('[data-reveal]'),
      ...(el.hasAttribute('data-reveal') ? [el] : []),
    ]
    if (typeof IntersectionObserver === 'undefined') {
      for (const t of targets) t.dataset.shown = ''
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            ;(e.target as HTMLElement).dataset.shown = ''
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    for (const t of targets) io.observe(t)
    return () => {
      io.disconnect()
    }
  }, [])
  return ref
}

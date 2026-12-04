/** Wspólna lewitacja dla elementów [data-au-float]. */
export function startFloat(selector = '[data-au-float]') {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const items = [...document.querySelectorAll(selector)]
  if (reduce || !items.length) return

  const state = items.map((el, i) => ({
    el,
    phase: Number(el.dataset.phase ?? i) * 1.7,
    amp: Number(el.dataset.amp ?? 12),
  }))

  function frame(t) {
    if (!document.hidden) {
      const now = t * 0.001
      for (const s of state) {
        s.el.style.transform = `translateY(${Math.sin(now * 0.55 + s.phase) * s.amp}px)`
      }
    }
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

import { useEffect, useRef } from 'react'
import {
  flakeAlpha,
  flakeCount,
  gust,
  makeFlake,
  makeStars,
  mix,
  ridge,
  seededRng,
  stepSnow,
  type Flake,
} from '../lib/winter'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const INTERACTIVE = 'a, button, input, textarea, select, summary, [data-no-gust]'

/** 宵（スクロール 0）と夜更け（1）の空 */
const SKY = {
  top: [
    [14, 20, 40],
    [6, 9, 20],
  ],
  mid: [
    [30, 40, 70],
    [13, 18, 36],
  ],
  low: [
    [70, 78, 108],
    [28, 33, 56],
  ],
} as const

interface Layer {
  base: number
  peak: number
  roughness: number
  seed: number
  /** 雪の色 */
  light: string
  /** 山肌の色 */
  dark: string
}

function paintScenery(g: CanvasRenderingContext2D, w: number, h: number) {
  const layers: Layer[] = [
    {
      base: 0.76,
      peak: 0.2,
      roughness: 0.55,
      seed: 11,
      light: 'rgba(150, 162, 196, 0.55)',
      dark: '#232b47',
    },
    {
      base: 0.81,
      peak: 0.13,
      roughness: 0.6,
      seed: 23,
      light: 'rgba(178, 190, 218, 0.6)',
      dark: '#192037',
    },
  ]
  for (const l of layers) {
    const line = ridge(128, l.roughness, seededRng(l.seed))
    const base = h * l.base
    const peak = h * l.peak
    const pts = line.map((v, i) => ({
      x: (i / (line.length - 1)) * w,
      y: base - peak * (0.3 + 0.7 * v),
      // 高いところほど雪が厚い
      snow: peak * (0.012 + 0.34 * v * v * v),
    }))
    // 山肌
    g.fillStyle = l.dark
    g.beginPath()
    g.moveTo(0, base + 1)
    for (const p of pts) g.lineTo(p.x, p.y)
    g.lineTo(w, base + 1)
    g.closePath()
    g.fill()
    // 稜線に沿って積もった雪（月明かりで淡く光る）
    const top = base - peak
    const grad = g.createLinearGradient(0, top, 0, base)
    grad.addColorStop(0, l.light)
    grad.addColorStop(1, 'rgba(150, 162, 196, 0.05)')
    g.fillStyle = grad
    g.beginPath()
    pts.forEach((p, i) => {
      if (i === 0) g.moveTo(p.x, p.y)
      else g.lineTo(p.x, p.y)
    })
    for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i]
      if (p) g.lineTo(p.x, p.y + p.snow)
    }
    g.closePath()
    g.fill()
  }

  // 手前の杉林
  const treeBase = h * 0.84
  const rng = seededRng(37)
  g.fillStyle = '#0c1020'
  g.beginPath()
  g.moveTo(0, treeBase + 2)
  for (let x = -10; x < w + 20; x += 6 + rng() * 10) {
    const th = h * (0.025 + rng() * 0.035)
    const tw = th * (0.32 + rng() * 0.12)
    g.lineTo(x - tw, treeBase)
    g.lineTo(x, treeBase - th)
    g.lineTo(x + tw, treeBase)
  }
  g.lineTo(w, treeBase + 2)
  g.closePath()
  g.fill()
  // 枝に積もった雪
  const snowRng = seededRng(41)
  g.fillStyle = 'rgba(214, 222, 238, 0.18)'
  for (let x = 0; x < w; x += 9) {
    const y = treeBase - h * (0.006 + snowRng() * 0.03)
    g.fillRect(x + snowRng() * 6, y, 2 + snowRng() * 3, 1)
  }

  // 雪原
  const field = g.createLinearGradient(0, treeBase, 0, h)
  field.addColorStop(0, '#3a4362')
  field.addColorStop(0.25, '#232a44')
  field.addColorStop(1, '#0d1122')
  g.fillStyle = field
  g.fillRect(0, treeBase, w, h - treeBase)
  g.fillStyle = 'rgba(220, 228, 245, 0.08)'
  g.fillRect(0, treeBase, w, 1)
}

/**
 * ページ全体の背景になる冬の夜。雪が降り、スクロールするほど夜が更ける。
 * リンク以外の場所を押すと、そこから風花が舞う。動きを減らす設定では止まった景色を描く。
 */
export function WinterSky() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const rng = Math.random
    let w = 0
    let h = 0
    let dpr = 1
    let scenery: HTMLCanvasElement | null = null
    let stars = makeStars(0, 0, 0, rng)
    let flakes: Flake[] = []
    let raf = 0
    let last = performance.now()
    let time = 0
    let progress = 0

    const readProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const off = document.createElement('canvas')
      off.width = canvas.width
      off.height = canvas.height
      const g = off.getContext('2d')
      if (g) {
        g.scale(dpr, dpr)
        paintScenery(g, w, h)
        scenery = off
      }
      stars = makeStars(Math.round((w * h) / 4200), w, h * 0.7, seededRng(5))
      flakes = Array.from({ length: flakeCount(w, h) }, () => makeFlake(w, h, rng))
    }

    const draw = () => {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.84)
      sky.addColorStop(0, mix(SKY.top[0], SKY.top[1], progress))
      sky.addColorStop(0.6, mix(SKY.mid[0], SKY.mid[1], progress))
      sky.addColorStop(1, mix(SKY.low[0], SKY.low[1], progress))
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, w, h)

      // 星（夜が更けるほど増えて見える）
      for (const s of stars) {
        const tw = reduced ? 0.75 : 0.6 + 0.4 * Math.sin(time * 1.3 + s.phase)
        ctx.fillStyle = `rgba(236, 240, 255, ${tw * (0.35 + progress * 0.45)})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // 冬の月
      const mx = w * 0.2
      const my = h * (0.2 - progress * 0.06)
      const mr = Math.max(14, Math.min(w, h) * 0.032)
      const glow = ctx.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 7)
      glow.addColorStop(0, 'rgba(220, 228, 250, 0.22)')
      glow.addColorStop(1, 'rgba(220, 228, 250, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(mx - mr * 7, my - mr * 7, mr * 14, mr * 14)
      ctx.fillStyle = '#eef1f8'
      ctx.beginPath()
      ctx.arc(mx, my, mr, 0, Math.PI * 2)
      ctx.fill()

      if (scenery) ctx.drawImage(scenery, 0, 0, w, h)
      // 夜が更けるほど景色を沈める
      ctx.fillStyle = `rgba(5, 7, 16, ${progress * 0.35})`
      ctx.fillRect(0, h * 0.55, w, h * 0.45)

      for (const f of flakes) {
        const a = flakeAlpha(f) * (0.35 + f.depth * 0.6)
        ctx.fillStyle = `rgba(244, 247, 255, ${a})`
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt
      const wind = 10 + Math.sin(time * 0.15) * 14
      flakes = stepSnow(flakes, dt, time, w, h, wind, rng)
      draw()
      raf = requestAnimationFrame(frame)
    }

    const onPointer = (e: PointerEvent) => {
      if (e.button !== 0) return
      if ((e.target as Element | null)?.closest(INTERACTIVE)) return
      if (window.getSelection()?.toString()) return
      if (reduced) return
      flakes.push(...gust(e.clientX, e.clientY, rng))
    }

    const onScroll = () => {
      readProgress()
      if (reduced) draw()
    }

    const onResize = () => {
      resize()
      readProgress()
      draw()
    }

    const onVisibility = () => {
      if (reduced) return
      cancelAnimationFrame(raf)
      if (!document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    resize()
    readProgress()
    draw()
    if (!reduced) raf = requestAnimationFrame(frame)

    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointerup', onPointer)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerup', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced])

  return (
    <>
      <canvas ref={canvasRef} className="winter-sky" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  )
}

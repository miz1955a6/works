import { useEffect, useRef } from 'react'
import { burst, launch, makeStars, sparkAlpha, step, type Particle } from '../lib/fireworks'

const HUES = [38, 12, 330, 200, 160, 50]

function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * 夜空と花火。夜空をクリック（タップ）すると、その高さで花火が開く。
 * 動きを減らす設定のときは、静止した夜空と花火を1枚だけ描く。
 */
export function NightSky() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const rng = Math.random
    const reduced = prefersReducedMotion()
    let width = 0
    let height = 0
    let horizon = 0
    let stars = makeStars(0, 0, 0, rng)
    let particles: Particle[] = []
    let raf = 0
    let last = performance.now()
    let untilNext = 0.4
    let time = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      horizon = height * 0.78
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = makeStars(Math.round((width * horizon) / 5000), width, horizon * 0.9, rng)
    }

    const pickHue = () => HUES[Math.floor(rng() * HUES.length)] ?? 38

    const drawSpark = (x: number, y: number, hue: number, alpha: number, r: number) => {
      ctx.fillStyle = `hsla(${hue}, 95%, 68%, ${alpha})`
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }

    const draw = () => {
      const sky = ctx.createLinearGradient(0, 0, 0, horizon)
      sky.addColorStop(0, '#060a1c')
      sky.addColorStop(1, '#1b2350')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, width, horizon)

      for (const s of stars) {
        const twinkle = reduced ? 0.7 : 0.55 + 0.45 * Math.sin(time * 1.6 + s.phase)
        ctx.fillStyle = `rgba(255, 246, 220, ${twinkle * 0.8})`
        ctx.fillRect(s.x, s.y, s.r, s.r)
      }

      // 花火（空）
      ctx.globalCompositeOperation = 'lighter'
      for (const p of particles) {
        if (p.kind === 'shell') drawSpark(p.x, p.y, p.hue, 0.9, 1.6)
        else {
          // 速度の向きに尾を引かせて、火花の筋に見せる
          const a = sparkAlpha(p)
          ctx.strokeStyle = `hsla(${p.hue}, 95%, 65%, ${a})`
          ctx.lineWidth = 1.8
          ctx.beginPath()
          ctx.moveTo(p.x - p.vx * 0.06, p.y - p.vy * 0.06)
          ctx.lineTo(p.x, p.y)
          ctx.stroke()
          drawSpark(p.x, p.y, p.hue, a, 1.6)
        }
      }
      ctx.globalCompositeOperation = 'source-over'

      // 遠い山並み
      ctx.fillStyle = '#0a0e22'
      ctx.beginPath()
      ctx.moveTo(0, horizon)
      for (let x = 0; x <= width; x += 16) {
        const y =
          horizon - 28 - Math.sin(x / 140) * 14 - Math.sin(x / 53 + 1.3) * 6 - (x / width) * 10
        ctx.lineTo(x, y)
      }
      ctx.lineTo(width, horizon)
      ctx.closePath()
      ctx.fill()

      // 水面と映り込み
      const water = ctx.createLinearGradient(0, horizon, 0, height)
      water.addColorStop(0, '#0d1433')
      water.addColorStop(1, '#05081a')
      ctx.fillStyle = water
      ctx.fillRect(0, horizon, width, height - horizon)
      ctx.globalCompositeOperation = 'lighter'
      for (const p of particles) {
        if (p.kind !== 'spark') continue
        const ry = horizon + (horizon - p.y) * 0.35
        if (ry > height) continue
        const wobble = reduced ? 0 : Math.sin(time * 3 + p.y * 0.05) * 2
        drawSpark(p.x + wobble, ry, p.hue, sparkAlpha(p) * 0.25, 1.2)
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt
      untilNext -= dt
      if (untilNext <= 0) {
        const x = width * (0.15 + rng() * 0.7)
        const target = horizon * (0.18 + rng() * 0.3)
        particles.push(launch(x, horizon, target, pickHue()))
        untilNext = 1.1 + rng() * 1.4
      }
      particles = step(particles, dt, rng)
      draw()
      raf = requestAnimationFrame(frame)
    }

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = Math.min(e.clientY - rect.top, horizon * 0.85)
      if (reduced) {
        particles = burst(x, y, pickHue(), rng)
        draw()
      } else {
        particles.push(launch(x, horizon, y, pickHue()))
      }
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
    if (reduced) {
      particles = burst(width * 0.62, horizon * 0.35, 38, rng)
      draw()
    } else {
      raf = requestAnimationFrame(frame)
    }

    const ro = new ResizeObserver(() => {
      resize()
      if (reduced) draw()
    })
    ro.observe(canvas)
    canvas.addEventListener('pointerdown', onPointer)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="night-sky"
      role="img"
      aria-label="夜空に花火が上がり、湖面に映る。クリックするとその位置に花火が上がる"
    />
  )
}

import { useId, useLayoutEffect, useRef, useState } from 'react'
import { layoutDiagram, METRICS, type Diagram } from '../lib/diagram'

const DEFAULT_WIDTH = 608

/** 親の幅を測る。測れない環境（テスト）では既定の幅を使う */
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(DEFAULT_WIDTH)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const update = () => {
      const w = Math.round(el.clientWidth)
      if (w > 0) setWidth(w)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      ro.disconnect()
    }
  }, [])
  return [ref, width] as const
}

/**
 * 設計図を SVG で描く。配置は lib/diagram の layoutDiagram が決める。
 */
export function DiagramFigure({ diagram }: { diagram: Diagram }) {
  const [ref, width] = useWidth<HTMLElement>()
  const id = useId()
  const markerId = `arrow-${id.replace(/:/g, '')}`
  const titleId = `${markerId}-title`
  const layout = layoutDiagram(diagram, width)
  const m = METRICS

  return (
    <figure ref={ref} className="diagram">
      <svg
        role="img"
        aria-labelledby={titleId}
        viewBox={`-2 -2 ${String(layout.width + 4)} ${String(layout.height + 4)}`}
        width={layout.width + 4}
        height={layout.height + 4}
      >
        <title id={titleId}>
          {diagram.title}:{' '}
          {diagram.lanes
            .map((l) => `${l.title}（${l.nodes.map((n) => n.label).join('、')}）`)
            .join(diagram.kind === 'flow' ? ' → ' : ' / ')}
        </title>
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0.8 L7.5 4 L0 7.2" className="diagram__head" />
          </marker>
        </defs>
        {layout.titles.map((t) => (
          <text key={`${t.text}-${String(t.y)}`} x={t.x} y={t.y} className="diagram__lane">
            {t.text}
          </text>
        ))}
        {layout.arrows.map((a, i) => (
          <polyline
            key={i}
            points={a.map(([x, y]) => `${String(x)},${String(y)}`).join(' ')}
            className="diagram__arrow"
            markerEnd={`url(#${markerId})`}
          />
        ))}
        {layout.boxes.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="2" className="diagram__box" />
            {b.label.map((line, j) => (
              <text
                key={`l${String(j)}`}
                x={b.x + m.padX}
                y={b.y + m.padY + m.labelSize * (j * m.lineGap + 1.05)}
                className="diagram__label"
              >
                {line}
              </text>
            ))}
            {b.note.map((line, j) => (
              <text
                key={`n${String(j)}`}
                x={b.x + m.padX}
                y={
                  b.y +
                  m.padY +
                  b.label.length * m.labelSize * m.lineGap +
                  m.noteSize * (j * m.lineGap + 1.05)
                }
                className="diagram__note"
              >
                {line}
              </text>
            ))}
          </g>
        ))}
      </svg>
      <figcaption>
        <span className="diagram__title">{diagram.title}</span>
        {diagram.caption && <span> — {diagram.caption}</span>}
      </figcaption>
    </figure>
  )
}

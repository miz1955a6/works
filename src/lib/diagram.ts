/**
 * 設計図（構成図・画面の流れ）の配置計算。描画から切り離した純粋関数で、幅を受け取って座標を返す。
 *
 * - layers: 段（lane）を上から下へ積む。段の中の箱は横に並べるだけ。段の間に下向きの矢印。
 * - flow: 段の中の箱を矢印でつなぐ。狭い幅では縦一列に並べる。
 */

export interface DiagramNode {
  label: string
  note?: string
}

export interface DiagramLane {
  title: string
  nodes: readonly DiagramNode[]
}

export interface Diagram {
  kind: 'layers' | 'flow'
  title: string
  caption?: string
  lanes: readonly DiagramLane[]
}

export interface Box {
  x: number
  y: number
  w: number
  h: number
  label: string[]
  note: string[]
}

export interface LaneTitle {
  x: number
  y: number
  text: string
}

/** 折れ線の矢印。最後の点に矢じりを付ける */
export type Arrow = readonly (readonly [number, number])[]

export interface DiagramLayout {
  width: number
  height: number
  boxes: Box[]
  titles: LaneTitle[]
  arrows: Arrow[]
}

export const METRICS = {
  labelSize: 13.5,
  noteSize: 11,
  lineGap: 1.45,
  padX: 10,
  padY: 10,
  gapX: 26,
  gapY: 18,
  laneTitle: 22,
  laneGap: 34,
} as const

/** 文字の幅を、全角 1・半角 0.56 で見積もる */
export function textUnits(text: string): number {
  let u = 0
  for (const ch of text) u += ch.charCodeAt(0) < 0x2000 ? 0.56 : 1
  return u
}

/**
 * 箱の幅に収まるように行を分ける。半角の語はなるべく途中で切らない。
 */
export function wrapText(text: string, maxUnits: number): string[] {
  if (maxUnits <= 1) return [text]
  // 半角の語（空白を含まない連続）と、全角 1 文字ずつに分ける
  const tokens = text.match(/[\x20-\x7e]+|./gu) ?? []
  const lines: string[] = []
  let line = ''
  let units = 0
  const push = () => {
    if (line.trim()) lines.push(line.trim())
    line = ''
    units = 0
  }
  for (const token of tokens) {
    const tu = textUnits(token)
    if (tu > maxUnits) {
      // 長すぎる語は文字単位で切る
      for (const ch of token) {
        const cu = textUnits(ch)
        if (units + cu > maxUnits) push()
        line += ch
        units += cu
      }
      continue
    }
    if (units + tu > maxUnits) push()
    // 行頭の空白は捨てる
    if (units === 0 && token.startsWith(' ')) {
      const t = token.trimStart()
      line += t
      units += textUnits(t)
    } else {
      line += token
      units += tu
    }
  }
  push()
  return lines.length > 0 ? lines : ['']
}

function columnsFor(kind: Diagram['kind'], width: number, count: number): number {
  if (kind === 'flow' && width < 520) return 1
  const max = width < 400 ? 2 : width < 560 ? 3 : 4
  return Math.max(1, Math.min(count, max))
}

export function layoutDiagram(diagram: Diagram, width: number): DiagramLayout {
  const m = METRICS
  const boxes: Box[] = []
  const titles: LaneTitle[] = []
  const arrows: Arrow[] = []
  let y = 0
  let prevBottom: { x: number; y: number } | null = null

  for (const lane of diagram.lanes) {
    titles.push({ x: 0, y: y + m.laneTitle - 8, text: lane.title })
    y += m.laneTitle
    const n = lane.nodes.length
    const cols = columnsFor(diagram.kind, width, n)
    const gap = diagram.kind === 'flow' ? m.gapX : m.gapX * 0.5
    const w = (width - gap * (cols - 1)) / cols
    const labelUnits = (w - m.padX * 2) / m.labelSize
    const noteUnits = (w - m.padX * 2) / m.noteSize

    const laneBoxes: Box[] = []
    const laneTop = y
    for (let row = 0; row * cols < n; row++) {
      const items = lane.nodes.slice(row * cols, row * cols + cols)
      const prepared = items.map((node) => ({
        label: wrapText(node.label, labelUnits),
        note: node.note ? wrapText(node.note, noteUnits) : [],
      }))
      const h = Math.max(
        ...prepared.map(
          (p) =>
            m.padY * 2 +
            p.label.length * m.labelSize * m.lineGap +
            p.note.length * m.noteSize * m.lineGap,
        ),
      )
      // 最後の行の箱が少ないときは中央に寄せる（flow は左から）
      const offset = diagram.kind === 'layers' ? ((cols - items.length) * (w + gap)) / 2 : 0
      prepared.forEach((p, i) => {
        const box: Box = { x: offset + i * (w + gap), y, w, h, label: p.label, note: p.note }
        boxes.push(box)
        laneBoxes.push(box)
      })
      y += h + m.gapY
    }
    y -= m.gapY

    if (prevBottom) {
      const cx = width / 2
      arrows.push([
        [cx, prevBottom.y + 4],
        [cx, laneTop - m.laneTitle + 2],
      ])
    }

    if (diagram.kind === 'flow') {
      for (let i = 1; i < laneBoxes.length; i++) {
        const a = laneBoxes[i - 1]
        const b = laneBoxes[i]
        if (!a || !b) continue
        if (Math.abs(a.y - b.y) < 1) {
          const cy = a.y + Math.min(a.h, b.h) / 2
          arrows.push([
            [a.x + a.w + 3, cy],
            [b.x - 3, cy],
          ])
        } else if (cols === 1) {
          arrows.push([
            [a.x + a.w / 2, a.y + a.h + 3],
            [b.x + b.w / 2, b.y - 3],
          ])
        } else {
          // 行の折り返し: 前の箱の下から、行間を通って次の箱の上へ
          const midY = a.y + a.h + m.gapY / 2
          arrows.push([
            [a.x + a.w / 2, a.y + a.h + 3],
            [a.x + a.w / 2, midY],
            [b.x + b.w / 2, midY],
            [b.x + b.w / 2, b.y - 3],
          ])
        }
      }
    }

    prevBottom = { x: width / 2, y }
    y += m.laneGap
  }

  return { width, height: Math.ceil(y - m.laneGap + 2), boxes, titles, arrows }
}

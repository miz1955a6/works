import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => {
  cleanup()
})

// jsdom は Canvas を実装していないので、描画は行わない（コンポーネントは null を受けて何もしない）
HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as never

// ScrollRestoration が呼ぶが、jsdom には無い
window.scrollTo = vi.fn() as never

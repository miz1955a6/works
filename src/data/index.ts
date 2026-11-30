import { TIERS, type Tier, type Work } from './types'
import { works } from './works'

export { works }
export * from './types'

export function findWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug)
}

export function worksByTier(tier: Tier, source: readonly Work[] = works): Work[] {
  return source.filter((w) => w.tier === tier)
}

export function groupedWorks(source: readonly Work[] = works): { tier: Tier; works: Work[] }[] {
  return TIERS.map((tier) => ({ tier, works: worksByTier(tier, source) })).filter(
    (g) => g.works.length > 0,
  )
}

/** 一覧の並び順で、前後の作品を返す */
export function neighbors(
  slug: string,
  source: readonly Work[] = works,
): { prev?: Work; next?: Work } {
  const ordered = groupedWorks(source).flatMap((g) => g.works)
  const i = ordered.findIndex((w) => w.slug === slug)
  if (i < 0) return {}
  return { prev: ordered[i - 1], next: ordered[i + 1] }
}

/** public/ に置いたファイルへの URL（base パスを付ける） */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

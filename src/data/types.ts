/** 作品の区分。並び順もこの順にする。 */
export const TIERS = ['featured', 'listed', 'introOnly'] as const
export type Tier = (typeof TIERS)[number]

export const TIER_LABELS: Record<Tier, { title: string; en: string; description: string }> = {
  featured: {
    title: '主な作品',
    en: 'selected works',
    description: '設計の判断から品質の確かめ方まで、詳しく紹介しています。',
  },
  listed: {
    title: 'そのほかの作品',
    en: 'other works',
    description: '小さな作品やツール、教材です。',
  },
  introOnly: {
    title: '覚え書き',
    en: 'notes',
    description: 'コードは公開せず、内容と考え方だけを紹介しています。',
  },
}

export type AiTool = 'Claude Code' | 'Codex' | 'ChatGPT'

/** 画面の画像・GIF・動画。src は public/ からの相対パス（先頭に / を付けない）。 */
export interface Media {
  kind: 'image' | 'video'
  src: string
  alt: string
  caption?: string
}

export interface Link {
  label: string
  url: string
}

export interface Work {
  slug: string
  title: string
  /** 作品名の補足（例: リポジトリ名や読み） */
  subtitle?: string
  tier: Tier
  /** 一言で（何を作ったか） */
  tagline: string
  /** 概要。段落ごとに分ける */
  summary: string[]
  tech: string[]
  /** 公開URL・リポジトリなど。ここに入れたものだけがページに出る */
  links?: Link[]
  /** 目録に出すサムネイル（public/ からの相対パス、16:10）。無ければ題名の頭文字を出す */
  thumb?: string
  /** 画面。空なら公開版では枠を出さない */
  media?: Media[]
  /** 設計で決めたこと */
  decisions?: string[]
  /** 自分の役割 */
  role?: string[]
  ai: {
    tools: AiTool[]
    description: string[]
  }
  /** 品質の担保 */
  quality?: string[]
  /** AIの出力を検証して直した例（記録があるものだけ） */
  fixes?: string[]
  /** 未完成の作品の現状（できていること・残っていること） */
  status?: string
  /** 根拠にした記録の名前（設計文書、振り返りなど） */
  sources?: string[]
}

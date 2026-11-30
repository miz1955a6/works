/**
 * 「作り方」ページの内容。重要な事項だけを短く書く。
 * 材料: ai-dev-playbook（標準 v1.12.1、振り返り3件、決定記録19件）、PunchLog と DSStudy の振り返り。
 */

export interface ProcessSection {
  id: string
  title: string
  lead: string
  bullets?: string[]
  /** 2列の表（見出し行つき） */
  table?: { head: [string, string]; rows: [string, string][] }
  /** 手順の流れ（矢印でつないで表示） */
  flow?: string[]
}

export const processIntro = {
  title: '決めてから任せ、確かめてから出す。',
  paragraphs: [
    '実装の多くはコーディングエージェント（Claude Code、Codex）に任せています。そのぶん自分は、次の4つに力を入れています。',
  ],
}

export const processSections: ProcessSection[] = [
  {
    id: 'decide-first',
    title: '作る前に決める',
    lead: '何を作り、何を作らないかを、実装の前に文書で決めます。',
    bullets: [
      '範囲外にするものも書く（PunchLog では有給・シフト・給与計算を範囲外にした）',
      '設計の判断は、理由と一緒に ADR（設計判断記録）に残す',
    ],
  },
  {
    id: 'small-steps',
    title: '小さく任せる',
    lead: '1つの課題を1つの PR にし、人が確認できる大きさで進めます。',
    flow: ['課題', 'テストを書く', '実装', 'レビュー', 'CI', 'マージ'],
    bullets: ['大事なロジックはテストを先に書き、失敗を確かめてから実装させる'],
  },
  {
    id: 'boundaries',
    title: '任せる範囲を決めておく',
    lead: 'AIに任せることと、必ず人が判断することを、先に分けておきます。',
    table: {
      head: ['作業', '誰が決めるか'],
      rows: [
        ['コミット・PR の作成', 'AI に任せる'],
        ['設計を覆す・範囲を変える', '作業を止めて人に聞く'],
        ['main への直接 push・データの破棄', '必ず人が確認する'],
      ],
    },
    bullets: [
      '大事なルールは文書に書くだけでなく、機械で止まる形にする（文書に書いただけでは、同じ事故が再発したため）',
    ],
  },
  {
    id: 'second-eyes',
    title: '別の目で確かめる',
    lead: '同じAIに見直させても同じ思い込みを通してしまうので、確かめ方を変えます。',
    bullets: [
      '作ったAIとは別のレビュー役に通す。意味の誤りの多くを最初に見つけたのはここだった',
      '文書の数字や断定は、コードや実行結果に当てて確かめる',
      '実機で触って直させる（PictureEditor では、iPhone で写真が開けない不具合を見つけた）',
    ],
  },
]

/** 締めのひとこと */
export const processOutro =
  '案件ごとに振り返りを書き、見つかったことを次の案件のルールに反映しています。'

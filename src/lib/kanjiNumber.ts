const DIGITS = ['〇', '壱', '弐', '参', '肆', '伍', '陸', '漆', '捌', '玖'] as const

/** 1〜99 を大字で書く（例: 1 → 壱、12 → 拾弐） */
export function kanjiNumber(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > 99) return String(n)
  const tens = Math.floor(n / 10)
  const ones = n % 10
  const head = tens === 0 ? '' : tens === 1 ? '拾' : `${DIGITS[tens] ?? ''}拾`
  return head + (ones === 0 ? '' : (DIGITS[ones] ?? ''))
}

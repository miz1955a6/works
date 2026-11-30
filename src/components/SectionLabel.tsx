/** 縦書きの章見出し（其の一 ・ 主な作品 ・ selected works） */
export function SectionLabel({
  num,
  title,
  en,
  id,
  as: Tag = 'h2',
}: {
  num: string
  title: string
  en: string
  id?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <header className="label" data-reveal>
      <span className="label__num">{num}</span>
      <Tag className="label__title" id={id}>
        {title}
      </Tag>
      <span className="label__en">{en}</span>
    </header>
  )
}

export function TechList({ items, limit }: { items: readonly string[]; limit?: number }) {
  const shown = limit ? items.slice(0, limit) : items
  const rest = items.length - shown.length
  return (
    <ul className="tech-list" aria-label="使用技術">
      {shown.map((t) => (
        <li key={t}>{t}</li>
      ))}
      {rest > 0 && <li className="tech-list__more">ほか{rest}</li>}
    </ul>
  )
}

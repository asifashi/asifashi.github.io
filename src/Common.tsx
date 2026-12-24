export function Heading({ caption, title }: { caption: string; title: string }) {
  return <div className="section-title">
    <span className="eyebrow">{caption}</span>
    <h2>{title}<em>.</em></h2>
  </div>
}

export function Tags({ tags }: { tags: string[] }) {
  return <ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
}

export function Notes({ items }: { items: string[] }) {
  return <ul className="notes">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export default function ServiceCard({ number, title, copy, price, onBook }) {
  return <article className="service-card">
    <span className="eyebrow">{number}</span>
    <div><h3>{title}</h3><p>{copy}</p></div>
    <div className="service-meta"><span>{price}</span><button onClick={onBook}>Explore ↗</button></div>
  </article>
}

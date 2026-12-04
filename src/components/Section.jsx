// A page section with a heading and an optional short introduction.
// Reuse it for every block of the page so spacing stays consistent.
export default function Section({ id, title, intro, children }) {
  const titleId = `${id}-title`

  return (
    <section className="section" id={id} aria-labelledby={titleId}>
      <div className="container">
        <header className="section-head">
          <h2 id={titleId}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

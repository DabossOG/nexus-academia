import { UniversityIcon } from './Icons.jsx'

// Shows one university. A university with status "soon" is a placeholder.
export default function UniversityCard({ university, courseCount, materialCount }) {
  if (university.status === 'soon') {
    return (
      <article className="uni-card uni-card--soon">
        <div className="uni-icon">
          <UniversityIcon size={26} />
        </div>
        <div className="uni-body">
          <h3>{university.shortName} coming soon</h3>
          <p>{university.description}</p>
        </div>
      </article>
    )
  }

  return (
    <article className="uni-card">
      <div className="uni-icon">
        <UniversityIcon size={26} />
      </div>
      <div className="uni-body">
        <span className="badge badge--live">Available now</span>
        <h3>{university.shortName}</h3>
        <p className="uni-name">{university.name}</p>
        <p className="uni-location">{university.location}</p>

        <dl className="uni-stats">
          <div>
            <dt>Courses</dt>
            <dd>{courseCount}</dd>
          </div>
          <div>
            <dt>Materials</dt>
            <dd>{materialCount}</dd>
          </div>
        </dl>

        {/* Temporary link. It will point to the FUTMinna departments page later. */}
        <a className="button button--primary" href="#recent">
          See recent materials
        </a>
      </div>
    </article>
  )
}

import { FileIcon } from './Icons.jsx'

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

// One row in the "Recently added" list.
export default function MaterialCard({ material }) {
  const typeClass = 'badge--' + material.type.toLowerCase().replace(/\s+/g, '-')

  return (
    <li className="material">
      <div className="material-icon">
        <FileIcon />
      </div>
      <div className="material-main">
        <h3 className="material-title">{material.title}</h3>
        <p className="material-course">
          {material.courseCode}, {material.department}
        </p>
        <div className="material-meta">
          <span className={'badge ' + typeClass}>{material.type}</span>
          <span>Session {material.session}</span>
          <span>{material.sizeMB.toFixed(1)} MB</span>
          <span>Added {formatDate(material.addedOn)}</span>
        </div>
      </div>
    </li>
  )
}

import { useState } from 'react'
import { SearchIcon } from './Icons.jsx'

const EXAMPLES = ['MTH 101', 'GST 111', 'PHY 101']

// Lower-case and remove spaces/punctuation so "MTH101" and "mth 101" match.
function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '')
}

// Finds courses by code (partial allowed) or by words in the title.
export function searchCourses(courses, query, limit = 8) {
  const trimmed = query.trim()
  const compact = normalize(trimmed)
  if (!compact) return []

  const words = trimmed.toLowerCase().split(/\s+/)

  return courses
    .filter((course) => {
      const codeMatches = normalize(course.code).includes(compact)
      const title = course.title.toLowerCase()
      const titleMatches = words.every((word) => title.includes(word))
      return codeMatches || titleMatches
    })
    .slice(0, limit)
}

export default function SearchBox({ courses }) {
  const [query, setQuery] = useState('')
  const hasQuery = query.trim().length > 0
  const results = searchCourses(courses, query)

  return (
    <div className="search-wrap">
      <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
        <label className="visually-hidden" htmlFor="course-search">
          Search by course code or title
        </label>
        <span className="search-icon">
          <SearchIcon />
        </span>
        <input
          id="course-search"
          className="search-input"
          type="search"
          inputMode="search"
          autoComplete="off"
          placeholder="Course code or title"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button className="search-button" type="submit">
          Search
        </button>
      </form>

      <div className="examples">
        <span>Try</span>
        {EXAMPLES.map((code) => (
          <button key={code} type="button" className="chip" onClick={() => setQuery(code)}>
            {code}
          </button>
        ))}
      </div>

      <div className="results-area" aria-live="polite">
        {hasQuery && results.length > 0 && (
          <>
            <p className="results-count">
              {results.length} {results.length === 1 ? 'course' : 'courses'} found
            </p>
            <ul className="results">
              {results.map((course) => (
                <li key={course.id} className="result">
                  <span className="result-code">{course.code}</span>
                  <span className="result-title">{course.title}</span>
                  <span className="result-meta">
                    {course.department}, {course.level} Level, {course.semester} Semester
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}

        {hasQuery && results.length === 0 && (
          <p className="results-empty">
            No course matches “{query.trim()}”. Check the code or try a word from the title.
          </p>
        )}
      </div>
    </div>
  )
}

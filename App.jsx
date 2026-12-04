import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Section from './components/Section.jsx'
import SearchBox from './components/SearchBox.jsx'
import UniversityCard from './components/UniversityCard.jsx'
import MaterialCard from './components/MaterialCard.jsx'
import { universities, courses, materials } from './data/sampleData.js'

// Newest first, six at most. Dates use YYYY-MM-DD so text sorting works.
const recentMaterials = [...materials]
  .sort((a, b) => b.addedOn.localeCompare(a.addedOn))
  .slice(0, 6)

export default function App() {
  return (
    <div id="top">
      <Header />

      <main>
        <section className="hero" id="search" aria-labelledby="hero-title">
          <div className="container">
            <h1 id="hero-title">Every material for your course, in one tap.</h1>
            <p className="hero-lead">
              Lecture notes, past questions and study guides for FUTMinna, organised by
              department, level and semester.
            </p>
            <SearchBox courses={courses} />
          </div>
        </section>

        <Section
          id="universities"
          title="Browse by university"
          intro="Pick your university to find its departments, levels and courses."
        >
          <div className="uni-grid">
            {universities.map((university) => (
              <UniversityCard
                key={university.id}
                university={university}
                courseCount={courses.length}
                materialCount={materials.length}
              />
            ))}
          </div>
        </Section>

        <Section
          id="recent"
          title="Recently added"
          intro="The newest notes, past questions and guides."
        >
          <ul className="material-list">
            {recentMaterials.map((material) => (
              <MaterialCard key={material.id} material={material} />
            ))}
          </ul>
          <p className="note">These are sample materials, shown for design preview only.</p>
        </Section>

        <Section
          id="about"
          title="About Nexus Academia"
          intro="Nexus Academia is a library of academic PDFs, organised the way students look for them: university, department, level, semester and course. We are starting with FUTMinna."
        >
          <div className="info-grid">
            <div className="info-block" id="contact">
              <h3>Contact</h3>
              {/* TODO: replace with the real contact email before launch. */}
              <p>
                Want to share a material or report a file? Write to{' '}
                <a href="mailto:hello@nexusacademia.example">hello@nexusacademia.example</a>.
              </p>
            </div>
            <div className="info-block" id="disclaimer">
              <h3>Disclaimer</h3>
              <p>
                Nexus Academia is an independent project and is not an official university
                website. Materials are shared for study. If you own a file and want it
                removed, contact us and we will take it down.
              </p>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  )
}

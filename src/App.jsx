import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { FeatureSection } from './components/FeatureSection'
import { CurriculumMap } from './components/CurriculumMap'
import { Footer } from './components/Footer'

import coursesImg from './assets/card-courses.png'
import labsImg from './assets/card-labs.png'
import filmsImg from './assets/card-films.png'
import audioImg from './assets/card-audio.png'

import './App.css'

// Data passed into FeatureSection (easy to edit or move to an API later)
const FEATURE_ITEMS = [
  {
    id: 'courses',
    title: 'Courses & Masters',
    description: 'Structured seminars and timeless lessons taught by dedicated scholars.',
    count: '48 seminars',
    image: coursesImg,
    trackId: 'philosophy',
  },
  {
    id: 'labs',
    title: 'Interactive Labs',
    description: 'Hands-on visual experiments, notebooks, and guided scientific exercises.',
    count: '32 labs',
    image: labsImg,
    trackId: 'sciences',
  },
  {
    id: 'films',
    title: 'Documentaries & Films',
    description: 'Cinematic explorations, archival reels, and field dispatches from around the world.',
    count: '64 films',
    image: filmsImg,
    trackId: 'cinema',
  },
  {
    id: 'audio',
    title: 'Audiobooks & Soundscapes',
    description: 'Long-form essays, narrated classics, and atmospheric listening rooms.',
    count: '42 editions',
    image: audioImg,
    trackId: 'literature',
  },
]

// Root component: simply composes the reusable sections of the page
export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFeature, setSelectedFeature] = useState(null)
  const [selectedTrackId, setSelectedTrackId] = useState('philosophy')

  // Filter feature cards when the user types in the Navbar search bar
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const visibleFeatures = FEATURE_ITEMS.filter(
    (item) =>
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery),
  )

  // Selecting a card also highlights its linked node on the Curriculum Map
  function handleSelectFeature(item) {
    setSelectedFeature(item)
    setSelectedTrackId(item.trackId)
  }

  return (
    <div className="page-backdrop" id="top">
      <div className="page-shell">
        <Navbar onSearch={setSearchQuery} />

        <main>
          <Hero />

          <section className="discovery-band container-inner" id="explore" aria-label="Explore Ateion">
            <div className="discovery-band__grid">
              <FeatureSection
                title="Inside Ateion"
                subtitle="Selected with intention. Worth your time, by design."
                items={visibleFeatures}
                selectedId={selectedFeature ? selectedFeature.id : null}
                onSelectFeature={handleSelectFeature}
              />

              <CurriculumMap
                selectedTrackId={selectedTrackId}
                onSelectTrack={setSelectedTrackId}
              />
            </div>

            {selectedFeature && (
              <div className="selected-banner" role="status">
                <span>
                  Selected: <strong>{selectedFeature.title}</strong> — {selectedFeature.description}
                </span>
                <button
                  type="button"
                  className="selected-banner__clear"
                  onClick={() => setSelectedFeature(null)}
                >
                  Clear ×
                </button>
              </div>
            )}
          </section>
        </main>

        <Footer />
      </div>
    </div>
  )
}

import './CurriculumMap.css'

const CURRICULUM_NODES = [
  {
    id: 'history',
    label: 'History & Classics',
    color: '#c9805d',
    cx: 132,
    cy: 92,
    r: 10,
    worksCount: 34,
    description: 'Ancient letters, trade routes, civic memory, and primary archival texts.',
  },
  {
    id: 'sciences',
    label: 'Natural Sciences',
    color: '#6b8e78',
    cx: 214,
    cy: 112,
    r: 8.5,
    worksCount: 41,
    description: 'Observational biology, early optics, cosmology, and hands-on lab notes.',
  },
  {
    id: 'cinema',
    label: 'Cinema & Fieldwork',
    color: '#5c7a82',
    cx: 210,
    cy: 170,
    r: 7.5,
    worksCount: 28,
    description: 'Slow documentaries, cultural essays, and visual storytelling from the field.',
  },
  {
    id: 'literature',
    label: 'Literature & Sound',
    color: '#d6a65d',
    cx: 158,
    cy: 194,
    r: 9,
    worksCount: 39,
    description: 'Spoken essays, poetry collections, and spatial acoustic recordings.',
  },
  {
    id: 'philosophy',
    label: 'Philosophy & Ethics',
    color: '#b55e3b',
    cx: 148,
    cy: 134,
    r: 11.5,
    worksCount: 26,
    description: 'The central hub linking attention, reasoning, virtue, and everyday craft.',
  },
  {
    id: 'design',
    label: 'Design & Craft',
    color: '#d29e8a',
    cx: 74,
    cy: 138,
    r: 8,
    worksCount: 18,
    description: 'Typography, architecture, bookbinding, and enduring material systems.',
  },
]

// Interactive orbital diagram letting learners explore connected disciplines
export function CurriculumMap({ selectedTrackId, onSelectTrack }) {
  const activeNode =
    CURRICULUM_NODES.find((node) => node.id === selectedTrackId) || CURRICULUM_NODES[4]

  return (
    <div className="notched-panel curriculum-map" id="curriculum-map">
      <span className="notched-panel__corner notched-panel__corner--tl" aria-hidden="true" />
      <span className="notched-panel__corner notched-panel__corner--tr" aria-hidden="true" />
      <span className="notched-panel__corner notched-panel__corner--bl" aria-hidden="true" />
      <span className="notched-panel__corner notched-panel__corner--br" aria-hidden="true" />

      <div className="notched-panel__inner curriculum-map__inner">
        <h2 className="curriculum-map__title">Interactive Curriculum Map</h2>

        <div className="curriculum-map__canvas">
          <svg
            className="curriculum-map__svg"
            viewBox="0 0 290 245"
            fill="none"
            role="group"
            aria-label="Interactive orbital curriculum map of disciplines"
          >
            {/* Concentric tilted orbits */}
            <ellipse
              cx="145"
              cy="132"
              rx="116"
              ry="68"
              transform="rotate(-22 145 132)"
              stroke="#9B9486"
              strokeWidth="1.05"
              opacity="0.72"
            />
            <ellipse
              cx="145"
              cy="132"
              rx="84"
              ry="49"
              transform="rotate(-22 145 132)"
              stroke="#9B9486"
              strokeWidth="1"
              opacity="0.68"
            />
            <ellipse
              cx="145"
              cy="132"
              rx="50"
              ry="29"
              transform="rotate(-22 145 132)"
              stroke="#9B9486"
              strokeWidth="1"
              opacity="0.62"
            />
            <circle
              cx="145"
              cy="132"
              r="96"
              stroke="#CFC4B0"
              strokeWidth="0.9"
              strokeDasharray="3 5"
            />

            {/* Decorative twinkling stars */}
            <path
              className="curriculum-map__star curriculum-map__star--1"
              d="M56 108L58 113L63 115L58 117L56 122L54 117L49 115L54 113L56 108Z"
              fill="#D6A65D"
            />
            <path
              className="curriculum-map__star curriculum-map__star--2"
              d="M242 140L244 144L248 146L244 148L242 152L240 148L236 146L240 144L242 140Z"
              fill="#C9805D"
            />
            <circle cx="96" cy="186" r="2.2" fill="#6F8F7D" opacity="0.82" />
            <circle cx="222" cy="74" r="2.4" fill="#D6A65D" opacity="0.82" />

            {/* Interactive discipline nodes */}
            {CURRICULUM_NODES.map((node) => {
              const isSelected = node.id === activeNode.id

              return (
                <g
                  key={node.id}
                  className="curriculum-node"
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.label}: ${node.worksCount} works`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectTrack(node.id)}
                  onMouseEnter={() => onSelectTrack(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      onSelectTrack(node.id)
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      className="curriculum-node__pulse"
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r + 6}
                      fill={node.color}
                    />
                  )}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={node.r}
                    fill={node.color}
                    stroke={isSelected ? '#1C2C27' : '#35413C'}
                    strokeWidth={isSelected ? 1.85 : 1.15}
                  />
                  <circle
                    cx={node.cx - 2.2}
                    cy={node.cy - 2.2}
                    r={Math.max(2, node.r * 0.25)}
                    fill="#FFFDF8"
                    opacity="0.48"
                  />
                </g>
              )
            })}
          </svg>
        </div>

        {/* Live description for the currently selected node */}
        <div className="curriculum-map__detail" aria-live="polite">
          <div className="curriculum-map__detail-head">
            <span
              className="curriculum-map__dot"
              style={{ backgroundColor: activeNode.color }}
              aria-hidden="true"
            />
            <strong className="curriculum-map__detail-title">{activeNode.label}</strong>
            <span className="curriculum-map__detail-count">{activeNode.worksCount} works</span>
          </div>
          <p className="curriculum-map__detail-text">{activeNode.description}</p>
        </div>
      </div>
    </div>
  )
}

import { FeatureCard } from './FeatureCard'
import './FeatureSection.css'

// Reusable notched-corner section that displays a grid of FeatureCard components
export function FeatureSection({
  title,
  subtitle,
  items,
  selectedId,
  onSelectFeature,
}) {
  return (
    <div className="notched-panel feature-section">
      {/* Curved inverted corners matching the reference bookplate style */}
      <span className="notched-panel__corner notched-panel__corner--tl" aria-hidden="true" />
      <span className="notched-panel__corner notched-panel__corner--tr" aria-hidden="true" />
      <span className="notched-panel__corner notched-panel__corner--bl" aria-hidden="true" />
      <span className="notched-panel__corner notched-panel__corner--br" aria-hidden="true" />

      <div className="notched-panel__inner">
        <div className="feature-section__header">
          <h2 className="feature-section__title">{title}</h2>
          <p className="feature-section__subtitle">{subtitle}</p>
        </div>

        {items.length > 0 ? (
          <div className="feature-section__grid">
            {items.map((item) => (
              <FeatureCard
                key={item.id}
                image={item.image}
                title={item.title}
                description={item.description}
                count={item.count}
                isActive={selectedId === item.id}
                onSelect={() => onSelectFeature(item)}
              />
            ))}
          </div>
        ) : (
          <p className="feature-section__empty">
            No categories matched your search. Try “courses”, “labs”, “films”, or “audio”.
          </p>
        )}
      </div>
    </div>
  )
}

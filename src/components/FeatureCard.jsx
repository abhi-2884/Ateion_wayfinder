import './FeatureCard.css'

// Reusable card displaying a rounded photo, title, short description, and item count
export function FeatureCard({ image, title, description, count, isActive, onSelect }) {
  return (
    <button
      type="button"
      className={`feature-card ${isActive ? 'feature-card--active' : ''}`}
      onClick={onSelect}
      aria-pressed={isActive}
    >
      <div className="feature-card__media">
        <img
          src={image}
          alt={title}
          className="feature-card__image"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="feature-card__body">
        <h3 className="feature-card__title">{title}</h3>
        <p className="feature-card__description">{description}</p>
        {count && <span className="feature-card__meta">{count}</span>}
      </div>
    </button>
  )
}

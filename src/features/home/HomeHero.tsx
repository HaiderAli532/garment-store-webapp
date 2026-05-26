import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/constants/routes'
import { Link } from 'react-router-dom'

const perks = [
  { label: 'Premium fabrics', detail: 'Soft & durable' },
  { label: 'Easy sizing', detail: 'Free size guide', to: ROUTES.sizeGuide },
  { label: 'Fast dispatch', detail: '2–4 business days' },
]

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-glow home-hero-glow--gold" aria-hidden />
      <div className="home-hero-glow home-hero-glow--blue" aria-hidden />

      <div className="home-hero-grid">
        <div className="home-hero-copy">
          <p className="hero-overline">Spring–Summer 2026</p>
          <h1 id="home-hero-title" className="home-hero-title">
            New Collection for{' '}
            <span className="home-hero-title-accent">Little Stars</span>
          </h1>
          <p className="home-hero-lead">
            Playful silhouettes, premium fabrics, and trend-forward outfits crafted for every little
            adventure—from first steps to playground champions.
          </p>
          <div className="home-hero-actions">
            <Link to={ROUTES.products}>
              <Button size="lg">Shop Now</Button>
            </Link>
            <Link to={ROUTES.sizeGuide}>
              <Button size="lg" variant="heroOutline">
                Size Guide
              </Button>
            </Link>
          </div>
        </div>

        <div className="home-hero-visual">
          <div className="home-hero-image-frame">
            <img
              src="https://images.pexels.com/photos/3661550/pexels-photo-3661550.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Kids wearing seasonal fashion"
              className="home-hero-image"
              loading="eager"
              fetchPriority="high"
            />
            <div className="home-hero-badge">
              <span className="home-hero-badge-label">New arrivals</span>
              <span className="home-hero-badge-value">SS26</span>
            </div>
          </div>
        </div>
      </div>

      <ul className="home-hero-perks">
        {perks.map((perk) => (
          <li key={perk.label} className="home-hero-perk">
            {perk.to ? (
              <Link to={perk.to} className="home-hero-perk-link">
                <span className="home-hero-perk-label">{perk.label}</span>
                <span className="home-hero-perk-detail">{perk.detail}</span>
              </Link>
            ) : (
              <>
                <span className="home-hero-perk-label">{perk.label}</span>
                <span className="home-hero-perk-detail">{perk.detail}</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

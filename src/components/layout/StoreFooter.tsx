import { STORE_CONTACT } from '@/constants/storeContact'
import { ROUTES } from '@/constants/routes'
import { Link } from 'react-router-dom'

const footerLinks = [
  { to: ROUTES.home, label: 'Home' },
  { to: ROUTES.products, label: 'Shop' },
  { to: ROUTES.sizeGuide, label: 'Size Guide' },
  { to: ROUTES.cart, label: 'Cart' },
]

export function StoreFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="store-footer">
      <div className="store-footer-glow store-footer-glow--gold" aria-hidden />
      <div className="store-footer-glow store-footer-glow--blue" aria-hidden />

      <div className="store-footer-inner">
        <div className="store-footer-top">
          <div className="store-footer-columns">
            <div className="store-footer-brand">
              <Link to={ROUTES.home} className="store-footer-logo">
                Little <span className="store-footer-logo-accent">Styles</span>
              </Link>
              <p className="store-footer-tagline">
                Premium kids garments for every little adventure.
              </p>
            </div>

            <div>
              <p className="store-footer-heading">Quick links</p>
              <nav className="store-footer-nav" aria-label="Footer">
                {footerLinks.map((link) => (
                  <Link key={link.to} to={link.to} className="store-footer-link">
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className="store-footer-heading">Contact us</p>
              <ul className="store-footer-contact">
                <li>
                  <span className="store-footer-contact-label">Email</span>
                  <a href={`mailto:${STORE_CONTACT.email}`} className="store-footer-contact-value">
                    {STORE_CONTACT.email}
                  </a>
                </li>
                <li>
                  <span className="store-footer-contact-label">Phone</span>
                  <a href={STORE_CONTACT.phoneHref} className="store-footer-contact-value">
                    {STORE_CONTACT.phone}
                  </a>
                </li>
                <li>
                  <span className="store-footer-contact-label">Address</span>
                  <address className="store-footer-contact-value not-italic">
                    {STORE_CONTACT.addressLine1}
                    <br />
                    {STORE_CONTACT.addressLine2}
                  </address>
                </li>
                <li>
                  <span className="store-footer-contact-label">Hours</span>
                  <span className="store-footer-contact-value">{STORE_CONTACT.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="store-footer-bottom">
          <p className="store-footer-copy">© {year} Little Styles. All rights reserved.</p>
          <p className="store-footer-overline">Crafted with care</p>
        </div>
      </div>
    </footer>
  )
}

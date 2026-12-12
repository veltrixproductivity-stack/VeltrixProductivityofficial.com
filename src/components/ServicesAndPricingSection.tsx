import { Check, Layers } from 'lucide-react';
import {
  CLIENT_CAPABILITIES,
  PRICING_TIERS,
  THIRD_PARTY_NOTES,
} from '../data/studioData';
import { playTapFeedback } from '../utils/feedback';

interface ServicesAndPricingSectionProps {
  onSelectTier: (tierId: string) => void;
}

export function ServicesAndPricingSection({
  onSelectTier,
}: ServicesAndPricingSectionProps) {
  return (
    <>
      {/* Client Web & App Services */}
      <section className="section-wrap" id="services" style={{ paddingBottom: 24 }}>
        <div className="section-title">
          <span>Client Solutions</span>
          <h2>Custom Websites, E-Commerce &amp; Admin Panels</h2>
          <p>
            End-to-end development for retail shops, brands, and businesses looking for
            Amazon-style storefronts, payment gateways, Google AdSense readiness, and
            custom domains.
          </p>
        </div>

        <div className="app-showcase">
          <div className="app-top">
            <div className="app-identity">
              <div className="studio-emblem-icon" aria-hidden="true">
                <Layers className="h-9 w-9" />
              </div>
              <div>
                <span className="app-badge badge-navy">
                  Web &amp; Mobile Development Studio
                </span>
                <h3>Full-Stack Business &amp; E-Commerce Architecture</h3>
                <p>
                  Built for smooth performance, mobile shoppers, and direct owner control
                </p>
              </div>
            </div>
            <div className="app-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  playTapFeedback(660, 0.045, 14);
                  onSelectTier('ecommerce');
                }}
              >
                Request Project Quote
              </button>
            </div>
          </div>

          <p className="app-desc">
            Whether you need an <strong>Amazon-style online store</strong> with your shop
            address, an easy <strong>Admin Panel</strong> to update stock and orders,{' '}
            <strong>Razorpay / Cashfree UPI payments</strong>, or{' '}
            <strong>Google AdSense monetization</strong>, we handle architecture, testing,
            and launch on your custom domain.
          </p>

          <div className="features-grid">
            {CLIENT_CAPABILITIES.map((cap) => (
              <div className="feat-box" key={cap.title}>
                <h4>{cap.title}</h4>
                <ul>
                  {cap.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing & Packages */}
      <section className="section-wrap" id="pricing" style={{ paddingTop: 28 }}>
        <div className="section-title">
          <span>Development Charges</span>
          <h2>Transparent Packages &amp; Third-Party Costs</h2>
          <p>
            One-time development fee based on project scope. Domain, hosting, and
            payment gateway accounts remain directly in your business name.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_TIERS.map((tier) => {
            const isFeatured = Boolean(tier.featured);
            return (
              <div
                key={tier.id}
                className={`pricing-card ${isFeatured ? 'featured' : ''}`}
              >
                <div>
                  <span
                    className="app-badge"
                    style={
                      isFeatured
                        ? {
                            background: 'rgba(212, 175, 55, 0.2)',
                            color: '#f3e5ab',
                            border: '1px solid rgba(212, 175, 55, 0.45)',
                          }
                        : {
                            background: '#f1f5f9',
                            color: '#0b192c',
                          }
                    }
                  >
                    {tier.tag} • {tier.timeline}
                  </span>

                  <h3
                    style={{
                      fontSize: '21px',
                      fontWeight: 800,
                      color: isFeatured ? '#ffffff' : 'var(--navy)',
                      marginTop: '6px',
                    }}
                  >
                    {tier.name}
                  </h3>

                  <div
                    style={{
                      fontSize: '28px',
                      fontWeight: 800,
                      marginTop: '10px',
                      marginBottom: '8px',
                      color: isFeatured ? '#f3e5ab' : 'var(--navy)',
                    }}
                  >
                    {tier.priceRange}
                  </div>

                  <p
                    style={{
                      fontSize: '14px',
                      color: isFeatured ? '#cbd5e1' : 'var(--muted)',
                      marginBottom: '18px',
                    }}
                  >
                    {tier.summary}
                  </p>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 22px 0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '9px',
                    }}
                  >
                    {tier.deliverables.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '8px',
                          fontSize: '13.8px',
                          color: isFeatured ? '#e2e8f0' : 'var(--text)',
                        }}
                      >
                        <Check
                          className="h-4 w-4 shrink-0"
                          style={{
                            marginTop: '3px',
                            color: isFeatured ? '#d4af37' : '#16a34a',
                          }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playTapFeedback(680, 0.045, 14);
                    onSelectTier(tier.id);
                  }}
                  style={{
                    width: '100%',
                    padding: '13px 18px',
                    borderRadius: '14px',
                    fontFamily: 'inherit',
                    fontSize: '14.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: isFeatured ? 'none' : '1px solid var(--border)',
                    background: isFeatured ? '#d4af37' : '#f8fafc',
                    color: '#0b192c',
                  }}
                >
                  Choose {tier.tag} →
                </button>
              </div>
            );
          })}
        </div>

        {/* Third-Party Client Costs Notice */}
        <div
          className="legal-doc"
          style={{ marginTop: '26px', boxShadow: '0 10px 28px rgba(15, 23, 42, 0.04)' }}
        >
          <div className="meta-strip" style={{ borderBottom: 'none' }}>
            {THIRD_PARTY_NOTES.map((item) => (
              <div className="meta-cell" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--muted)',
                    marginTop: '4px',
                    lineHeight: 1.45,
                  }}
                >
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

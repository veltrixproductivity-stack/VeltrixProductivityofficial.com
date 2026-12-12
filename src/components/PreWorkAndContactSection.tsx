import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, ShieldCheck } from 'lucide-react';
import {
  CLIENT_PREREQUISITES,
  PLAY_STORE_DEV_URL,
  PRE_WORK_STAGES,
  PRICING_TIERS,
  STUDIO_EMAIL,
} from '../data/studioData';
import { playTapFeedback } from '../utils/feedback';
import { StudioQrShareCard } from './StudioQrShareCard';

interface PreWorkAndContactSectionProps {
  selectedTierId: string;
  onTierChange: (tierId: string) => void;
  onOpenClientTerms: () => void;
}

const ADDON_OPTIONS = [
  'Owner Admin Panel (Products & Orders)',
  'Payment Gateway (Razorpay / Cashfree UPI)',
  'Google AdSense Setup & Policy Pages',
  'Custom Domain (.in / .com) + SSL',
  'Shop Address & Google Maps Locator',
  'Companion Android App / Play Store',
];

export function PreWorkAndContactSection({
  selectedTierId,
  onTierChange,
  onOpenClientTerms,
}: PreWorkAndContactSectionProps) {
  const [businessName, setBusinessName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [cityOrAddress, setCityOrAddress] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'Owner Admin Panel (Products & Orders)',
    'Payment Gateway (Razorpay / Cashfree UPI)',
    'Custom Domain (.in / .com) + SSL',
  ]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState('');

  const activeTier =
    PRICING_TIERS.find((t) => t.id === selectedTierId) || PRICING_TIERS[1];

  function toggleAddon(addon: string) {
    playTapFeedback(600, 0.035, 10);
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((item) => item !== addon) : [...prev, addon]
    );
  }

  function validateInputs(): boolean {
    if (!businessName.trim()) {
      setErrorMsg('Please enter your Business or Shop Name.');
      return false;
    }
    const trimmedContact = clientContact.trim();
    if (!trimmedContact || trimmedContact.length < 6) {
      setErrorMsg('Please enter a valid Phone/WhatsApp number or Email address.');
      return false;
    }
    setErrorMsg('');
    return true;
  }

  function buildBriefText(): string {
    return [
      'Project Inquiry — Veltrix Productivity',
      `Business / Shop Name: ${businessName.trim()}`,
      `Client Contact: ${clientContact.trim()}`,
      `Shop City / Address: ${cityOrAddress.trim() || 'Not specified'}`,
      `Selected Package: ${activeTier.name} (${activeTier.priceRange})`,
      `Required Features: ${selectedAddons.length > 0 ? selectedAddons.join(', ') : 'Standard package'}`,
      `Additional Notes: ${notes.trim() || 'None'}`,
    ].join('\n');
  }

  function handleEmailSubmit(e: FormEvent) {
    e.preventDefault();
    playTapFeedback(660, 0.045, 14);
    if (!validateInputs()) return;

    const subject = encodeURIComponent(
      `Project Inquiry: ${businessName.trim()} (${activeTier.tag})`
    );
    const body = encodeURIComponent(buildBriefText());
    setSubmittedNotice(
      'Your project brief is ready! Opening your email client or copy the brief below to send on WhatsApp.'
    );
    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
  }

  async function handleCopyBrief() {
    playTapFeedback(680, 0.045, 14);
    if (!validateInputs()) return;

    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setSubmittedNotice(
        'Project brief copied! Paste and send it via WhatsApp or Email to veltrixproductivity@gmail.com.'
      );
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setErrorMsg(
        `Clipboard access was blocked. Please email us directly at ${STUDIO_EMAIL}.`
      );
    }
  }

  return (
    <>
      {/* Pre-Work Terms & Process */}
      <section className="section-wrap" id="process" style={{ paddingTop: 12 }}>
        <div className="section-title">
          <span>Kaam Karne Se Pehle • Workflow</span>
          <h2>Before We Start: Payment Schedule &amp; Requirements</h2>
          <p>
            Clear milestone terms before starting any client project so design, pricing,
            KYC responsibilities, and final handover stay 100% transparent.
          </p>
        </div>

        <div className="app-showcase">
          <div className="app-top">
            <div className="app-identity">
              <div className="studio-emblem-icon" aria-hidden="true">
                <ShieldCheck className="h-9 w-9" />
              </div>
              <div>
                <span className="app-badge badge-navy">
                  40% • 30% • 30% Milestone Model
                </span>
                <h3>Project Kickoff &amp; Delivery Terms</h3>
                <p>Structured workflow from advance booking to custom domain launch</p>
              </div>
            </div>
            <div className="app-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  playTapFeedback(640, 0.04, 12);
                  onOpenClientTerms();
                }}
              >
                Read Full Client Terms
              </button>
            </div>
          </div>

          <div className="features-grid" style={{ marginBottom: '20px' }}>
            {PRE_WORK_STAGES.map((stage) => (
              <div className="feat-box" key={stage.step}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '8px',
                  }}
                >
                  <span className="clause-num">{stage.step}</span>
                  <h4 style={{ marginBottom: 0 }}>{stage.title}</h4>
                </div>
                <p style={{ fontSize: '13.8px', color: 'var(--muted)' }}>
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="features-grid">
            <div className="feat-box">
              <h4>What You Provide Before Kickoff</h4>
              <ul>
                {CLIENT_PREREQUISITES.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>
            <div className="feat-box">
              <h4>Important Compliance &amp; Scope Policy</h4>
              <ul>
                <li>
                  <strong>Payment Gateway &amp; AdSense KYC:</strong> Razorpay/Cashfree
                  merchant verification and Google AdSense approval depend on the
                  client’s valid PAN, bank account, business KYC, and Google review.
                </li>
                <li>
                  <strong>Revisions Included:</strong> Up to 2 UI revision rounds are
                  included during development; major new modules later are billed
                  separately.
                </li>
                <li>
                  <strong>Full Ownership:</strong> Domain, cloud accounts, and Admin
                  Panel credentials stay under your business control upon final
                  settlement.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Project Brief Builder */}
      <section className="section-wrap" id="contact" style={{ paddingTop: 10 }}>
        <div className="section-title">
          <span>Contact Veltrix Productivity</span>
          <h2>Start Your Website or App Project</h2>
          <p>
            Share your shop or business details below to generate a ready-to-send quote
            brief, or contact us directly by email.
          </p>
        </div>

        <div className="app-showcase">
          <div className="meta-strip" style={{ borderRadius: '16px', marginBottom: '24px', border: '1px solid var(--border)' }}>
            <div className="meta-cell">
              <span>Official Studio Email</span>
              <strong>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  style={{ color: 'var(--navy)', textDecoration: 'none' }}
                >
                  {STUDIO_EMAIL}
                </a>
              </strong>
            </div>
            <div className="meta-cell">
              <span>Google Play Developer</span>
              <strong>
                <a
                  href={PLAY_STORE_DEV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--blue-dark)', textDecoration: 'none' }}
                >
                  Veltrix Productivity Profile ↗
                </a>
              </strong>
            </div>
            <div className="meta-cell">
              <span>Booking Advance</span>
              <strong>40% Advance to Start Work</strong>
            </div>
            <div className="meta-cell">
              <span>Response Window</span>
              <strong>Within 24 Hours</strong>
            </div>
          </div>

          <form onSubmit={handleEmailSubmit} noValidate>
            <div className="features-grid" style={{ marginBottom: '16px' }}>
              <div>
                <label
                  htmlFor="business-name"
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: 'var(--navy)',
                    marginBottom: '6px',
                  }}
                >
                  Business / Shop Name *
                </label>
                <input
                  id="business-name"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., Sharma Electronics & Mart"
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--border)',
                    background: '#f8fafc',
                    fontFamily: 'inherit',
                    fontSize: '14.5px',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="client-contact"
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: 'var(--navy)',
                    marginBottom: '6px',
                  }}
                >
                  Phone / WhatsApp or Email *
                </label>
                <input
                  id="client-contact"
                  type="text"
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  placeholder="e.g., +91 98XXXXXX10 or email@domain.com"
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--border)',
                    background: '#f8fafc',
                    fontFamily: 'inherit',
                    fontSize: '14.5px',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="package-select"
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: 'var(--navy)',
                    marginBottom: '6px',
                  }}
                >
                  Selected Package
                </label>
                <select
                  id="package-select"
                  value={selectedTierId}
                  onChange={(e) => {
                    playTapFeedback(600, 0.035, 10);
                    onTierChange(e.target.value);
                  }}
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--border)',
                    background: '#f8fafc',
                    fontFamily: 'inherit',
                    fontSize: '14.5px',
                  }}
                >
                  {PRICING_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.name} ({tier.priceRange})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label
                htmlFor="shop-address"
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--navy)',
                  marginBottom: '6px',
                }}
              >
                Shop Address / City (Optional — for storefront footer &amp; Maps)
              </label>
              <input
                id="shop-address"
                type="text"
                value={cityOrAddress}
                onChange={(e) => setCityOrAddress(e.target.value)}
                placeholder="e.g., Main Market Road, Jaipur, Rajasthan"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  background: '#f8fafc',
                  fontFamily: 'inherit',
                  fontSize: '14.5px',
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--navy)',
                  marginBottom: '8px',
                }}
              >
                Features Needed
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {ADDON_OPTIONS.map((addon) => {
                  const active = selectedAddons.includes(addon);
                  return (
                    <button
                      key={addon}
                      type="button"
                      onClick={() => toggleAddon(addon)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '11px',
                        border: active
                          ? '1px solid var(--navy)'
                          : '1px solid var(--border)',
                        background: active ? 'var(--navy)' : '#f8fafc',
                        color: active ? '#f3e5ab' : 'var(--muted)',
                        fontSize: '13px',
                        fontWeight: 600,
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                      }}
                    >
                      {active ? '✓ ' : '+ '}
                      {addon}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: '18px' }}>
              <label
                htmlFor="project-notes"
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--navy)',
                  marginBottom: '6px',
                }}
              >
                Product Count &amp; Project Requirements
              </label>
              <textarea
                id="project-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us approx. number of products, categories, custom domain preference, or reference features..."
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  background: '#f8fafc',
                  fontFamily: 'inherit',
                  fontSize: '14.5px',
                  resize: 'vertical',
                }}
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                style={{
                  color: '#b91c1c',
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  marginBottom: '14px',
                }}
              >
                {errorMsg}
              </p>
            )}

            {submittedNotice && (
              <p
                role="status"
                style={{
                  color: '#15803d',
                  background: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{submittedNotice}</span>
              </p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button type="submit" className="btn-primary">
                <Mail className="h-4 w-4" />
                Send Project Inquiry via Email
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={handleCopyBrief}
              >
                <Copy className="h-4 w-4" />
                {copied ? 'Brief Copied!' : 'Copy Brief for WhatsApp'}
              </button>
            </div>
          </form>
        </div>

        <StudioQrShareCard />
      </section>
    </>
  );
}

import veltrixLogo from '../assets/images/veltrix-logo.jpg';
import { PLAY_STORE_DEV_URL } from '../data/studioData';
import { playTapFeedback } from '../utils/feedback';

export type VeltrixLegalTab = 'privacy' | 'terms' | 'client-terms';

interface VeltrixNavbarProps {
  onScrollTo: (sectionId: string) => void;
  onOpenLegalTab: (tab: VeltrixLegalTab) => void;
}

export function VeltrixNavbar({
  onScrollTo,
  onOpenLegalTab,
}: VeltrixNavbarProps) {
  return (
    <header className="studio-header" id="main-header">
      <div className="nav-container">
        <a
          href={PLAY_STORE_DEV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="brand"
          title="Open Veltrix Productivity on Google Play"
          onClick={() => playTapFeedback(620, 0.035, 10)}
        >
          <div className="brand-logo-box">
            <img
              src={veltrixLogo}
              alt="Veltrix Productivity VP Logo"
            />
          </div>
          <div className="brand-text">
            <strong>VELTRIX</strong>
            <span>PRODUCTIVITY</span>
          </div>
        </a>

        <nav className="studio-nav" aria-label="Primary Navigation">
          <button type="button" onClick={() => onScrollTo('services')}>
            Services
          </button>
          <button type="button" onClick={() => onScrollTo('pricing')}>
            Pricing
          </button>
          <button type="button" onClick={() => onScrollTo('process')}>
            Before We Start
          </button>
          <button type="button" onClick={() => onScrollTo('apps')}>
            Last Projects
          </button>
          <button type="button" onClick={() => onOpenLegalTab('privacy')}>
            Privacy Policy
          </button>
          <button type="button" onClick={() => onOpenLegalTab('terms')}>
            Terms
          </button>
          <button
            type="button"
            className="nav-cta-mini"
            onClick={() => onScrollTo('contact')}
          >
            Contact Us
          </button>
        </nav>
      </div>
    </header>
  );
}

import { useEffect, useState } from 'react';
import { AppsAndProjectsSection } from './components/AppsAndProjectsSection';
import { LegalSection } from './components/LegalSection';
import { NeedlyLegalPage, type NeedlyLegalTab } from './components/NeedlyLegalPage';
import { PockivaLegalPage, type PockivaLegalTab } from './components/PockivaLegalPage';
import { PreWorkAndContactSection } from './components/PreWorkAndContactSection';
import { ServicesAndPricingSection } from './components/ServicesAndPricingSection';
import { VeltrixNavbar, type VeltrixLegalTab } from './components/VeltrixNavbar';
import {
  NEEDLY_PLAY_URL,
  PLAY_STORE_DEV_URL,
  POCKIVA_PLAY_URL,
  STUDIO_EMAIL,
} from './data/studioData';
import veltrixBanner from './assets/images/veltrix-banner.jpg';
import { playTapFeedback, scrollToElementWithOffset } from './utils/feedback';

type PageView = 'veltrix' | 'pockiva' | 'needly';

export default function App() {
  const [view, setView] = useState<PageView>('veltrix');
  const [veltrixLegalTab, setVeltrixLegalTab] = useState<VeltrixLegalTab>('privacy');
  const [pockivaTab, setPockivaTab] = useState<PockivaLegalTab>('pockiva-privacy');
  const [needlyTab, setNeedlyTab] = useState<NeedlyLegalTab>('needly-privacy');
  const [selectedTierId, setSelectedTierId] = useState<string>('ecommerce');

  function handleScrollTo(sectionId: string) {
    playTapFeedback(600, 0.04, 12);
    setView('veltrix');
    window.history.replaceState(null, '', `#${sectionId}`);
    requestAnimationFrame(() => scrollToElementWithOffset(sectionId));
  }

  function handleOpenVeltrixLegal(tab: VeltrixLegalTab) {
    playTapFeedback(640, 0.04, 12);
    setView('veltrix');
    setVeltrixLegalTab(tab);
    window.history.replaceState(null, '', `#${tab}`);
    requestAnimationFrame(() => scrollToElementWithOffset('legal'));
  }

  function handleOpenPockiva(tab: PockivaLegalTab) {
    playTapFeedback(680, 0.05, 16);
    setPockivaTab(tab);
    setView('pockiva');
    window.history.replaceState(null, '', `#${tab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenNeedly(tab: NeedlyLegalTab) {
    playTapFeedback(720, 0.05, 16);
    setNeedlyTab(tab);
    setView('needly');
    window.history.replaceState(null, '', `#${tab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBackHome() {
    playTapFeedback(560, 0.045, 12);
    setView('veltrix');
    window.history.replaceState(null, '', '#top');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectTier(tierId: string) {
    setSelectedTierId(tierId);
    handleScrollTo('contact');
  }

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#pockiva-privacy') {
        setPockivaTab('pockiva-privacy');
        setView('pockiva');
      } else if (hash === '#pockiva-terms') {
        setPockivaTab('pockiva-terms');
        setView('pockiva');
      } else if (hash === '#needly-privacy') {
        setNeedlyTab('needly-privacy');
        setView('needly');
      } else if (hash === '#needly-terms') {
        setNeedlyTab('needly-terms');
        setView('needly');
      } else if (hash === '#terms') {
        setView('veltrix');
        setVeltrixLegalTab('terms');
        requestAnimationFrame(() => scrollToElementWithOffset('legal'));
      } else if (hash === '#client-terms') {
        setView('veltrix');
        setVeltrixLegalTab('client-terms');
        requestAnimationFrame(() => scrollToElementWithOffset('legal'));
      } else if (hash === '#privacy') {
        setView('veltrix');
        setVeltrixLegalTab('privacy');
        requestAnimationFrame(() => scrollToElementWithOffset('legal'));
      } else if (
        hash === '#services' ||
        hash === '#pricing' ||
        hash === '#process' ||
        hash === '#apps' ||
        hash === '#pockiva' ||
        hash === '#needly' ||
        hash === '#contact' ||
        hash === '#qr-share'
      ) {
        setView('veltrix');
        requestAnimationFrame(() => scrollToElementWithOffset(hash.slice(1)));
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  if (view === 'pockiva') {
    return (
      <PockivaLegalPage
        key={pockivaTab}
        initialTab={pockivaTab}
        onBackHome={handleBackHome}
      />
    );
  }

  if (view === 'needly') {
    return (
      <NeedlyLegalPage
        key={needlyTab}
        initialTab={needlyTab}
        onBackHome={handleBackHome}
      />
    );
  }

  return (
    <div id="veltrix-page">
      <VeltrixNavbar
        onScrollTo={handleScrollTo}
        onOpenLegalTab={handleOpenVeltrixLegal}
      />

      {/* Hero Section with Exact Veltrix Banner */}
      <section className="hero" id="top">
        <div className="banner-wrapper">
          <img
            src={veltrixBanner}
            alt="Veltrix Productivity Banner"
          />
        </div>
        <div className="hero-inner">
          <div className="pill">
            Web, E-Commerce &amp; Privacy-First App Studio
          </div>
          <h1>
            Custom <span>E-Commerce Websites</span>, Admin Panels &amp; Android Apps
          </h1>
          <p>
            <strong>Veltrix Productivity</strong> builds fast, smooth Amazon-style
            online stores with full Seller Admin Panels, Razorpay/Cashfree payment
            gateways, custom domains, Google AdSense readiness, and privacy-first Google
            Play applications.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              onClick={() => handleScrollTo('pricing')}
              className="btn-primary"
            >
              View Services &amp; Pricing
            </button>
            <button
              type="button"
              onClick={() => handleScrollTo('apps')}
              className="btn-outline"
            >
              See Last Projects
            </button>
            <button
              type="button"
              onClick={() => handleScrollTo('contact')}
              className="btn-outline"
            >
              Contact &amp; Quote
            </button>
          </div>
        </div>
      </section>

      <ServicesAndPricingSection onSelectTier={handleSelectTier} />

      <PreWorkAndContactSection
        selectedTierId={selectedTierId}
        onTierChange={setSelectedTierId}
        onOpenClientTerms={() => handleOpenVeltrixLegal('client-terms')}
      />

      <AppsAndProjectsSection
        onOpenPockiva={handleOpenPockiva}
        onOpenNeedly={handleOpenNeedly}
      />

      <LegalSection
        activeTab={veltrixLegalTab}
        onTabChange={handleOpenVeltrixLegal}
      />

      {/* Footer */}
      <footer className="studio-footer">
        <p>
          &copy; 2026 <strong>Veltrix Productivity</strong> • Custom Web, E-Commerce &amp;
          App Studio. All rights reserved.
        </p>
        <p style={{ marginTop: '8px', fontSize: '13.5px' }}>
          <button type="button" onClick={() => handleScrollTo('services')}>
            Services
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button type="button" onClick={() => handleScrollTo('pricing')}>
            Pricing
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button type="button" onClick={() => handleScrollTo('process')}>
            Before We Start
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button type="button" onClick={() => handleScrollTo('apps')}>
            Last Projects
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button type="button" onClick={() => handleScrollTo('qr-share')}>
            Website QR
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <a href={PLAY_STORE_DEV_URL} target="_blank" rel="noopener noreferrer">
            Developer Page
          </a>{' '}
          &nbsp;•&nbsp;{' '}
          <a href={POCKIVA_PLAY_URL} target="_blank" rel="noopener noreferrer">
            Pockiva
          </a>{' '}
          &nbsp;•&nbsp;{' '}
          <button
            type="button"
            onClick={() => handleOpenPockiva('pockiva-privacy')}
          >
            Pockiva Legal
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <a href={NEEDLY_PLAY_URL} target="_blank" rel="noopener noreferrer">
            Needly
          </a>{' '}
          &nbsp;•&nbsp;{' '}
          <button
            type="button"
            onClick={() => handleOpenNeedly('needly-privacy')}
          >
            Needly Legal
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button type="button" onClick={() => handleOpenVeltrixLegal('privacy')}>
            Privacy Policy
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button type="button" onClick={() => handleOpenVeltrixLegal('terms')}>
            Terms &amp; Conditions
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button
            type="button"
            onClick={() => handleOpenVeltrixLegal('client-terms')}
          >
            Client Terms
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
        </p>
      </footer>
    </div>
  );
}

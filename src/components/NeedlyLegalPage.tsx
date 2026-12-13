import { useState } from 'react';
import {
  NEEDLY_PLAY_URL,
  PLAY_STORE_DEV_URL,
  STUDIO_EMAIL,
} from '../data/studioData';
import needlyLogo from '../assets/images/needly-logo.jpg';
import { playTapFeedback } from '../utils/feedback';

export type NeedlyLegalTab = 'needly-privacy' | 'needly-terms';

interface NeedlyLegalPageProps {
  initialTab: NeedlyLegalTab;
  onBackHome: () => void;
}

export function NeedlyLegalPage({
  initialTab,
  onBackHome,
}: NeedlyLegalPageProps) {
  const [activeTab, setActiveTab] = useState<NeedlyLegalTab>(initialTab);

  function switchTab(tab: NeedlyLegalTab) {
    playTapFeedback(700, 0.04, 12);
    setActiveTab(tab);
    window.location.hash = tab;
  }

  return (
    <div id="needly-page" className="needly-page-bg">
      <header className="studio-header">
        <div className="nav-container">
          <a
            href={PLAY_STORE_DEV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="brand"
            title="Open Veltrix Productivity on Google Play"
            onClick={() => playTapFeedback(620, 0.035, 10)}
          >
            <div className="brand-logo-box" style={{ padding: 0 }}>
              <img
                src={needlyLogo}
                alt="Needly Logo"
                style={{ objectFit: 'cover', borderRadius: '9px' }}
              />
            </div>
            <div className="brand-text">
              <strong style={{ color: '#15803d' }}>NEEDLY</strong>
              <span style={{ color: '#16a34a' }}>BY VELTRIX PRODUCTIVITY</span>
            </div>
          </a>
          <div
            style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            <a
              href={NEEDLY_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-play-green"
              style={{ padding: '9px 16px', fontSize: '13.5px' }}
              onClick={() => playTapFeedback(700, 0.04, 12)}
            >
              ▶ Google Play
            </a>
            <button
              type="button"
              onClick={() => {
                playTapFeedback(560, 0.045, 12);
                onBackHome();
              }}
              className="back-btn"
            >
              ← Back to Veltrix Productivity
            </button>
          </div>
        </div>
      </header>

      <section
        className="section-wrap"
        style={{ paddingTop: '32px', maxWidth: '860px' }}
      >
        <div className="legal-tabs">
          <button
            type="button"
            className={`tab-btn-green ${
              activeTab === 'needly-privacy' ? 'active' : ''
            }`}
            id="btn-needly-privacy"
            onClick={() => switchTab('needly-privacy')}
          >
            Needly Privacy Policy
          </button>
          <button
            type="button"
            className={`tab-btn-green ${
              activeTab === 'needly-terms' ? 'active' : ''
            }`}
            id="btn-needly-terms"
            onClick={() => switchTab('needly-terms')}
          >
            Needly Terms &amp; Conditions
          </button>
        </div>

        {activeTab === 'needly-privacy' && (
          <div className="needly-doc" id="needly-privacy">
            <div className="legal-hero-green">
              <span className="tag">Needly • Privacy Policy</span>
              <h3>Privacy Policy — Needly</h3>
              <p>
                How Needly handles your grocery lists, local device storage, and Google
                Play services.
              </p>
            </div>
            <div className="meta-strip">
              <div className="meta-cell">
                <span>Application</span>
                <strong>Needly</strong>
              </div>
              <div className="meta-cell">
                <span>Developer</span>
                <strong>Veltrix Productivity</strong>
              </div>
              <div className="meta-cell">
                <span>Package ID</span>
                <strong>com.veltrixproductivity.needly</strong>
              </div>
              <div className="meta-cell">
                <span>Last Updated</span>
                <strong>November 30, 2026</strong>
              </div>
            </div>
            <div className="legal-body">
              <div className="legal-intro-green">
                <strong>Needly</strong> (&quot;App&quot;), developed by{' '}
                <strong>Veltrix Productivity</strong> (&quot;we&quot;, &quot;our&quot;,
                or &quot;us&quot;), is built with a privacy-first offline design. We do
                not require account sign-ups or store your personal grocery lists on
                external servers.
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">1</span>
                  <h4>100% Local On-Device Storage</h4>
                </div>
                <p>
                  All shopping lists, checklist items, currency preferences, and theme
                  settings created in Needly are stored locally on your device using
                  Android Room &amp; DataStore. We cannot access, read, or sell your
                  grocery lists.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">2</span>
                  <h4>Third-Party Services (AdMob &amp; Google Play Billing)</h4>
                </div>
                <p>
                  Needly uses trusted Google SDKs to keep the app free and support
                  optional premium upgrades:
                </p>
                <ul>
                  <li>
                    <strong>Google AdMob:</strong> Displays ads in the free version and
                    may collect/share Approximate Location, App Interactions, Crash Logs,
                    Diagnostics, and Device or other IDs (Advertising ID) for analytics
                    and advertising purposes.
                  </li>
                  <li>
                    <strong>Google Play Billing:</strong> Securely processes optional
                    Needly Premium purchases. We only receive purchase history/status
                    tokens to unlock premium features—never your payment details.
                  </li>
                </ul>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">3</span>
                  <h4>Data Control &amp; Deletion</h4>
                </div>
                <p>
                  You can delete individual items or lists inside Needly at any time.
                  Uninstalling Needly or clearing App Data in your Android device settings
                  permanently removes all locally stored data.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">4</span>
                  <h4>Children&apos;s Privacy</h4>
                </div>
                <p>
                  Needly does not knowingly collect personal information from children
                  under 13 years of age.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">5</span>
                  <h4>Contact Us</h4>
                </div>
                <p>
                  For any privacy or support questions regarding Needly, email us at:{' '}
                  <strong>
                    <a href={`mailto:${STUDIO_EMAIL}`} style={{ color: '#15803d' }}>
                      {STUDIO_EMAIL}
                    </a>
                  </strong>
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'needly-terms' && (
          <div className="needly-doc" id="needly-terms">
            <div className="legal-hero-green">
              <span className="tag">Needly • Legal Agreement</span>
              <h3>Terms &amp; Conditions — Needly</h3>
              <p>
                Please read these terms carefully before using the Needly grocery &amp;
                shopping list mobile application.
              </p>
            </div>
            <div className="meta-strip">
              <div className="meta-cell">
                <span>Application</span>
                <strong>Needly</strong>
              </div>
              <div className="meta-cell">
                <span>Developer</span>
                <strong>Veltrix Productivity</strong>
              </div>
              <div className="meta-cell">
                <span>Package ID</span>
                <strong>com.veltrixproductivity.needly</strong>
              </div>
              <div className="meta-cell">
                <span>Last Updated</span>
                <strong>November 30, 2026</strong>
              </div>
            </div>
            <div className="legal-body">
              <div className="legal-intro-green">
                By downloading, installing, or using <strong>Needly</strong>{' '}
                (&quot;App&quot;), developed by <strong>Veltrix Productivity</strong>{' '}
                (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), you agree to
                follow and be bound by these Terms &amp; Conditions. If you disagree with
                any part of these terms, please discontinue using the App.
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">1</span>
                  <h4>License &amp; Permitted Use</h4>
                </div>
                <p>
                  Needly is designed as a personal grocery and shopping list utility. We
                  grant you a limited, non-exclusive, non-transferable, and revocable
                  license to install and use the App on your Android device strictly for
                  personal, non-commercial use in compliance with Google Play policies.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">2</span>
                  <h4>Local Device Storage &amp; Backups</h4>
                </div>
                <p>
                  All grocery lists, items, and app preferences are stored locally on your
                  device. Needly does not require account creation or store your lists on
                  external cloud servers. Uninstalling the App or clearing its storage will
                  permanently delete your data. You are solely responsible for backing up
                  your lists.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">3</span>
                  <h4>In-App Purchases &amp; Billing</h4>
                </div>
                <p>
                  Needly offers optional In-App Purchases (such as premium upgrades or ad
                  removal) processed securely via Google Play Billing. All payments,
                  renewals, purchase restorations, and refund requests are governed
                  exclusively by Google Play&apos;s official terms and refund policies.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">4</span>
                  <h4>Advertisements (Google AdMob)</h4>
                </div>
                <p>
                  The free version of Needly displays advertisements served by Google
                  AdMob. Ad networks may collect and process technical identifiers (such
                  as Advertising ID) and approximate location data in accordance with
                  Google&apos;s policies and our Privacy Policy.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">5</span>
                  <h4>Intellectual Property Rights</h4>
                </div>
                <p>
                  The Needly name, green checklist and pencil icon design, user interface,
                  graphics, and source code remain the exclusive intellectual property of
                  Veltrix Productivity. You may not copy, modify, decompile,
                  reverse-engineer, or redistribute any portion of the App without prior
                  written consent.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">6</span>
                  <h4>Disclaimer of Warranties</h4>
                </div>
                <p>
                  The App is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot;
                  basis without warranties of any kind, express or implied. While we work
                  to keep Needly fast, accurate, and bug-free, we do not guarantee
                  uninterrupted or error-free performance on all devices.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">7</span>
                  <h4>Limitation of Liability</h4>
                </div>
                <p>
                  To the fullest extent permitted by applicable law, Veltrix Productivity
                  shall not be held liable for any direct, indirect, incidental, or
                  consequential damages—including accidental loss of locally saved grocery
                  lists—arising out of your use or inability to use the App.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-green">8</span>
                  <h4>Updates to These Terms</h4>
                </div>
                <p>
                  We reserve the right to update or modify these Terms &amp; Conditions at
                  any time. Updated terms will be posted on this page with a revised
                  &quot;Last Updated&quot; date. Continued use of Needly after any changes
                  constitutes your acceptance of the updated terms.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      <footer
        className="studio-footer"
        style={{ background: '#14532d', color: '#dcfce7' }}
      >
        <p>
          &copy; 2026 <strong>Veltrix Productivity</strong>. All rights reserved. • Needly
          Grocery List App
        </p>
        <p style={{ marginTop: '8px', fontSize: '13.5px' }}>
          <button
            type="button"
            onClick={onBackHome}
            style={{ color: '#fef08a' }}
          >
            ← Veltrix Productivity Home
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <a
            href={PLAY_STORE_DEV_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fef08a' }}
          >
            Developer Page
          </a>{' '}
          &nbsp;•&nbsp;{' '}
          <a
            href={NEEDLY_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fef08a' }}
          >
            Google Play
          </a>{' '}
          &nbsp;•&nbsp;{' '}
          <button
            type="button"
            onClick={() => switchTab('needly-privacy')}
            style={{ color: '#fef08a' }}
          >
            Privacy Policy
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button
            type="button"
            onClick={() => switchTab('needly-terms')}
            style={{ color: '#fef08a' }}
          >
            Terms &amp; Conditions
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <a href={`mailto:${STUDIO_EMAIL}`} style={{ color: '#fef08a' }}>
            {STUDIO_EMAIL}
          </a>
        </p>
      </footer>
    </div>
  );
}

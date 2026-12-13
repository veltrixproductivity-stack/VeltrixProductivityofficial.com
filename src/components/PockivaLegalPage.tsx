import { useState } from 'react';
import {
  PLAY_STORE_DEV_URL,
  POCKIVA_PLAY_URL,
  STUDIO_EMAIL,
} from '../data/studioData';
import pockivaLogo from '../assets/images/pockiva-logo.jpg';
import { playTapFeedback } from '../utils/feedback';

export type PockivaLegalTab = 'pockiva-privacy' | 'pockiva-terms';

interface PockivaLegalPageProps {
  initialTab: PockivaLegalTab;
  onBackHome: () => void;
}

export function PockivaLegalPage({
  initialTab,
  onBackHome,
}: PockivaLegalPageProps) {
  const [activeTab, setActiveTab] = useState<PockivaLegalTab>(initialTab);

  function switchTab(tab: PockivaLegalTab) {
    playTapFeedback(660, 0.04, 12);
    setActiveTab(tab);
    window.location.hash = tab;
  }

  return (
    <div id="pockiva-page" className="pockiva-page-bg">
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
                src={pockivaLogo}
                alt="Pockiva Logo"
                style={{ objectFit: 'cover', borderRadius: '9px' }}
              />
            </div>
            <div className="brand-text">
              <strong style={{ color: '#0369a1' }}>POCKIVA</strong>
              <span style={{ color: '#0284c7' }}>BY VELTRIX PRODUCTIVITY</span>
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
              href={POCKIVA_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-play-blue"
              style={{ padding: '9px 16px', fontSize: '13.5px' }}
              onClick={() => playTapFeedback(660, 0.04, 12)}
            >
              ▶ Google Play
            </a>
            <button
              type="button"
              onClick={() => {
                playTapFeedback(560, 0.045, 12);
                onBackHome();
              }}
              className="back-btn-blue"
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
            className={`tab-btn-blue ${
              activeTab === 'pockiva-privacy' ? 'active' : ''
            }`}
            id="btn-pockiva-privacy"
            onClick={() => switchTab('pockiva-privacy')}
          >
            Pockiva Privacy Policy
          </button>
          <button
            type="button"
            className={`tab-btn-blue ${
              activeTab === 'pockiva-terms' ? 'active' : ''
            }`}
            id="btn-pockiva-terms"
            onClick={() => switchTab('pockiva-terms')}
          >
            Pockiva Terms &amp; Conditions
          </button>
        </div>

        {activeTab === 'pockiva-privacy' && (
          <div className="pockiva-doc" id="pockiva-privacy">
            <div className="legal-hero-blue">
              <span className="tag">Pockiva • Privacy Policy</span>
              <h3>Privacy Policy — Pockiva</h3>
              <p>
                How Pockiva handles your financial records, Pockiva AI requests, local
                storage, and Google Play services.
              </p>
            </div>
            <div className="meta-strip">
              <div className="meta-cell">
                <span>Application</span>
                <strong>Pockiva: Expense Tracker</strong>
              </div>
              <div className="meta-cell">
                <span>Developer</span>
                <strong>Veltrix Productivity</strong>
              </div>
              <div className="meta-cell">
                <span>Package ID</span>
                <strong>com.veltrixproductivity.pockiva</strong>
              </div>
              <div className="meta-cell">
                <span>Last Updated</span>
                <strong>28 November 2026</strong>
              </div>
            </div>
            <div className="legal-body">
              <div className="legal-intro-blue">
                <strong>Pockiva</strong> (&quot;App&quot;), developed by{' '}
                <strong>Veltrix Productivity</strong> (&quot;we&quot;, &quot;our&quot;,
                or &quot;us&quot;), is designed as a privacy-first personal finance and
                expense tracker. We do not require account registration or store your
                financial ledger on proprietary cloud servers.
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">1</span>
                  <h4>Data Stored Locally on Your Device</h4>
                </div>
                <p>
                  All income and expense entries, bank account balances, credit card
                  details, budgets, savings goals, bills, and notes are stored locally on
                  your device. Veltrix Productivity does not collect, view, or store your
                  financial records on external servers. Uninstalling the app or clearing
                  app data permanently deletes this local data.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">2</span>
                  <h4>Pockiva AI Assistant</h4>
                </div>
                <p>
                  When you choose to use the optional Pockiva AI Assistant via text or
                  voice, your prompt text is processed solely to generate responses,
                  categories, or in-app actions. Never enter banking passwords, PINs,
                  OTPs, full card numbers, or CVV codes into Pockiva AI.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">3</span>
                  <h4>Third-Party Google Play SDKs (AdMob &amp; Billing)</h4>
                </div>
                <p>
                  Pockiva uses official Google services for advertisements and optional
                  in-app purchases:
                </p>
                <ul>
                  <li>
                    <strong>Google AdMob:</strong> Displays banner, interstitial,
                    rewarded, and app-open ads in the free version and may collect/share
                    Approximate Location, App Interactions, Crash Logs, Diagnostics, and
                    Device or other IDs (Advertising ID) for analytics, advertising, and
                    fraud prevention.
                  </li>
                  <li>
                    <strong>Google Play Billing:</strong> Securely processes optional
                    Pockiva Premium purchases. We only receive purchase status/history
                    tokens to unlock premium features—never your payment card or bank
                    credentials.
                  </li>
                </ul>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">4</span>
                  <h4>Your Control &amp; Backups</h4>
                </div>
                <p>
                  You can edit or delete any record inside Pockiva anytime, export
                  PDF/CSV reports for your own backups, or remove all data by clearing app
                  storage or uninstalling Pockiva.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">5</span>
                  <h4>Children&apos;s Privacy</h4>
                </div>
                <p>
                  Pockiva is intended for users aged 13 and older and does not knowingly
                  collect personal data from children under 13.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">6</span>
                  <h4>Contact Us</h4>
                </div>
                <p>
                  For privacy or support inquiries regarding Pockiva, contact{' '}
                  <strong>Veltrix Productivity</strong> at:{' '}
                  <strong>
                    <a href={`mailto:${STUDIO_EMAIL}`} style={{ color: '#0369a1' }}>
                      {STUDIO_EMAIL}
                    </a>
                  </strong>
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pockiva-terms' && (
          <div className="pockiva-doc" id="pockiva-terms">
            <div className="legal-hero-blue">
              <span className="tag">Pockiva • Legal Agreement</span>
              <h3>Terms &amp; Conditions</h3>
              <p>Last updated: 28 November 2026</p>
            </div>
            <div className="meta-strip">
              <div className="meta-cell">
                <span>Application</span>
                <strong>Pockiva: Expense Tracker</strong>
              </div>
              <div className="meta-cell">
                <span>Developer</span>
                <strong>Veltrix Productivity</strong>
              </div>
              <div className="meta-cell">
                <span>Package ID</span>
                <strong>com.veltrixproductivity.pockiva</strong>
              </div>
              <div className="meta-cell">
                <span>Last Updated</span>
                <strong>28 November 2026</strong>
              </div>
            </div>
            <div className="legal-body">
              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">1</span>
                  <h4>Acceptance</h4>
                </div>
                <p>
                  By installing or using Pockiva you agree to these Terms and to the
                  Privacy Policy. If you do not agree, please uninstall the app.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">2</span>
                  <h4>The service</h4>
                </div>
                <p>
                  Pockiva is a personal tool to record income and expenses, track balances
                  and bills, view summaries and reports, and optionally use the built-in
                  Pockiva AI assistant for voice/text entry and in-app help.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">3</span>
                  <h4>Not financial advice</h4>
                </div>
                <p>
                  Pockiva is not a bank, lender, accountant, tax or financial adviser.
                  Figures such as safe to spend, per-day budget, savings, AI summaries,
                  and reports are estimates based only on the information you enter. They
                  may not match your bank, card or tax records. Check important numbers
                  yourself before making money, legal or tax decisions.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">4</span>
                  <h4>Pockiva AI Assistant</h4>
                </div>
                <p>
                  Pockiva AI is an optional automated assistant powered by artificial
                  intelligence. AI-generated responses, summaries, categories, and
                  recorded or edited entries can make mistakes — always double-check
                  transactions, balances, and important information. Pockiva AI does not
                  provide financial, investment, legal, or tax advice. Free users receive
                  included AI chats with optional rewarded-ad unlocks, while Pockiva
                  Premium provides unlimited AI access subject to fair-use limits. Never
                  enter banking passwords, PINs, OTPs, full card numbers, or CVV codes
                  into Pockiva AI.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">5</span>
                  <h4>Your responsibility</h4>
                </div>
                <p>
                  You are responsible for the accuracy of what you enter (including entries
                  created or edited with Pockiva AI), for keeping your device secure, and
                  for keeping your own backups, for example by exporting a PDF.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">6</span>
                  <h4>Data on your device</h4>
                </div>
                <p>
                  Your data is stored only on your device. Uninstalling the app, clearing
                  app data, resetting the app or losing your phone can permanently erase
                  it, and we cannot restore it.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">7</span>
                  <h4>Reminders</h4>
                </div>
                <p>
                  Notifications are provided on a best-effort basis. Android battery
                  saver, do-not-disturb, missing permissions or system limits can delay or
                  block them. Do not rely on them as the only way to remember a payment.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">8</span>
                  <h4>Acceptable use</h4>
                </div>
                <p>
                  Do not copy, reverse engineer, resell, abuse Pockiva AI, or misuse the
                  app, and do not use it for anything unlawful.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">9</span>
                  <h4>Ownership</h4>
                </div>
                <p>
                  The app, its name, logo and design belong to Veltrix Productivity. We
                  grant you a personal, non-exclusive, non-transferable, revocable licence
                  to use the app.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">10</span>
                  <h4>Paid features</h4>
                </div>
                <p>
                  If paid features are offered, they are billed through Google Play and
                  Google&apos;s payment and refund rules apply.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">11</span>
                  <h4>No warranty</h4>
                </div>
                <p>
                  The app and Pockiva AI are provided as is and as available, without
                  warranties of any kind, including accuracy, availability or fitness for a
                  particular purpose.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">12</span>
                  <h4>Limitation of liability</h4>
                </div>
                <p>
                  To the maximum extent allowed by law, Veltrix Productivity is not liable
                  for indirect or consequential loss, lost data, missed payments, AI
                  inaccuracies, or financial decisions made using the app.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">13</span>
                  <h4>Changes and ending</h4>
                </div>
                <p>
                  We may change these terms or the app, or stop offering it. You may stop
                  using the app at any time.
                </p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">14</span>
                  <h4>Governing law</h4>
                </div>
                <p>These terms are governed by the laws of India.</p>
              </div>

              <div className="clause">
                <div className="clause-head">
                  <span className="clause-num-blue">15</span>
                  <h4>Contact</h4>
                </div>
                <p>
                  Veltrix Productivity •{' '}
                  <strong>
                    <a href={`mailto:${STUDIO_EMAIL}`} style={{ color: '#0369a1' }}>
                      {STUDIO_EMAIL}
                    </a>
                  </strong>
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      <footer
        className="studio-footer"
        style={{ background: '#0c4a6e', color: '#e0f2fe' }}
      >
        <p>
          &copy; 2026 <strong>Veltrix Productivity</strong>. All rights reserved. •
          Pockiva: Expense Tracker
        </p>
        <p style={{ marginTop: '8px', fontSize: '13.5px' }}>
          <button
            type="button"
            onClick={onBackHome}
            style={{ color: '#bae6fd' }}
          >
            ← Veltrix Productivity Home
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <a
            href={PLAY_STORE_DEV_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#bae6fd' }}
          >
            Developer Page
          </a>{' '}
          &nbsp;•&nbsp;{' '}
          <a
            href={POCKIVA_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#bae6fd' }}
          >
            Google Play
          </a>{' '}
          &nbsp;•&nbsp;{' '}
          <button
            type="button"
            onClick={() => switchTab('pockiva-privacy')}
            style={{ color: '#bae6fd' }}
          >
            Privacy Policy
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <button
            type="button"
            onClick={() => switchTab('pockiva-terms')}
            style={{ color: '#bae6fd' }}
          >
            Terms &amp; Conditions
          </button>{' '}
          &nbsp;•&nbsp;{' '}
          <a href={`mailto:${STUDIO_EMAIL}`} style={{ color: '#bae6fd' }}>
            {STUDIO_EMAIL}
          </a>
        </p>
      </footer>
    </div>
  );
}

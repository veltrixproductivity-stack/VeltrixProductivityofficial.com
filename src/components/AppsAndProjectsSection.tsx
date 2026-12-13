import needlyLogo from '../assets/images/needly-logo.jpg';
import pockivaLogo from '../assets/images/pockiva-logo.jpg';
import { NEEDLY_PLAY_URL, POCKIVA_PLAY_URL } from '../data/studioData';
import { playTapFeedback } from '../utils/feedback';

interface AppsAndProjectsSectionProps {
  onOpenPockiva: (tab: 'pockiva-privacy' | 'pockiva-terms') => void;
  onOpenNeedly: (tab: 'needly-privacy' | 'needly-terms') => void;
}

export function AppsAndProjectsSection({
  onOpenPockiva,
  onOpenNeedly,
}: AppsAndProjectsSectionProps) {
  return (
    <section className="section-wrap" id="apps">
      <div className="section-title">
        <span>Last Projects • Published Portfolio</span>
        <h2>Live Google Play Apps by Veltrix Productivity</h2>
        <p>
          Our published Android applications built with clean UI, fast offline
          databases, and Google Play compliance.
        </p>
      </div>

      {/* Project 1: Pockiva */}
      <div className="app-showcase" id="pockiva">
        <div className="app-top">
          <div className="app-identity">
            <div className="app-icon">
              <img
                src={pockivaLogo}
                alt="Pockiva Expense Tracker Logo"
              />
            </div>
            <div>
              <span className="app-badge badge-pockiva">
                Finance • AI Expense Tracker
              </span>
              <h3>Pockiva: Expense Tracker</h3>
              <p>Smart Expense Tracker, Budget Planner &amp; Money Manager</p>
            </div>
          </div>
          <div className="app-actions">
            <a
              href={POCKIVA_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-play-blue"
              onClick={() => playTapFeedback(660, 0.04, 12)}
            >
              ▶ Download on Google Play
            </a>
            <button
              type="button"
              onClick={() => onOpenPockiva('pockiva-privacy')}
              className="cta-legal-blue"
            >
              🔒 Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPockiva('pockiva-terms')}
              className="cta-legal-blue"
            >
              📄 Terms &amp; Conditions
            </button>
          </div>
        </div>

        <p className="app-desc">
          Take control of your money with <strong>Pockiva</strong>, an AI-powered
          expense tracker and personal finance manager. Track personal &amp; business
          expenses, budgets, savings, bills, multiple bank accounts, and credit cards in
          one privacy-focused app.
        </p>

        <div className="features-grid">
          <div className="feat-box">
            <h4>🤖 Pockiva AI Assistant</h4>
            <ul>
              <li>Add or edit income &amp; expenses via voice or text.</li>
              <li>Change app themes &amp; logos using voice commands.</li>
              <li>Check bank balances, cash, savings &amp; Safe-to-Spend.</li>
              <li>Add bills &amp; reminders through natural conversations.</li>
            </ul>
          </div>
          <div className="feat-box">
            <h4>📊 Expense &amp; Income Tracker</h4>
            <ul>
              <li>Track daily, weekly, monthly &amp; custom-date expenses.</li>
              <li>Separate Personal and Business finances cleanly.</li>
              <li>Categorize into Essentials, Needs, and Wants.</li>
              <li>Supports UPI, cash, debit/credit cards &amp; bank transfers.</li>
            </ul>
          </div>
          <div className="feat-box">
            <h4>💰 Bank Accounts &amp; Credit Cards</h4>
            <ul>
              <li>Manage multiple bank accounts &amp; cash in hand.</li>
              <li>Track credit limits, available credit &amp; card bills.</li>
              <li>Export monthly PDF card statements &amp; CSV reports.</li>
              <li>Lending &amp; borrowing receivable/payable ledger.</li>
            </ul>
          </div>
          <div className="feat-box">
            <h4>🎯 Budgets, Bills &amp; Premium</h4>
            <ul>
              <li>Monthly budgets, savings goals &amp; Story Overviews.</li>
              <li>EMI, utility, rent &amp; subscription due-date reminders.</li>
              <li>Light, Dark, Golden &amp; Liquid Glass themes + 11 logos.</li>
              <li>100% local on-device storage — no cloud data server.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Project 2: Needly */}
      <div className="app-showcase" id="needly">
        <div className="app-top">
          <div className="app-identity">
            <div className="app-icon">
              <img
                src={needlyLogo}
                alt="Needly Grocery List Logo"
              />
            </div>
            <div>
              <span className="app-badge badge-needly">
                Productivity • Smart Grocery List
              </span>
              <h3>Needly — Grocery &amp; Shopping List</h3>
              <p>Fast, clean &amp; offline-first shopping checklist manager</p>
            </div>
          </div>
          <div className="app-actions">
            <a
              href={NEEDLY_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-play-green"
              onClick={() => playTapFeedback(700, 0.04, 12)}
            >
              ▶ Download on Google Play
            </a>
            <button
              type="button"
              onClick={() => onOpenNeedly('needly-privacy')}
              className="cta-legal-green"
            >
              🌿 Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenNeedly('needly-terms')}
              className="cta-legal-green"
            >
              📄 Terms &amp; Conditions
            </button>
          </div>
        </div>

        <p className="app-desc">
          <strong>Needly</strong> makes everyday grocery and household shopping
          effortless. Create organized checklists, track items offline, customize
          themes, and manage your shopping lists without sign-ups or cloud clutter.
        </p>

        <div className="features-grid">
          <div className="feat-box">
            <h4>🛒 Smart Shopping Lists</h4>
            <ul>
              <li>Quickly create and check off grocery &amp; daily lists.</li>
              <li>Clean, distraction-free interface with Fresh Lime &amp; Dark themes.</li>
              <li>Multi-currency &amp; country preferences built in.</li>
            </ul>
          </div>
          <div className="feat-box">
            <h4>🔒 Offline &amp; Private</h4>
            <ul>
              <li>100% local Room &amp; DataStore storage on your device.</li>
              <li>No account required and zero cloud syncing of your lists.</li>
              <li>Optional Needly Premium for an ad-free experience.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

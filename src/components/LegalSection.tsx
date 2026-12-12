import { STUDIO_EMAIL } from '../data/studioData';
import type { VeltrixLegalTab } from './VeltrixNavbar';

interface LegalSectionProps {
  activeTab: VeltrixLegalTab;
  onTabChange: (tab: VeltrixLegalTab) => void;
}

export function LegalSection({ activeTab, onTabChange }: LegalSectionProps) {
  return (
    <section className="section-wrap" id="legal" style={{ paddingTop: 10 }}>
      <div className="section-title">
        <span>Veltrix Productivity • Legal &amp; Compliance</span>
        <h2>Privacy Policy, App Terms &amp; Client Project Terms</h2>
      </div>

      <div className="legal-tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'privacy' ? 'active' : ''}`}
          id="btn-privacy"
          onClick={() => onTabChange('privacy')}
        >
          Privacy Policy
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'terms' ? 'active' : ''}`}
          id="btn-terms"
          onClick={() => onTabChange('terms')}
        >
          Terms &amp; Conditions
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'client-terms' ? 'active' : ''}`}
          id="btn-client-terms"
          onClick={() => onTabChange('client-terms')}
        >
          Client Project Terms
        </button>
      </div>

      {/* Tab 1: Veltrix Privacy Policy */}
      {activeTab === 'privacy' && (
        <div className="legal-doc" id="privacy">
          <div className="legal-hero">
            <span className="tag">Veltrix Productivity • Privacy</span>
            <h3>Privacy Policy</h3>
            <p>
              Official Privacy Policy for Veltrix Productivity Applications, Studio
              Website, and Client Inquiries.
            </p>
          </div>
          <div className="meta-strip">
            <div className="meta-cell">
              <span>Company / Developer</span>
              <strong>Veltrix Productivity</strong>
            </div>
            <div className="meta-cell">
              <span>Category</span>
              <strong>Apps, Web &amp; E-Commerce Studio</strong>
            </div>
            <div className="meta-cell">
              <span>App Storage Model</span>
              <strong>100% On-Device Local Storage</strong>
            </div>
            <div className="meta-cell">
              <span>Last Updated</span>
              <strong>November 30, 2026</strong>
            </div>
          </div>
          <div className="legal-body">
            <div className="legal-intro">
              <strong>Veltrix Productivity</strong> (&quot;we&quot;, &quot;our&quot;, or
              &quot;us&quot;) builds privacy-first finance and productivity apps,
              including <strong>Pockiva: Expense Tracker</strong> and{' '}
              <strong>Needly</strong>, and provides custom website and e-commerce
              development services. This policy explains how information is handled
              across our apps and website.
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">1</span>
                <h4>100% Local On-Device Storage (No Cloud Account Required)</h4>
              </div>
              <p>
                Your financial records, bank balances, credit card details, budgets, and
                notes in Pockiva, as well as your grocery lists in Needly, are stored
                locally on your device. Veltrix Productivity does not operate proprietary
                cloud servers to collect, store, or view your personal financial or
                shopping data.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">2</span>
                <h4>Data Collected via Trusted Google Play SDKs</h4>
              </div>
              <p>
                To deliver ads, app analytics, crash reporting, and optional in-app
                upgrades, our apps use official Google services:
              </p>
              <ul>
                <li>
                  <strong>Google AdMob (Advertising):</strong> May collect and share
                  Approximate Location, App Interactions, Crash Logs, Diagnostics, and
                  Device or other IDs (Advertising ID) for analytics, advertising, and
                  fraud prevention.
                </li>
                <li>
                  <strong>Google Play Billing (In-App Purchases):</strong> Securely
                  processes optional premium upgrades via Google Play. We only receive
                  purchase status/history tokens needed to unlock premium features—never
                  your bank or card details.
                </li>
              </ul>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">3</span>
                <h4>Data Retention &amp; User Control</h4>
              </div>
              <p>
                Because your records are stored locally on your device, you retain complete
                control. You can edit or delete any entry inside the app anytime, or
                permanently remove all stored data by clearing app storage or
                uninstalling the app.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">4</span>
                <h4>Children&apos;s Privacy</h4>
              </div>
              <p>
                Veltrix Productivity applications are designed for general audiences aged
                13 and older and do not knowingly collect personal data from children
                under 13.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">5</span>
                <h4>Website Inquiries &amp; Client Project Information</h4>
              </div>
              <p>
                When you contact us or generate a project inquiry brief on this website
                (including business name, phone/email contact, shop address, and project
                requirements), we use those details solely to prepare your quote, scope
                your website/app build, and communicate with you. We never sell or share
                client inquiry data with third-party marketers.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">6</span>
                <h4>Contact Veltrix Productivity</h4>
              </div>
              <p>
                For any privacy questions, project inquiries, or support requests, contact
                us at:{' '}
                <strong>
                  <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
                </strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Veltrix App Terms & Conditions */}
      {activeTab === 'terms' && (
        <div className="legal-doc" id="terms">
          <div className="legal-hero">
            <span className="tag">Veltrix Productivity • Legal</span>
            <h3>Terms &amp; Conditions</h3>
            <p>
              Terms of Service governing the use of Veltrix Productivity Finance &amp;
              Productivity Applications.
            </p>
          </div>
          <div className="meta-strip">
            <div className="meta-cell">
              <span>Company / Developer</span>
              <strong>Veltrix Productivity</strong>
            </div>
            <div className="meta-cell">
              <span>Category</span>
              <strong>Finance &amp; Productivity Apps</strong>
            </div>
            <div className="meta-cell">
              <span>Applications</span>
              <strong>Pockiva &amp; Needly</strong>
            </div>
            <div className="meta-cell">
              <span>Last Updated</span>
              <strong>November 30, 2026</strong>
            </div>
          </div>
          <div className="legal-body">
            <div className="legal-intro">
              By downloading, installing, or using any application published by{' '}
              <strong>Veltrix Productivity</strong> (&quot;we&quot;, &quot;our&quot;, or
              &quot;us&quot;)—including <strong>Pockiva: Expense Tracker</strong> and{' '}
              <strong>Needly</strong>—you agree to be bound by these Terms &amp;
              Conditions.
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">1</span>
                <h4>License &amp; Permitted Use</h4>
              </div>
              <p>
                Veltrix Productivity grants you a limited, non-exclusive,
                non-transferable, and revocable license to install and use our Finance
                and Productivity applications on your Android device in compliance with
                Google Play policies.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">2</span>
                <h4>Local Device Storage &amp; Backups</h4>
              </div>
              <p>
                All financial entries, budgets, and grocery lists are stored locally on
                your device. Uninstalling an app or clearing its storage will permanently
                delete your data. You are responsible for exporting PDF/CSV reports or
                maintaining backups of important records.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">3</span>
                <h4>In-App Purchases &amp; Billing</h4>
              </div>
              <p>
                Our applications offer optional In-App Purchases (such as premium themes,
                custom icons, AI limits, or ad removal) processed securely through Google
                Play Billing. All payments, purchase restorations, and refunds are
                governed by Google Play&apos;s policies.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">4</span>
                <h4>Advertisements (Google AdMob)</h4>
              </div>
              <p>
                Free versions of our apps display advertisements provided by Google AdMob.
                Third-party ad networks may process technical identifiers (such as
                Advertising ID) and approximate location data in accordance with
                Google&apos;s policies and our Privacy Policy.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">5</span>
                <h4>Intellectual Property Rights</h4>
              </div>
              <p>
                The Veltrix Productivity name and VP emblem, Pockiva branding, Needly
                green checklist and pencil icon design, user interfaces, graphics, and
                source code are the exclusive intellectual property of Veltrix
                Productivity.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">6</span>
                <h4>Disclaimer &amp; Limitation of Liability</h4>
              </div>
              <p>
                Our apps are provided &quot;AS IS&quot; without warranties of any kind.
                Financial tracking and AI insights in Pockiva are for personal
                organization only and do not constitute certified financial, legal, or tax
                advice. Veltrix Productivity is not liable for loss of locally stored
                data.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">7</span>
                <h4>Updates &amp; Contact</h4>
              </div>
              <p>
                We may update these Terms &amp; Conditions periodically. Continued use of
                our apps constitutes acceptance of the revised terms. Contact us anytime
                at{' '}
                <strong>
                  <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
                </strong>
                .
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Client Web & App Development Terms */}
      {activeTab === 'client-terms' && (
        <div className="legal-doc" id="client-terms">
          <div className="legal-hero">
            <span className="tag">Veltrix Productivity • Client Services</span>
            <h3>Client Website &amp; App Project Terms</h3>
            <p>
              Standard agreement covering custom e-commerce websites, admin panels,
              payment gateways, Google AdSense readiness, and domain launches.
            </p>
          </div>
          <div className="meta-strip">
            <div className="meta-cell">
              <span>Service Provider</span>
              <strong>Veltrix Productivity</strong>
            </div>
            <div className="meta-cell">
              <span>Payment Milestones</span>
              <strong>40% Advance • 30% Demo • 30% Launch</strong>
            </div>
            <div className="meta-cell">
              <span>Governing Law</span>
              <strong>Laws of India</strong>
            </div>
            <div className="meta-cell">
              <span>Contact</span>
              <strong>{STUDIO_EMAIL}</strong>
            </div>
          </div>
          <div className="legal-body">
            <div className="legal-intro">
              These Client Project Terms apply when commissioning{' '}
              <strong>Veltrix Productivity</strong> to design, develop, or deploy custom
              business websites, Amazon-style e-commerce stores, seller admin panels, or
              mobile applications.
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">1</span>
                <h4>Project Scope &amp; Milestone Schedule</h4>
              </div>
              <p>
                Before development starts, both parties agree on deliverables, features,
                and delivery timeline. Standard payments follow three milestones:{' '}
                <strong>40% non-refundable advance</strong> to start work,{' '}
                <strong>30% upon staging demo &amp; Admin Panel review</strong>, and{' '}
                <strong>30% prior to custom domain connection &amp; final handover</strong>.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">2</span>
                <h4>Client-Provided Assets &amp; Content Responsibility</h4>
              </div>
              <p>
                The client is responsible for providing accurate business details, shop
                address, logos, product photography, pricing, tax information, and legal
                notices, and confirms they hold rights to all supplied brand media.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">3</span>
                <h4>Third-Party Accounts, Fees &amp; KYC Approval</h4>
              </div>
              <p>
                Custom domain fees, cloud hosting/database subscriptions, and payment
                gateway transaction charges (~2% per Razorpay/Cashfree transaction) are
                billed directly to the client by those providers. Approval of payment
                gateway merchant accounts and <strong>Google AdSense</strong>{' '}
                monetization depends on the client&apos;s valid KYC (PAN, bank account,
                GST where applicable) and Google/provider policy review.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">4</span>
                <h4>Revisions &amp; Post-Launch Maintenance</h4>
              </div>
              <p>
                Up to two structured UI/content revision rounds are included within the
                agreed scope before launch. New pages, major workflows, or post-launch
                updates can be handled under an optional monthly AMC or separate scope
                quote.
              </p>
            </div>

            <div className="clause">
              <div className="clause-head">
                <span className="clause-num">5</span>
                <h4>Ownership &amp; Handover</h4>
              </div>
              <p>
                Upon receipt of 100% final payment, full admin credentials, website
                deployment access, and client-specific project deliverables are handed over
                to the client. Veltrix Productivity retains rights to generic reusable UI
                patterns and internal libraries.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

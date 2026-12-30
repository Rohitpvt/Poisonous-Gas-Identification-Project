import React, { useState } from 'react';
import {
  ShieldCheck,
  FileText,
  Cookie,
  RefreshCcw,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { clearAllLocalData, getStoredConsent } from '../utils/consent';

export type LegalSection = 'privacy' | 'terms' | 'refund' | 'cookies' | 'deletion';

interface LegalPagesProps {
  section: LegalSection;
  onChangeSection: (section: LegalSection) => void;
  onBack: () => void;
  onOpenConsentSettings: () => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({
  section,
  onChangeSection,
  onBack,
  onOpenConsentSettings,
}) => {
  const [deletedConfirm, setDeletedConfirm] = useState(false);
  const [deletionRequestNote, setDeletionRequestNote] = useState('');
  const [deletionEmailDraft, setDeletionEmailDraft] = useState(false);
  const currentConsent = getStoredConsent();

  const handleClearLocal = () => {
    clearAllLocalData();
    setDeletedConfirm(true);
    setTimeout(() => setDeletedConfirm(false), 5000);
  };

  const tabs: { id: LegalSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
    { id: 'terms', label: 'Terms of Service', icon: FileText },
    { id: 'refund', label: 'Refund Policy', icon: RefreshCcw },
    { id: 'cookies', label: 'Cookie Policy', icon: Cookie },
    { id: 'deletion', label: 'Data Deletion', icon: Trash2 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Overview</span>
          </button>
          <h2 className="text-3xl font-semibold text-text-primary tracking-tight">
            Legal, Privacy &amp; Transparency Hub
          </h2>
          <p className="text-xs text-text-secondary mt-1">
            Last updated: December 30, 2026 • Accurate documentation of actual client-side data
            practices for LandfillPlume-AI.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenConsentSettings}
          className="px-4 py-2 rounded-full border border-border-light bg-white text-xs font-semibold text-text-primary hover:bg-surface-light flex items-center gap-1.5 self-start cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
          <span>Cookie Settings</span>
        </button>
      </div>

      {/* Sub-navigation tabs */}
      <div
        className="flex flex-wrap gap-2 bg-[#F4F5F7] p-1.5 rounded-2xl border border-black/5"
        role="tablist"
        aria-label="Legal and privacy sections"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangeSection(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#171719] text-white shadow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-white/70'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Owner Input Notice */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Template Notice (Owner Input Required):</strong> Bracketed placeholders such as{' '}
          <code>[LEGAL_ENTITY_NAME]</code>, <code>[CONTACT_EMAIL]</code>,{' '}
          <code>[BUSINESS_ADDRESS]</code>, and <code>[GRIEVANCE_OFFICER_NAME]</code> must be filled
          in and reviewed by the project owner / qualified legal counsel before public commercial
          deployment. No contact or registration details have been fabricated.
        </p>
      </div>

      <div className="card-elevated p-6 sm:p-8 space-y-5 text-sm text-text-secondary leading-relaxed">
        {section === 'privacy' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary">Privacy Policy</h3>
            <p>
              <strong>LandfillPlume-AI</strong> is an academic research demonstration web
              application. It operates entirely in your web browser as a static site with{' '}
              <strong>no backend database, no user accounts, no advertising, and no analytics</strong>.
            </p>

            <h4 className="font-bold text-text-primary pt-2">1. Personal Data We Collect</h4>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>No server-side collection:</strong> We do not collect, transmit, or store
                your name, email, phone number, location, or simulation inputs on any server.
              </li>
              <li>
                <strong>Browser Preference Storage:</strong> If you interact with the Cookie &amp;
                Privacy banner, your consent choice (<code>externalMaps: true/false</code> and
                timestamp) is stored locally inside your browser&rsquo;s <code>localStorage</code>.
              </li>
              <li>
                <strong>SMS Broadcast Simulator:</strong> Any phone number typed into the Health
                Alert SMS simulator remains strictly in browser memory for display purposes only and
                is <strong>never sent</strong> over the network.
              </li>
            </ul>

            <h4 className="font-bold text-text-primary pt-2">2. Third-Party External Requests</h4>
            <p>When you visit or interact with the site, your browser may connect directly to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Google Fonts</strong> (<code>fonts.googleapis.com</code>,{' '}
                <code>fonts.gstatic.com</code>) — serves <em>Inter</em> and{' '}
                <em>Instrument Serif</em> web fonts.
              </li>
              <li>
                <strong>OpenStreetMap / HOT / OpenTopoMap</strong> (only after you opt in to
                Third-Party Map Tiles in Cookie Settings) — serves interactive map tiles for the GIS
                Map view.
              </li>
              <li>
                <strong>Outbound links</strong> (only when clicked): GitHub, Google Maps, Leaflet,
                OpenStreetMap.
              </li>
            </ul>
            <p>
              These third-party providers may receive standard HTTP metadata (such as your IP
              address and user agent) under their respective privacy policies.
            </p>

            <h4 className="font-bold text-text-primary pt-2">3. How Data Is Stored &amp; Protected</h4>
            <p>
              Because no personal data is collected server-side, our primary protection is data
              minimization. Hosting infrastructure (e.g., GitHub Pages or local Vite server) may
              retain standard web server access logs per the host&rsquo;s own policy.
            </p>

            <h4 className="font-bold text-text-primary pt-2">
              4. Your Rights (Including India&rsquo;s DPDP Act, 2023)
            </h4>
            <p>
              You have the right to access, correct, withdraw consent for, or delete any stored
              preferences at any time via the{' '}
              <button
                type="button"
                onClick={() => onChangeSection('deletion')}
                className="underline font-semibold text-brand-primary cursor-pointer"
              >
                Data Deletion
              </button>{' '}
              tab and the <strong>Cookie Settings</strong> button in the footer.
            </p>

            <h4 className="font-bold text-text-primary pt-2">5. Contact &amp; Grievance Details</h4>
            <div className="p-4 rounded-2xl bg-surface-light border border-border-light text-xs space-y-1 font-mono text-text-primary">
              <div>Entity / Project Owner: [LEGAL_ENTITY_NAME / AUTHOR_NAME]</div>
              <div>Institution: Christ (Deemed to be University), Delhi NCR, India</div>
              <div>Contact Email: [CONTACT_EMAIL]</div>
              <div>Registered Address: [BUSINESS_ADDRESS]</div>
              <div>Grievance Officer (if applicable): [GRIEVANCE_OFFICER_NAME]</div>
            </div>
          </div>
        )}

        {section === 'terms' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary">Terms of Service</h3>
            <p>
              By accessing or using the <strong>LandfillPlume-AI</strong> web application, you agree
              to the following terms.
            </p>

            <h4 className="font-bold text-text-primary pt-2">1. Informational &amp; Academic Use Only</h4>
            <p>
              This platform is an <strong>academic research prototype and visualization tool</strong>.
              Simulated forecasts, plume cones, AQI estimates, escape zone rankings, hospital
              capacities, and SMS previews are <strong>not official government warnings, medical
              advice, or certified emergency dispatch systems</strong>. In a real emergency in Delhi,
              call <strong>108 / 102</strong> or consult official CPCB / DPCC advisories.
            </p>

            <h4 className="font-bold text-text-primary pt-2">2. Acceptable Usage</h4>
            <p>
              You agree not to misrepresent simulated outputs as live certified alerts, attempt to
              disrupt hosting infrastructure, or scrape/redistribute third-party map tiles in
              violation of OpenStreetMap policies.
            </p>

            <h4 className="font-bold text-text-primary pt-2">3. Intellectual Property</h4>
            <p>
              Original source code, visualizations, and documentation are owned by{' '}
              <code>[LEGAL_ENTITY_NAME / AUTHOR_NAME]</code> under the repository license. Third-party
              libraries (React, Leaflet, Recharts, Framer Motion, Lucide) and map data (OpenStreetMap
              contributors) remain under their respective open-source licenses.
            </p>

            <h4 className="font-bold text-text-primary pt-2">4. Limitation of Liability</h4>
            <p>
              This software is provided &ldquo;as is&rdquo; without warranties of any kind. To the
              maximum extent permitted by applicable law, the authors and affiliated institution are
              not liable for any direct, indirect, or consequential loss arising from reliance on
              simulated data, illustrative hospital figures, or dispersion estimates.
            </p>

            <h4 className="font-bold text-text-primary pt-2">5. Termination &amp; Dispute Resolution</h4>
            <p>
              We may modify or discontinue this academic demonstration at any time without notice.
              Governing law and jurisdiction: <code>[APPLICABLE_JURISDICTION — e.g., India]</code>.
              For disputes or inquiries, contact <code>[CONTACT_EMAIL]</code>.
            </p>
          </div>
        )}

        {section === 'refund' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary">
              Refund Policy (Not Applicable)
            </h3>
            <p>
              <strong>LandfillPlume-AI does not sell products, subscriptions, or paid services</strong>{' '}
              and does not integrate any payment gateway or accept financial transactions.
            </p>
            <p>
              Because all features of this academic research web application are completely free to
              access, there are no charges, recurring billing terms, hidden fees, cancellations, or
              refund transactions applicable to this website.
            </p>
            <p className="text-xs text-text-muted">
              If paid offerings are introduced in the future, a legally reviewed Refund &amp;
              Cancellation Policy disclosing eligibility, timelines, taxes, and procedures will be
              published prior to accepting any payment.
            </p>
          </div>
        )}

        {section === 'cookies' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary">Cookie &amp; Local Storage Policy</h3>
            <p>
              This website sets <strong>zero HTTP cookies</strong> for analytics, advertising, or
              cross-site tracking. Below is the exact inventory of browser storage and external
              network requests:
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-border-light rounded-2xl overflow-hidden">
                <thead>
                  <tr className="bg-surface-light border-b border-border-light text-text-primary uppercase">
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Name / Service</th>
                    <th className="py-2.5 px-3">Purpose</th>
                    <th className="py-2.5 px-3">Duration</th>
                    <th className="py-2.5 px-3">Third Party</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-text-primary">Essential</td>
                    <td className="py-2.5 px-3 font-mono">landfillplume_consent_v1</td>
                    <td className="py-2.5 px-3">
                      Stores your consent preferences in browser <code>localStorage</code>.
                    </td>
                    <td className="py-2.5 px-3">Until cleared by user</td>
                    <td className="py-2.5 px-3">None (First-party)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-text-primary">Functional / External</td>
                    <td className="py-2.5 px-3 font-mono">OpenStreetMap / HOT / OpenTopoMap</td>
                    <td className="py-2.5 px-3">
                      Interactive map base tiles (loaded <strong>only after consent</strong>).
                    </td>
                    <td className="py-2.5 px-3">Per provider policy</td>
                    <td className="py-2.5 px-3">OSM / HOT / OpenTopoMap</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-text-primary">External Fonts</td>
                    <td className="py-2.5 px-3 font-mono">Google Fonts CSS</td>
                    <td className="py-2.5 px-3">Serves Inter &amp; Instrument Serif fonts (OFL 1.1).</td>
                    <td className="py-2.5 px-3">Browser cache</td>
                    <td className="py-2.5 px-3">Google LLC</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-text-primary">Analytics</td>
                    <td className="py-2.5 px-3 font-mono">None</td>
                    <td className="py-2.5 px-3">No analytics SDKs or trackers are installed.</td>
                    <td className="py-2.5 px-3">N/A</td>
                    <td className="py-2.5 px-3">None</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-text-primary">Marketing</td>
                    <td className="py-2.5 px-3 font-mono">None</td>
                    <td className="py-2.5 px-3">No advertising or marketing pixels are installed.</td>
                    <td className="py-2.5 px-3">N/A</td>
                    <td className="py-2.5 px-3">None</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <span className="text-text-primary font-semibold">
                Current Status:{' '}
                {currentConsent
                  ? currentConsent.externalMaps
                    ? 'External Map Tiles Enabled'
                    : 'Essential Storage Only (Map Tiles Blocked)'
                  : 'No preference saved yet'}
              </span>
              <button
                type="button"
                onClick={onOpenConsentSettings}
                className="px-3.5 py-1.5 rounded-full bg-brand-primary text-white font-semibold hover:bg-[#A82E1B] cursor-pointer"
              >
                Change Cookie Preferences
              </button>
            </div>
          </div>
        )}

        {section === 'deletion' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary">
              Data Deletion &amp; Privacy Rights Request
            </h3>
            <p>
              Because <strong>LandfillPlume-AI</strong> has no backend database or user accounts, we
              do not store personal records on our servers. The only data stored directly by this
              website is your privacy preference in your browser&rsquo;s <code>localStorage</code>.
            </p>

            <div className="p-5 rounded-2xl bg-surface-light border border-border-light space-y-3">
              <h4 className="font-bold text-text-primary text-sm">
                Option 1: Instant Local Browser Data Deletion
              </h4>
              <p className="text-xs text-text-secondary">
                Click below to immediately remove all stored consent preferences and session storage
                created by this site in your browser.
              </p>
              <button
                type="button"
                onClick={handleClearLocal}
                className="px-4 py-2 rounded-full bg-[#C23721] text-white text-xs font-semibold hover:bg-[#A82E1B] flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear All Local Browser Data</span>
              </button>
              {deletedConfirm && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>
                    All local storage and session storage for this site have been cleared.
                  </span>
                </div>
              )}
            </div>

            <div className="p-5 rounded-2xl bg-surface-light border border-border-light space-y-3">
              <h4 className="font-bold text-text-primary text-sm">
                Option 2: Prepare a Formal Deletion Request (Owner Contact)
              </h4>
              <p className="text-xs text-text-secondary">
                If you previously shared correspondence or believe any personal data was processed
                externally (e.g., via email or third-party host logs), describe your request below
                to generate a ready-to-send notice to <code>[CONTACT_EMAIL]</code>. Nothing is
                submitted automatically from this browser.
              </p>
              <label htmlFor="deletion-note" className="block text-xs font-semibold text-text-primary">
                Request Details (optional, stays in browser):
              </label>
              <textarea
                id="deletion-note"
                rows={3}
                value={deletionRequestNote}
                onChange={(e) => setDeletionRequestNote(e.target.value)}
                placeholder="Example: Please confirm no personal data is held and remove any prior email correspondence."
                className="w-full p-3 rounded-xl bg-white border border-border-light text-xs text-text-primary"
              />
              <button
                type="button"
                onClick={() => setDeletionEmailDraft(true)}
                className="px-4 py-2 rounded-full bg-[#171719] text-white text-xs font-semibold hover:bg-[#2a2b30] cursor-pointer"
              >
                Generate Deletion Request Summary
              </button>

              {deletionEmailDraft && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-white border border-border-light font-mono text-xs text-text-primary space-y-1"
                >
                  <div>To: [CONTACT_EMAIL]</div>
                  <div>Subject: Data Deletion Request — LandfillPlume-AI</div>
                  <div className="pt-1 text-text-secondary whitespace-pre-wrap">
                    {deletionRequestNote.trim() ||
                      'Please delete any personal data associated with my prior correspondence or records and confirm completion.'}
                  </div>
                </div>
              )}
            </div>

            <p className="text-xs text-text-muted">
              Note: This application cannot delete access logs held independently by third-party
              services (such as Google Fonts, OpenStreetMap, or GitHub Pages); requests regarding
              those records must be submitted under each provider&rsquo;s privacy policy.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

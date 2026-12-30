import React, { Suspense, lazy, useState } from 'react';
import { Navigation } from './components/Navigation';
import { Overview } from './components/Overview';
import type { LegalSection } from './components/LegalPages';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { Flame } from 'lucide-react';

// Lazy-load secondary tabs so initial paint does not download Leaflet, Recharts, or secondary views
const GisMap = lazy(() => import('./components/GisMap').then((m) => ({ default: m.GisMap })));
const EdaStudio = lazy(() =>
  import('./components/EdaStudio').then((m) => ({ default: m.EdaStudio }))
);
const ModelBenchmarks = lazy(() =>
  import('./components/ModelBenchmarks').then((m) => ({ default: m.ModelBenchmarks }))
);
const ExplainableAi = lazy(() =>
  import('./components/ExplainableAi').then((m) => ({ default: m.ExplainableAi }))
);
const PlumeSimulator = lazy(() =>
  import('./components/PlumeSimulator').then((m) => ({ default: m.PlumeSimulator }))
);
const HealthAdvisory = lazy(() =>
  import('./components/HealthAdvisory').then((m) => ({ default: m.HealthAdvisory }))
);
const ResearchInsights = lazy(() =>
  import('./components/ResearchInsights').then((m) => ({ default: m.ResearchInsights }))
);
const LegalPages = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.LegalPages }))
);

const TabFallback: React.FC = () => (
  <div
    className="card-elevated p-10 text-center text-sm text-text-secondary"
    role="status"
    aria-live="polite"
  >
    Loading section…
  </div>
);

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [legalSection, setLegalSection] = useState<LegalSection>('privacy');
  const [consentModalOpen, setConsentModalOpen] = useState<boolean>(false);

  const openLegal = (section: LegalSection) => {
    setLegalSection(section);
    setActiveTab('legal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col justify-between selection:bg-[#C23721]/25 selection:text-[#171719]">
      {/* Skip to main content link for keyboard accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top Floating Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <main
        id="main-content"
        tabIndex={-1}
        className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-32 sm:pt-36 pb-16 flex-1 focus:outline-none"
      >
        <Suspense fallback={<TabFallback />}>
          {activeTab === 'overview' && (
            <Overview
              onExploreSimulator={() => setActiveTab('simulator')}
              onExploreMap={() => setActiveTab('gis-map')}
              onExploreInsights={() => setActiveTab('insights')}
            />
          )}
          {activeTab === 'insights' && <ResearchInsights />}
          {activeTab === 'gis-map' && (
            <GisMap onOpenConsentSettings={() => setConsentModalOpen(true)} />
          )}
          {activeTab === 'eda' && <EdaStudio />}
          {activeTab === 'models' && <ModelBenchmarks />}
          {activeTab === 'shap' && <ExplainableAi />}
          {activeTab === 'simulator' && <PlumeSimulator />}
          {activeTab === 'advisory' && <HealthAdvisory />}
          {activeTab === 'legal' && (
            <LegalPages
              section={legalSection}
              onChangeSection={setLegalSection}
              onBack={() => setActiveTab('overview')}
              onOpenConsentSettings={() => setConsentModalOpen(true)}
            />
          )}
        </Suspense>
      </main>

      {/* Studio Footer with Legal Links & Transparent Entity Details */}
      <footer className="border-t border-border-light bg-surface-light/80 py-8 px-4">
        <div className="max-w-6xl mx-auto space-y-5 text-xs text-text-secondary">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-brand-primary flex items-center justify-center text-white">
                <Flame className="w-3 h-3 fill-white" aria-hidden="true" />
              </div>
              <span className="font-semibold text-text-primary">LandfillPlume-AI</span>
              <span>• Christ (Deemed to be University) Academic Research Project</span>
            </div>

            <nav
              aria-label="Legal and privacy links"
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
            >
              <button
                type="button"
                onClick={() => openLegal('privacy')}
                className="hover:text-brand-primary underline-offset-4 hover:underline cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => openLegal('terms')}
                className="hover:text-brand-primary underline-offset-4 hover:underline cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => openLegal('refund')}
                className="hover:text-brand-primary underline-offset-4 hover:underline cursor-pointer"
              >
                Refund Policy
              </button>
              <button
                type="button"
                onClick={() => openLegal('cookies')}
                className="hover:text-brand-primary underline-offset-4 hover:underline cursor-pointer"
              >
                Cookie Policy
              </button>
              <button
                type="button"
                onClick={() => openLegal('deletion')}
                className="hover:text-brand-primary underline-offset-4 hover:underline cursor-pointer"
              >
                Data Deletion
              </button>
              <button
                type="button"
                onClick={() => setConsentModalOpen(true)}
                className="font-semibold text-text-primary hover:text-brand-primary underline-offset-4 hover:underline cursor-pointer"
              >
                Cookie Settings
              </button>
            </nav>
          </div>

          <div className="pt-4 border-t border-border-light flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-text-muted text-center sm:text-left">
            <div>
              Informational &amp; academic prototype only — not an official emergency or medical
              alert service. Owner Contact: <code>[CONTACT_EMAIL]</code> • Entity:{' '}
              <code>[LEGAL_ENTITY_NAME / AUTHOR_NAME]</code>
            </div>
            <div>
              Fonts: Inter &amp; Instrument Serif (SIL OFL 1.1) • Maps: OpenStreetMap (ODbL)
            </div>
          </div>
        </div>
      </footer>

      {/* Cookie & External Media Consent Banner */}
      <CookieConsentBanner
        forceOpen={consentModalOpen}
        onClose={() => setConsentModalOpen(false)}
        onOpenPolicy={() => {
          setConsentModalOpen(false);
          openLegal('cookies');
        }}
      />
    </div>
  );
};

export default App;

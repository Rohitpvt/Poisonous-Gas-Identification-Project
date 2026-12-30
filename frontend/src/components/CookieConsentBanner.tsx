import React, { useEffect, useState } from 'react';
import { Shield, SlidersHorizontal, X } from 'lucide-react';
import { getStoredConsent, saveConsent } from '../utils/consent';

interface CookieConsentBannerProps {
  forceOpen: boolean;
  onClose: () => void;
  onOpenPolicy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  forceOpen,
  onClose,
  onOpenPolicy,
}) => {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [externalMaps, setExternalMaps] = useState(false);

  useEffect(() => {
    const existing = getStoredConsent();
    if (!existing) {
      setVisible(true);
      setExternalMaps(false);
    } else {
      setExternalMaps(existing.externalMaps);
    }
  }, []);

  useEffect(() => {
    if (forceOpen) {
      const existing = getStoredConsent();
      setExternalMaps(existing ? existing.externalMaps : false);
      setShowCustomize(true);
      setVisible(true);
    }
  }, [forceOpen]);

  useEffect(() => {
    if (!visible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && forceOpen) {
        setVisible(false);
        setShowCustomize(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visible, forceOpen, onClose]);

  if (!visible) return null;

  const handleAcceptAll = () => {
    saveConsent(true);
    setVisible(false);
    setShowCustomize(false);
    onClose();
  };

  const handleRejectAll = () => {
    saveConsent(false);
    setVisible(false);
    setShowCustomize(false);
    onClose();
  };

  const handleSaveCustom = () => {
    saveConsent(externalMaps);
    setVisible(false);
    setShowCustomize(false);
    onClose();
  };

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-[60] flex justify-center pointer-events-none"
      role="region"
      aria-label="Cookie and privacy consent"
    >
      <div
        className="pointer-events-auto max-w-3xl w-full bg-white rounded-3xl border border-black/10 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] p-5 sm:p-6 space-y-4"
        role={showCustomize ? 'dialog' : undefined}
        aria-modal={showCustomize ? true : undefined}
        aria-labelledby="consent-banner-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 id="consent-banner-title" className="text-sm font-bold text-text-primary">
                Privacy &amp; External Media Preferences
              </h2>
              <p className="text-xs text-text-secondary leading-relaxed">
                This academic site sets <strong>no analytics or marketing cookies</strong>. It uses
                browser storage only to remember your preference, and asks before loading optional
                third-party map tiles (OpenStreetMap / OpenTopoMap), which receive your IP address
                when fetched. Read our{' '}
                <button
                  type="button"
                  onClick={onOpenPolicy}
                  className="underline font-semibold text-brand-primary hover:text-[#A82E1B] cursor-pointer"
                >
                  Cookie &amp; Storage Policy
                </button>
                .
              </p>
            </div>
          </div>

          {forceOpen && (
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                setShowCustomize(false);
                onClose();
              }}
              aria-label="Close privacy preferences dialog"
              className="p-1.5 rounded-full text-text-muted hover:text-text-primary hover:bg-surface-light cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {showCustomize && (
          <div className="space-y-3 pt-2 border-t border-border-light">
            <div className="flex items-start justify-between gap-4 p-3 rounded-2xl bg-surface-light border border-border-light">
              <div>
                <div className="text-xs font-bold text-text-primary">
                  Essential Storage (Always Active)
                </div>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  Stores your consent choice locally in your browser (<code>localStorage</code>). No
                  data is sent to any server.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 whitespace-nowrap">
                Required
              </span>
            </div>

            <div className="flex items-start justify-between gap-4 p-3 rounded-2xl bg-surface-light border border-border-light">
              <div>
                <label
                  htmlFor="consent-external-maps"
                  className="text-xs font-bold text-text-primary block cursor-pointer"
                >
                  Third-Party Map Tiles (Optional)
                </label>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  Allows loading interactive base maps from OpenStreetMap, HOT, and OpenTopoMap.
                  These services receive standard request metadata (such as IP address).
                </p>
              </div>
              <input
                id="consent-external-maps"
                type="checkbox"
                checked={externalMaps}
                onChange={(e) => setExternalMaps(e.target.checked)}
                className="w-4 h-4 mt-1 accent-[#C23721] cursor-pointer flex-shrink-0"
              />
            </div>

            <div className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-surface-light border border-border-light opacity-80">
              <div>
                <div className="text-xs font-bold text-text-primary">
                  Analytics &amp; Marketing Cookies
                </div>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  Not used by this website.
                </p>
              </div>
              <span className="text-[11px] font-medium text-text-muted whitespace-nowrap">
                None Used
              </span>
            </div>
          </div>
        )}

        {/* Equal visual prominence for Reject All, Customize, and Accept All (no dark patterns) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          <button
            type="button"
            onClick={handleRejectAll}
            className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#232427] bg-white text-[#232427] hover:bg-surface-light transition-colors cursor-pointer"
          >
            Reject All
          </button>

          {showCustomize ? (
            <button
              type="button"
              onClick={handleSaveCustom}
              className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#232427] bg-[#171719] text-white hover:bg-[#2a2b30] transition-colors cursor-pointer"
            >
              Save Preferences
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowCustomize(true)}
              className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#232427] bg-white text-[#232427] hover:bg-surface-light transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Customize</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleAcceptAll}
            className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#C23721] bg-[#C23721] text-white hover:bg-[#A82E1B] transition-colors cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};

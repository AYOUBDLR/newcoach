import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, RotateCcw, X } from 'lucide-react';
import {
  DEFAULT_OFFER_CONFIG,
  OfferConfig,
  buildShareableUrl,
  isValidOfferUrl,
} from '../config/offerConfig';

interface OfferSettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  config: OfferConfig;
  onSave: (nextConfig: OfferConfig) => void;
}

export function OfferSettingsDrawer({
  isOpen,
  onClose,
  config,
  onSave,
}: OfferSettingsDrawerProps) {
  const [urlInput, setUrlInput] = useState(config.url);
  const [labelInput, setLabelInput] = useState(config.buttonLabel);
  const [openInNewTab, setOpenInNewTab] = useState(config.openInNewTab);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setUrlInput(config.url);
      setLabelInput(config.buttonLabel);
      setOpenInNewTab(config.openInNewTab);
      setError(null);
      setSavedNotice(false);
      setCopiedNotice(false);
    }
  }, [isOpen, config]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedUrl = urlInput.trim();
  const hasValidUrl = isValidOfferUrl(trimmedUrl);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (trimmedUrl && !isValidOfferUrl(trimmedUrl)) {
      setError('Please enter a valid offer link starting with https:// or http://');
      return;
    }
    setError(null);
    const nextConfig: OfferConfig = {
      url: trimmedUrl,
      buttonLabel: labelInput.trim() || DEFAULT_OFFER_CONFIG.buttonLabel,
      openInNewTab,
    };
    onSave(nextConfig);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleReset = () => {
    setUrlInput('');
    setLabelInput(DEFAULT_OFFER_CONFIG.buttonLabel);
    setOpenInNewTab(true);
    setError(null);
    onSave({ ...DEFAULT_OFFER_CONFIG });
  };

  const handleCopyShareLink = async () => {
    if (!hasValidUrl) return;
    const shareUrl = buildShareableUrl(trimmedUrl);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2500);
    } catch {
      setError('Could not copy automatically. Please copy the link manually.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-drawer-title"
    >
      <div
        className="fixed inset-0 bg-black/50 transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white text-brand-800 shadow-2xl">
        <div className="coach-trim h-1.5 w-full shrink-0" aria-hidden="true" />

        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <div>
            <h2
              id="offer-drawer-title"
              className="font-display text-xl font-semibold tracking-tight text-black"
            >
              Offer Redirect Settings
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Add the link your button will send visitors to.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
          <div className="space-y-6">
            <div>
              <label
                htmlFor="offer-url-input"
                className="block text-sm font-semibold text-black"
              >
                Offer Destination URL
              </label>
              <p className="mt-1 text-xs text-neutral-600">
                Paste your full affiliate or sweepstake link including https://
              </p>
              <input
                id="offer-url-input"
                type="url"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="https://example.com/your-offer-link"
                className="mt-2.5 w-full border border-brand-200 bg-white px-4 py-3 text-sm text-brand-800 placeholder:text-neutral-400 transition-colors focus:border-brand-800 focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-800"
              />
              {error && (
                <p className="mt-2 text-xs font-medium text-[#9f2b1c]" role="alert">
                  {error}
                </p>
              )}
              {hasValidUrl && !error && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-neutral-700">
                  <Check className="h-3.5 w-3.5 text-black" />
                  <span>Valid link ready to redirect</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="button-label-input"
                className="block text-sm font-semibold text-black"
              >
                Primary Button Text
              </label>
              <input
                id="button-label-input"
                type="text"
                maxLength={48}
                value={labelInput}
                onChange={(e) => setLabelInput(e.target.value)}
                placeholder="Continue to £750 Offer"
                className="mt-2 w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-black placeholder:text-neutral-400 transition-colors focus:border-black focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>

            <div className="border-t border-neutral-200 pt-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="block text-sm font-semibold text-black">
                    Open in new tab
                  </span>
                  <span className="mt-0.5 block text-xs text-neutral-600">
                    Recommended so the link opens cleanly on all devices.
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={openInNewTab}
                  onClick={() => setOpenInNewTab((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                    openInNewTab ? 'bg-black' : 'bg-neutral-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      openInNewTab ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {hasValidUrl && (
              <div className="border-t border-neutral-200 pt-5 space-y-3">
                <p className="text-xs font-semibold text-neutral-700">Quick actions</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={trimmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-neutral-300 px-4 py-2 text-xs font-semibold text-black transition-colors hover:border-black whitespace-nowrap shrink-0"
                  >
                    <span>Test link</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-2 border border-neutral-300 px-4 py-2 text-xs font-semibold text-black transition-colors hover:border-black whitespace-nowrap shrink-0"
                  >
                    {copiedNotice ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Share link copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy shareable URL</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  The shareable URL includes your offer link in the address so visitors immediately redirect to it without setup.
                </p>
              </div>
            )}
          </div>

          <div className="mt-auto border-t border-neutral-200 pt-5 space-y-3">
            {savedNotice && (
              <p className="flex items-center gap-1.5 text-sm font-medium text-black">
                <Check className="h-4 w-4" />
                <span>Offer link saved</span>
              </p>
            )}
            <button
              type="submit"
              className="w-full bg-brand-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 whitespace-nowrap"
            >
              Save Offer Link
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex w-full items-center justify-center gap-2 py-2.5 text-xs font-medium text-neutral-600 transition-colors hover:text-black whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset to default</span>
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}

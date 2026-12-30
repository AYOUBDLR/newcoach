import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CoachLogoLockup } from './components/CoachLogoLockup';
import { OfferSettingsDrawer } from './components/OfferSettingsDrawer';
import {
  OfferConfig,
  isValidOfferUrl,
  loadOfferConfig,
  saveOfferConfig,
} from './config/offerConfig';

/**
 * -----------------------------------------------------------------------------
 * SINGLE OFFER CONFIG — edit everything in one place here
 * -----------------------------------------------------------------------------
 */
export const OFFER_CONFIG = {
  brandName: 'COACH',
  /**
   * Path to your logo or gift card image.
   * Leave as empty string "" to show the built-in heritage wordmark emblem.
   */
  logoImage: '/src/assets/images/coach_hero_giftcard_1798421039515.jpg',
  rewardAmount: '£750',
  rewardLabel: 'Holiday Reward',
  headline: 'Claim Your £750 Coach Holiday Reward',
  /**
   * Default destination offer URL. You can paste your link directly here,
   * pass ?offer=https://... in the address bar, or update it from the drawer.
   */
  offerUrl: 'https://giftclick.org/?offer_id=3634&aff_id=144361',
  buttonText: 'Continue to £750 Offer',
  openInNewTab: true,
  steps: [
    {
      number: '1',
      title: 'Click the Button Below',
    },
    {
      number: '2',
      title: 'Enter Email and Basic Info',
    },
    {
      number: '3',
      title: 'Complete 3-5 Recommended Deals',
    },
    {
      number: '4',
      title: 'Claim Reward in your Email',
    },
  ],
  disclaimer: 'Independent promotion. Not affiliated with Coach.',
};

function getInitialOfferState(): OfferConfig {
  const stored = loadOfferConfig();
  const configUrl = isValidOfferUrl(OFFER_CONFIG.offerUrl) ? OFFER_CONFIG.offerUrl : '';
  return {
    url: stored.url || configUrl,
    buttonLabel: stored.url ? stored.buttonLabel : OFFER_CONFIG.buttonText,
    openInNewTab: stored.url ? stored.openInNewTab : OFFER_CONFIG.openInNewTab,
  };
}

export default function App() {
  const [offerConfig, setOfferConfig] = useState<OfferConfig>(() => getInitialOfferState());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoImgFailed, setLogoImgFailed] = useState(false);

  const hasOfferUrl = isValidOfferUrl(offerConfig.url);
  const showLogoImage = Boolean(OFFER_CONFIG.logoImage) && !logoImgFailed;

  const handleSaveConfig = (nextConfig: OfferConfig) => {
    setOfferConfig(nextConfig);
    saveOfferConfig(nextConfig);
  };

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasOfferUrl) {
      e.preventDefault();
      setDrawerOpen(true);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-brand-50 text-brand-800">
      {/* Centered Single-Page Gift Card Offer Layout */}
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
        <div className="w-full max-w-[540px] overflow-hidden border border-brand-200 bg-white shadow-[0_20px_52px_-24px_rgba(35,23,15,0.22)]">
          {/* Signature espresso & antique brass header trim */}
          <div className="coach-trim h-2 w-full" aria-hidden="true" />

          <div className="px-6 pb-8 pt-8 sm:px-10 sm:pb-10 sm:pt-9">
            {/* Reserved 176px centered top logo / card artwork space */}
            <div className="flex h-[176px] w-full flex-col items-center justify-center overflow-hidden border border-brand-200 bg-brand-50">
              {showLogoImage ? (
                <div className="relative h-full w-full">
                  <img
                    src={OFFER_CONFIG.logoImage}
                    alt={`${OFFER_CONFIG.brandName} ${OFFER_CONFIG.rewardAmount} gift card`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#23170f]/58" />
                  <div className="absolute inset-0 flex items-center justify-center px-6">
                    <CoachLogoLockup
                      brandName={OFFER_CONFIG.brandName}
                      subtitle="Holiday Reward"
                      variant="light"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center px-6">
                  <CoachLogoLockup
                    brandName={OFFER_CONFIG.brandName}
                    subtitle="Holiday Reward"
                    variant="dark"
                  />
                </div>
              )}
            </div>

            {/* Hero Reward Amount (breathing animation) */}
            <div className="mt-7 text-center">
              <div className="flex justify-center">
                <span className="animate-breathe inline-block font-display text-5xl font-bold tracking-tight text-brand-800 tabular-nums sm:text-6xl">
                  {OFFER_CONFIG.rewardAmount}
                </span>
              </div>

              <h1
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-brand-800 sm:text-[1.75rem]"
                style={{ textWrap: 'balance' }}
              >
                {OFFER_CONFIG.headline}
              </h1>
            </div>

            {/* Subtle stitched leather divider */}
            <div className="my-6 h-px w-full coach-stitch-divider" aria-hidden="true" />

            {/* Clean 4-Step Summary */}
            <div>
              <h2 className="text-xs font-semibold tracking-wide text-coach-brass">
                How to enter
              </h2>

              <ol className="mt-4 space-y-3">
                {OFFER_CONFIG.steps.map((step) => (
                  <li key={step.number} className="flex items-center gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-brand-800 font-display text-xs font-semibold tabular-nums text-brand-50">
                      {step.number}
                    </span>
                    <p className="text-sm font-medium text-brand-800">{step.title}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Primary Offer Redirect CTA */}
            <div className="mt-7">
              <a
                href={hasOfferUrl ? offerConfig.url : '#configure-offer'}
                target={hasOfferUrl && offerConfig.openInNewTab ? '_blank' : undefined}
                rel={hasOfferUrl && offerConfig.openInNewTab ? 'noopener noreferrer' : undefined}
                onClick={handleCtaClick}
                className="flex w-full items-center justify-center gap-2.5 bg-brand-800 px-6 py-4 text-base font-semibold text-brand-50 transition-colors duration-200 hover:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              >
                <span>{offerConfig.buttonLabel || OFFER_CONFIG.buttonText}</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Footer Disclaimer */}
      <footer className="px-6 pb-8 text-center text-xs leading-relaxed text-[#706052]">
        <p className="mx-auto max-w-lg">{OFFER_CONFIG.disclaimer}</p>
      </footer>

      <OfferSettingsDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        config={offerConfig}
        onSave={handleSaveConfig}
      />
    </div>
  );
}

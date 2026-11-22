import React from 'react';
import { Calculator, Sparkles } from 'lucide-react';
import { CurrencyConfig, CurrencyCode } from '../types';
import { CURRENCIES } from '../data/pricelist';

interface NavbarProps {
  totalItemsCount: number;
  onOpenDrawer: () => void;
  currentCurrency: CurrencyConfig;
  onCurrencyChange: (currency: CurrencyConfig) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalItemsCount,
  onOpenDrawer,
  currentCurrency,
  onCurrencyChange,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-neutral-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-amber-500 to-amber-300 text-neutral-950 font-black text-sm shadow-sm group-hover:scale-105 transition-transform">
            RD
          </span>
          <span className="font-semibold tracking-tight text-neutral-100">
            Rahul Dabhi <span className="text-amber-400 font-normal">Studio</span>
          </span>
        </a>

        {/* Zone 2: 4-5 single-line clean nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300">
          <a
            href="#all-services"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            All Services
          </a>
          <a
            href="#logo-branding"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Logo Tiers
          </a>
          <a
            href="#motion-showcase"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Motion & Reels
          </a>
          <a
            href="#curated-packages"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Bundles
          </a>
          <a
            href="#workflow"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Workflow
          </a>
        </nav>

        {/* Zone 3: Currency selector & 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Currency select */}
          <div className="flex items-center rounded-lg border border-neutral-800 bg-neutral-900 px-2 py-1 text-xs">
            <select
              value={currentCurrency.code}
              onChange={(e) =>
                onCurrencyChange(CURRENCIES[e.target.value as CurrencyCode])
              }
              className="bg-transparent text-neutral-200 font-medium focus:outline-none cursor-pointer"
              aria-label="Currency"
            >
              <option value="INR" className="bg-neutral-900 text-neutral-100">
                INR (₹)
              </option>
              <option value="USD" className="bg-neutral-900 text-neutral-100">
                USD ($)
              </option>
              <option value="EUR" className="bg-neutral-900 text-neutral-100">
                EUR (€)
              </option>
              <option value="GBP" className="bg-neutral-900 text-neutral-100">
                GBP (£)
              </option>
              <option value="AED" className="bg-neutral-900 text-neutral-100">
                AED
              </option>
            </select>
          </div>

          {/* Primary Action Button */}
          <button
            onClick={onOpenDrawer}
            className="relative flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-neutral-950 hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 shadow-sm active:scale-95"
          >
            <Calculator className="h-4 w-4" />
            <span>Estimate Quote</span>
            {totalItemsCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-950 text-[10px] font-bold text-amber-400">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

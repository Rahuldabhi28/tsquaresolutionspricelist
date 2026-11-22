import React from 'react';
import { motion } from 'motion/react';
import { Package, Sparkles, Check, ArrowRight } from 'lucide-react';
import { CURATED_PACKAGES, PRICELIST_ITEMS } from '../data/pricelist';
import { CurrencyConfig, CuratedPackage } from '../types';
import { formatCurrency } from '../utils/format';
import { IMAGES } from '../assets/images';

interface PackagesSectionProps {
  onLoadPackage: (pkg: CuratedPackage) => void;
  currency: CurrencyConfig;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  onLoadPackage,
  currency,
}) => {
  return (
    <section id="curated-packages" className="border-b border-neutral-800 bg-neutral-900/30 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              Cost-Saving Bundles
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Curated Service Kits
            </h2>
            <p className="mt-2 text-sm text-neutral-300 max-w-xl">
              Pre-configured project suites combining branding, packaging, print, and video with bundle savings.
            </p>
          </div>

          <div className="text-xs text-neutral-400">
            One-click add all package items directly into your custom estimate.
          </div>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-12">
          {CURATED_PACKAGES.map((pkg) => {
            const savings = pkg.originalPrice - pkg.bundlePrice;

            return (
              <motion.div
                key={pkg.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 lg:p-7 transition-all ${
                  pkg.highlight
                    ? 'border-amber-400 bg-neutral-900 shadow-xl shadow-amber-500/10'
                    : 'border-neutral-800 bg-neutral-900/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                      Special Bundle
                    </span>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded">
                      Save {formatCurrency(savings, currency)}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mt-3">{pkg.name}</h3>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    {pkg.tagline}
                  </p>

                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-white font-mono tabular-nums">
                      {formatCurrency(pkg.bundlePrice, currency)}
                    </span>
                    <span className="text-sm text-neutral-500 line-through font-mono">
                      {formatCurrency(pkg.originalPrice, currency)}
                    </span>
                  </div>

                  <div className="my-5 border-t border-neutral-800" />

                  {/* Included Items */}
                  <div className="space-y-2.5 text-xs text-neutral-200">
                    <div className="font-semibold text-neutral-400 text-[11px] uppercase tracking-wider">
                      Included in this pack:
                    </div>
                    {pkg.itemIds.map(({ id, quantity }) => {
                      const item = PRICELIST_ITEMS.find((i) => i.id === id);
                      if (!item) return null;
                      return (
                        <div key={id} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>
                            {item.title}{' '}
                            {quantity > 1 && (
                              <strong className="text-amber-400 font-mono">
                                (x{quantity})
                              </strong>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-neutral-800">
                  <button
                    onClick={() => onLoadPackage(pkg)}
                    className={`w-full flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-all ${
                      pkg.highlight
                        ? 'bg-amber-400 text-neutral-950 hover:bg-amber-300'
                        : 'bg-neutral-800 text-neutral-200 hover:bg-neutral-700 hover:text-white'
                    }`}
                  >
                    <span>Load Bundle into Estimate</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Packaging Banner Showcase */}
        <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-7 p-6 sm:p-10 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Packaging & Physical Merchandise
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                From Die-Cuts to Retail Shelves
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-xl">
                Every packaging design includes 2 concept directions, print-accurate vector dielines, and 3D photorealistic mockups ready for commercial mass production.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs text-neutral-400">
                <span>Box & Pouch Dielines</span>
                <span aria-hidden="true">·</span>
                <span>Single & 4-Colour Bag Printing</span>
                <span aria-hidden="true">·</span>
                <span>Stickers & Danglers</span>
              </div>
            </div>

            <div className="md:col-span-5 h-64 md:h-full relative overflow-hidden">
              <img
                src={IMAGES.packagingDisplay}
                alt="Luxury Packaging and Stationery Mockup"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-transparent to-transparent md:block hidden" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

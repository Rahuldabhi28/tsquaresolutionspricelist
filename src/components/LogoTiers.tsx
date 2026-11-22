import React from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Layers, Shield, Plus, CheckCircle2 } from 'lucide-react';
import { CurrencyConfig, PriceItem } from '../types';
import { formatCurrency } from '../utils/format';

interface LogoTiersProps {
  items: PriceItem[];
  selectedQuantities: Record<string, number>;
  onUpdateQuantity: (id: string, delta: number) => void;
  currency: CurrencyConfig;
}

export const LogoTiers: React.FC<LogoTiersProps> = ({
  items,
  selectedQuantities,
  onUpdateQuantity,
  currency,
}) => {
  const basic = items.find((i) => i.id === 'logo-basic');
  const standard = items.find((i) => i.id === 'logo-standard');
  const premium = items.find((i) => i.id === 'logo-premium');
  const branding = items.find((i) => i.id === 'logo-branding');

  const tiers = [
    {
      item: basic,
      badge: 'Starter',
      concepts: '2 Concepts',
      revisions: '2 Rounds',
      vectorSource: true,
      guidelines: false,
      socialKit: false,
      priorityDelivery: false,
      popular: false,
    },
    {
      item: standard,
      badge: 'Most Popular',
      concepts: '3 Concepts',
      revisions: '3 Rounds',
      vectorSource: true,
      guidelines: 'Color & Typography Palette',
      socialKit: false,
      priorityDelivery: false,
      popular: true,
    },
    {
      item: premium,
      badge: 'Full Corporate Suite',
      concepts: '4 Bespoke Concepts',
      revisions: 'Unlimited Minor',
      vectorSource: true,
      guidelines: 'Mini Brand Guidelines Sheet',
      socialKit: true,
      priorityDelivery: true,
      popular: false,
    },
  ];

  return (
    <section id="logo-branding" className="border-b border-neutral-800 bg-neutral-900/40 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
            Signature Identity Design
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Logo Design & Brand Identity Packages
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-300">
            Crafted for longevity, legibility, and brand recognition. Choose the exact tier that matches your company's stage.
          </p>
        </div>

        {/* 3 Tier Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-8">
          {tiers.map(({ item, badge, concepts, revisions, vectorSource, guidelines, socialKit, priorityDelivery, popular }) => {
            if (!item) return null;
            const quantity = selectedQuantities[item.id] || 0;
            const isSelected = quantity > 0;

            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 lg:p-8 transition-all ${
                  popular
                    ? 'border-amber-400 bg-neutral-900 shadow-xl shadow-amber-500/10 ring-1 ring-amber-400'
                    : 'border-neutral-800 bg-neutral-900/60'
                }`}
              >
                {popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-neutral-950 uppercase tracking-wide">
                    {badge}
                  </div>
                )}

                <div>
                  <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    {item.title}
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl lg:text-4xl font-extrabold text-white font-mono tabular-nums">
                      {formatCurrency(item.price, currency)}
                    </span>
                    <span className="text-xs text-amber-400">*flat rate</span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="my-6 border-t border-neutral-800" />

                  {/* Feature Checklist */}
                  <ul className="space-y-3 text-xs text-neutral-200">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                      <span><strong>{concepts}</strong> custom exploration</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                      <span><strong>{revisions}</strong> of revisions</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>Master Vector Files (AI, EPS, SVG, PDF)</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>Transparent Web PNG + High-Res JPG</span>
                    </li>
                    {guidelines ? (
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                        <span>{guidelines}</span>
                      </li>
                    ) : (
                      <li className="flex items-center gap-2.5 text-neutral-500">
                        <span className="h-4 w-4 inline-flex items-center justify-center shrink-0">✕</span>
                        <span className="line-through">Brand Guidelines Sheet</span>
                      </li>
                    )}
                    {socialKit ? (
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                        <span>Social Media Profile Kit (Avatar & Banners)</span>
                      </li>
                    ) : (
                      <li className="flex items-center gap-2.5 text-neutral-500">
                        <span className="h-4 w-4 inline-flex items-center justify-center shrink-0">✕</span>
                        <span className="line-through">Social Media Profile Kit</span>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-800">
                  <div className="text-[11px] text-neutral-400 mb-3">
                    Turnaround: {item.turnaround}
                  </div>
                  {isSelected ? (
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-full rounded-lg bg-amber-400/20 border border-amber-400 text-amber-300 py-2.5 text-xs font-semibold hover:bg-amber-400/30 transition-colors"
                    >
                      Selected ({quantity} in Estimate) - Click to Remove
                    </button>
                  ) : (
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className={`w-full rounded-lg py-2.5 text-xs font-semibold transition-all ${
                        popular
                          ? 'bg-amber-400 text-neutral-950 hover:bg-amber-300'
                          : 'bg-neutral-800 text-neutral-200 hover:bg-neutral-700 hover:text-white'
                      }`}
                    >
                      Select {item.title}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Logo Branding Highlight Card */}
        {branding && (
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/80 p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
                <Layers className="h-3.5 w-3.5" />
                <span>Complete Identity System</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                {branding.title} — {formatCurrency(branding.price, currency)}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300">
                {branding.description} Includes complete brand manual, official typography pairing, exact CMYK & HEX color codes, and pattern design.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              {(selectedQuantities[branding.id] || 0) > 0 ? (
                <button
                  onClick={() => onUpdateQuantity(branding.id, -1)}
                  className="rounded-lg bg-amber-400/20 border border-amber-400 text-amber-300 px-5 py-2.5 text-xs font-semibold hover:bg-amber-400/30 transition-colors"
                >
                  Selected ({selectedQuantities[branding.id]} in Estimate)
                </button>
              ) : (
                <button
                  onClick={() => onUpdateQuantity(branding.id, 1)}
                  className="rounded-lg bg-amber-400 px-5 py-2.5 text-xs font-semibold text-neutral-950 hover:bg-amber-300 transition-colors"
                >
                  Add Brand Identity Kit ({formatCurrency(branding.price, currency)})
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

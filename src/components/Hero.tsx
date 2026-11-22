import React from 'react';
import { motion } from 'motion/react';
import { Search, Sparkles, ArrowRight, ShieldCheck, Clock, FileCheck } from 'lucide-react';
import { IMAGES } from '../assets/images';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  onSearchChange,
  onOpenEstimator,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-neutral-800 bg-neutral-950 py-12 lg:py-16">
      {/* Subtle background ambient mesh */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-amber-500/30 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 text-xs font-medium text-amber-400 tracking-wider uppercase"
            >
              <span>Creative Studio Rate Card</span>
              <span aria-hidden="true">·</span>
              <span>2026 Commercial Pricing</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance leading-tight"
            >
              Graphic Design & Motion Visuals Built for High Impact
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed"
            >
              Transparent fixed pricing for packaging, brand identities, motion reels,
              print collateral, and social media. Build your custom project estimate
              in seconds and export direct to WhatsApp or PDF.
            </motion.p>

            {/* Live Search & Quick Action */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="space-y-3 pt-2"
            >
              <div className="relative max-w-xl">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search any service (e.g., Reel, Packaging, Logo, Flyer, Card)..."
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-900/90 pl-11 pr-4 py-3 text-sm text-neutral-100 placeholder-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-white px-2 py-1 rounded bg-neutral-800"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={onOpenEstimator}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-amber-300 transition-colors shadow-sm"
                >
                  <span>Build Custom Estimate</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#all-services"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900/80 px-4 py-2.5 text-sm font-medium text-neutral-200 hover:bg-neutral-800 hover:text-white transition-colors"
                >
                  <span>Browse 25 Services</span>
                </a>
              </div>
            </motion.div>

            {/* Proof & Reliability Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-800/80 text-xs text-neutral-400"
            >
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                <span>24 - 48h Rapid Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Print-Ready Vector Files</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
                <span>100% Commercial Rights</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Studio Image & Visual Anchor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl">
              <img
                src={IMAGES.heroStudio}
                alt="Rahul Dabhi Graphic Design Studio Workspace"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
                onError={(e) => {
                  // Fallback container in case of network variance
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-neutral-800/80">
                <div className="flex items-center justify-between text-xs">
                  <div className="font-semibold text-white">Rahul Dabhi Creative Studio</div>
                  <div className="text-amber-400 font-mono">Ahmedabad & Global</div>
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">
                  Brand Identity · Packaging Systems · Kinetic Reels · Marketing Print
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

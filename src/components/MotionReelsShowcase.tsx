import React from 'react';
import { motion } from 'motion/react';
import { Play, Video, Film, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { CurrencyConfig, PriceItem } from '../types';
import { formatCurrency } from '../utils/format';
import { IMAGES } from '../assets/images';

interface MotionReelsShowcaseProps {
  items: PriceItem[];
  selectedQuantities: Record<string, number>;
  onUpdateQuantity: (id: string, delta: number) => void;
  currency: CurrencyConfig;
}

export const MotionReelsShowcase: React.FC<MotionReelsShowcaseProps> = ({
  items,
  selectedQuantities,
  onUpdateQuantity,
  currency,
}) => {
  const reelItems = items.filter((i) => i.category === 'social_motion');

  return (
    <section id="motion-showcase" className="border-b border-neutral-800 bg-neutral-950 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Visual Monitor / Studio Media */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl">
              <img
                src={IMAGES.motionDisplay}
                alt="Motion Graphics and Video Reels Timeline"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-neutral-950/85 backdrop-blur-md border border-neutral-800">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                  <Film className="h-4 w-4" />
                  <span>High-Converting Video Content</span>
                </div>
                <p className="text-[11px] text-neutral-300 mt-1">
                  Optimized for Instagram Reels, YouTube Shorts, & TikTok algorithms with dynamic sound sync.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Motion & Social Service Cards */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
                Motion & Short-Form Video Production
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Kinetic Reels & Social Visuals
              </h2>
              <p className="mt-2 text-sm text-neutral-300">
                Engage mobile audiences with scroll-stopping kinetic typography, smooth pacing, and broadcast-quality exports.
              </p>
            </div>

            <div className="space-y-3">
              {reelItems.map((item) => {
                const quantity = selectedQuantities[item.id] || 0;
                const isSelected = quantity > 0;

                return (
                  <div
                    key={item.id}
                    className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl border transition-all ${
                      isSelected
                        ? 'border-amber-400 bg-neutral-900/90 shadow-md'
                        : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 hover:bg-neutral-900/70'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-base font-bold text-white">
                          {item.title}
                        </span>
                        {item.unitNote && (
                          <span className="text-[11px] text-amber-400 font-mono">
                            ({item.unitNote})
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-300 mt-1">
                        {item.description}
                      </p>
                      <div className="text-[11px] text-neutral-400 mt-1">
                        Turnaround: {item.turnaround} · Deliverables: {item.deliverables.slice(0, 2).join(', ')}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 shrink-0">
                      <div className="text-right">
                        <div className="text-lg font-bold text-white font-mono tabular-nums">
                          {formatCurrency(item.price, currency)}
                        </div>
                      </div>

                      {isSelected ? (
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="rounded-lg bg-amber-400/20 border border-amber-400 text-amber-300 px-3 py-1.5 text-xs font-semibold hover:bg-amber-400/30"
                        >
                          Added ({quantity})
                        </button>
                      ) : (
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="rounded-lg bg-neutral-800 hover:bg-amber-400 hover:text-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-neutral-200 transition-colors"
                        >
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

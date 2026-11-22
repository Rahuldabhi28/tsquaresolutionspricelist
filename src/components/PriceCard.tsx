import React from 'react';
import { motion } from 'motion/react';
import { Plus, Minus, Check, Clock, Layers, Sparkles } from 'lucide-react';
import { PriceItem, CurrencyConfig } from '../types';
import { formatCurrency } from '../utils/format';

interface PriceCardProps {
  item: PriceItem;
  quantity: number;
  onUpdateQuantity: (id: string, delta: number) => void;
  currency: CurrencyConfig;
}

export const PriceCard: React.FC<PriceCardProps> = ({
  item,
  quantity,
  onUpdateQuantity,
  currency,
}) => {
  const isSelected = quantity > 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className={`group relative flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 ${
        isSelected
          ? 'border-amber-400/80 bg-neutral-900/90 shadow-lg shadow-amber-500/5 ring-1 ring-amber-400/40'
          : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 hover:bg-neutral-900/70'
      }`}
    >
      <div>
        {/* Top Header Row: Category / Note & Price */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex-1">
            {item.unitNote && (
              <div className="text-[11px] font-semibold tracking-wider uppercase text-amber-400 mb-1">
                {item.unitNote}
              </div>
            )}
            <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
              {item.title}
            </h3>
          </div>

          <div className="text-right shrink-0">
            <div className="text-xl sm:text-2xl font-extrabold text-white font-mono tabular-nums">
              {formatCurrency(item.price, currency)}
            </div>
            {item.price === 200 || item.price === 500 && item.title.includes('PER PAGE') ? (
              <div className="text-[10px] text-neutral-400">per unit/page</div>
            ) : null}
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-4">
          {item.description}
        </p>

        {/* Deliverables / Specifications */}
        <div className="mb-4 space-y-1.5 pt-3 border-t border-neutral-800/70 text-xs text-neutral-400">
          <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            <span>Turnaround: {item.turnaround}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-[11px] text-neutral-400">
            {item.deliverables.map((del, idx) => (
              <React.Fragment key={idx}>
                <span>{del}</span>
                {idx < item.deliverables.length - 1 && (
                  <span className="text-neutral-600" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Note if any */}
        {item.tierNote && (
          <div className="mb-4 text-[11px] text-neutral-400 italic">
            {item.tierNote}
          </div>
        )}
      </div>

      {/* Card Action Controls */}
      <div className="mt-2 pt-3 border-t border-neutral-800/80 flex items-center justify-between gap-3">
        {isSelected ? (
          <div className="flex items-center justify-between w-full bg-neutral-950 rounded-lg p-1 border border-neutral-800">
            <button
              onClick={() => onUpdateQuantity(item.id, -1)}
              className="flex h-8 w-8 items-center justify-center rounded-md bg-neutral-800 text-neutral-200 hover:bg-neutral-700 hover:text-white transition-colors"
              aria-label={`Decrease quantity of ${item.title}`}
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <div className="px-3 text-xs font-semibold text-amber-400 font-mono tabular-nums">
              {quantity} in estimate ({formatCurrency(item.price * quantity, currency)})
            </div>
            <button
              onClick={() => onUpdateQuantity(item.id, 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md bg-neutral-800 text-neutral-200 hover:bg-neutral-700 hover:text-white transition-colors"
              aria-label={`Increase quantity of ${item.title}`}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => onUpdateQuantity(item.id, 1)}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-neutral-800/90 hover:bg-amber-400 hover:text-neutral-950 px-4 py-2.5 text-xs font-semibold text-neutral-200 transition-all duration-150 active:scale-98"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add to Estimate</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};

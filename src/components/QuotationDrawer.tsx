import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Share2,
  Printer,
  Copy,
  Check,
  Calculator,
  ArrowRight,
  Sparkles,
  Phone,
  User,
  Building,
} from 'lucide-react';
import { SelectedQuoteItem, CurrencyConfig } from '../types';
import { formatCurrency, formatQuoteSummary, createWhatsAppShareUrl } from '../utils/format';
import { PrintableInvoice } from './PrintableInvoice';
import { PRICELIST_ITEMS } from '../data/pricelist';

interface QuotationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: SelectedQuoteItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearAll: () => void;
  currency: CurrencyConfig;
}

export const QuotationDrawer: React.FC<QuotationDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onClearAll,
  currency,
}) => {
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectNote, setProjectNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  const subtotal = items.reduce(
    (acc, { item, quantity }) => acc + item.price * quantity,
    0
  );

  const handleCopyQuote = () => {
    const text = formatQuoteSummary(items, subtotal, currency, clientName, businessName);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppClick = () => {
    const url = createWhatsAppShareUrl(items, subtotal, currency, clientName, businessName);
    window.open(url, '_blank');
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm"
        />

        {/* Slide-out Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative z-10 flex h-full w-full max-w-lg flex-col bg-neutral-900 border-l border-neutral-800 shadow-2xl"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-neutral-800 p-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-neutral-950 font-bold">
                <Calculator className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Project Cost Estimator</h2>
                <div className="text-[11px] text-neutral-400">
                  {items.length} service{items.length === 1 ? '' : 's'} selected
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  onClick={onClearAll}
                  className="rounded px-2 py-1 text-xs text-neutral-400 hover:text-red-400 transition-colors"
                >
                  Clear
                </button>
              )}
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-colors"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {items.length === 0 ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-800 text-neutral-400">
                  <Calculator className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white">Your Estimate is Empty</h3>
                  <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                    Select any graphic design service or bundled kit from the pricelist to calculate instant totals.
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-800/80 space-y-2">
                  <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                    Quick Suggestions:
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 text-xs">
                    <button
                      onClick={() => onUpdateQuantity('logo-standard', 1)}
                      className="px-3 py-1.5 rounded-lg border border-neutral-700 bg-neutral-800 text-neutral-200 hover:border-amber-400 hover:text-white"
                    >
                      + Logo Standard (₹3,000)
                    </button>
                    <button
                      onClick={() => onUpdateQuantity('packaging-design', 1)}
                      className="px-3 py-1.5 rounded-lg border border-neutral-700 bg-neutral-800 text-neutral-200 hover:border-amber-400 hover:text-white"
                    >
                      + Packaging (₹1,500)
                    </button>
                    <button
                      onClick={() => onUpdateQuantity('social-media-post', 3)}
                      className="px-3 py-1.5 rounded-lg border border-neutral-700 bg-neutral-800 text-neutral-200 hover:border-amber-400 hover:text-white"
                    >
                      + 3x Social Posts (₹600)
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* List of Selected Items */}
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Selected Services
                  </div>
                  {items.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-950/60 p-3.5"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-white truncate">
                          {item.title}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-neutral-400 mt-0.5">
                          <span className="font-mono text-amber-400">
                            {formatCurrency(item.price, currency)}
                          </span>
                          {item.unitNote && (
                            <>
                              <span>·</span>
                              <span className="truncate">{item.unitNote}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {/* Stepper */}
                        <div className="flex items-center rounded-lg border border-neutral-800 bg-neutral-900 p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded text-neutral-400 hover:bg-neutral-800 hover:text-white"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-white font-mono">
                            {quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded text-neutral-400 hover:bg-neutral-800 hover:text-white"
                            aria-label="Increase"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Line Total */}
                        <div className="w-16 text-right font-mono text-xs font-bold text-white tabular-nums">
                          {formatCurrency(item.price * quantity, currency)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Client Information Form */}
                <div className="space-y-3 pt-2 border-t border-neutral-800">
                  <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Quotation Details (Optional)
                  </div>
                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">
                        Your Name / Contact Person
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500" />
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g., Rahul / Sarah"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">
                        Brand / Business Name
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500" />
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="e.g., Luminaire Apparel"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">
                        WhatsApp / Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500" />
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g., +91 98765 43210"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Drawer Footer (Subtotal & Actions) */}
          {items.length > 0 && (
            <div className="border-t border-neutral-800 bg-neutral-950 p-5 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-neutral-300">
                  Estimated Total:
                </span>
                <span className="text-2xl font-black text-amber-400 font-mono tabular-nums">
                  {formatCurrency(subtotal, currency)}
                </span>
              </div>

              {/* Action Buttons Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={handleWhatsAppClick}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-3 text-xs font-bold transition-all shadow-sm"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Send on WhatsApp</span>
                </button>

                <button
                  onClick={() => setShowInvoiceModal(true)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 py-2.5 px-3 text-xs font-bold transition-all shadow-sm"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / PDF View</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  onClick={handleCopyQuote}
                  className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Formatted Quote</span>
                    </>
                  )}
                </button>

                <span className="text-[11px] text-neutral-500">
                  Fixed rates · Tax separate
                </span>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Printable Invoice Modal */}
      {showInvoiceModal && (
        <PrintableInvoice
          items={items}
          subtotal={subtotal}
          currency={currency}
          clientName={clientName}
          businessName={businessName}
          phone={phone}
          notes={projectNote}
          onClose={() => setShowInvoiceModal(false)}
        />
      )}
    </>
  );
};

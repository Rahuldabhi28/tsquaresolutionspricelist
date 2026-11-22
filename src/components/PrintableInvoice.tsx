import React from 'react';
import { SelectedQuoteItem, CurrencyConfig } from '../types';
import { formatCurrency } from '../utils/format';

interface PrintableInvoiceProps {
  items: SelectedQuoteItem[];
  subtotal: number;
  currency: CurrencyConfig;
  clientName: string;
  businessName: string;
  phone: string;
  notes: string;
  onClose: () => void;
}

export const PrintableInvoice: React.FC<PrintableInvoiceProps> = ({
  items,
  subtotal,
  currency,
  clientName,
  businessName,
  phone,
  notes,
  onClose,
}) => {
  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const quoteId = `QT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-md p-4 sm:p-6 lg:p-12 flex justify-center">
      <div className="relative w-full max-w-4xl bg-white text-neutral-900 rounded-xl shadow-2xl p-8 sm:p-12 self-start print:shadow-none print:p-0 print:m-0">
        {/* Header Controls (Hidden during print) */}
        <div className="no-print flex items-center justify-between pb-6 mb-8 border-b border-neutral-200">
          <div className="text-xs text-neutral-500">
            Official Design Quotation Document · Ready for Print / PDF Export
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-neutral-900 text-white rounded-lg text-xs font-semibold hover:bg-neutral-800 transition-colors"
            >
              Print / Save as PDF
            </button>
            <button
              onClick={onClose}
              className="px-3 py-2 border border-neutral-300 text-neutral-700 rounded-lg text-xs font-semibold hover:bg-neutral-100 transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>

        {/* Invoice Header */}
        <div className="flex justify-between items-start gap-8 mb-8 pb-8 border-b border-neutral-200">
          <div>
            <div className="text-2xl font-black tracking-tight text-neutral-900">
              T SQUARE <span className="text-[#F17A24] font-normal">SOLUTIONS</span>
            </div>
            <div className="text-xs text-neutral-500 mt-1">
              Graphic Design & Creative Visuals Studio
            </div>
          </div>

          <div className="text-right">
            <div className="text-xl font-bold uppercase tracking-wider text-neutral-900">
              Quotation
            </div>
            <div className="text-xs text-neutral-600 font-mono mt-1">
              Ref: {quoteId}
            </div>
            <div className="text-xs text-neutral-600 mt-0.5">
              Date: {currentDate}
            </div>
            <div className="text-xs text-neutral-500 mt-0.5">
              Valid for: 30 Days
            </div>
          </div>
        </div>

        {/* Client & Bill To */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
              Quotation Prepared For
            </div>
            <div className="text-sm font-bold text-neutral-900">
              {clientName || 'Valued Client'}
            </div>
            {businessName && (
              <div className="text-xs text-neutral-700 font-medium">
                Company: {businessName}
              </div>
            )}
            {phone && (
              <div className="text-xs text-neutral-600">
                Contact: {phone}
              </div>
            )}
          </div>

          <div className="text-right">
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
              Project Delivery Standard
            </div>
            <div className="text-xs text-neutral-700 space-y-0.5">
              <p>Turnaround: 24h - 4 Business Days</p>
              <p>Formats: Vector AI / EPS, Print PDF, 4K Web PNG</p>
              <p>Revisions: As per service tier specification</p>
            </div>
          </div>
        </div>

        {/* Itemized Table */}
        <table className="w-full text-left text-xs mb-8 border-collapse">
          <thead>
            <tr className="border-b-2 border-neutral-900 text-neutral-800">
              <th className="py-2.5 font-bold">#</th>
              <th className="py-2.5 font-bold">Service Description</th>
              <th className="py-2.5 font-bold">Specifications / Notes</th>
              <th className="py-2.5 font-bold text-center">Qty</th>
              <th className="py-2.5 font-bold text-right">Unit Rate</th>
              <th className="py-2.5 font-bold text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {items.map(({ item, quantity }, idx) => (
              <tr key={item.id} className="text-neutral-700">
                <td className="py-3 font-mono text-neutral-400">{idx + 1}</td>
                <td className="py-3 font-semibold text-neutral-900">
                  {item.title}
                </td>
                <td className="py-3 text-neutral-500">
                  {item.unitNote || '-'}
                </td>
                <td className="py-3 text-center font-mono font-medium">
                  {quantity}
                </td>
                <td className="py-3 text-right font-mono tabular-nums">
                  {formatCurrency(item.price, currency)}
                </td>
                <td className="py-3 text-right font-mono font-bold text-neutral-900 tabular-nums">
                  {formatCurrency(item.price * quantity, currency)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-neutral-900 font-bold text-neutral-900 text-sm">
              <td colSpan={4} className="py-4 text-right">
                Grand Total:
              </td>
              <td colSpan={2} className="py-4 text-right font-mono text-lg text-neutral-950">
                {formatCurrency(subtotal, currency)}
              </td>
            </tr>
          </tfoot>
        </table>

        {/* Notes & Terms */}
        <div className="border-t border-neutral-200 pt-6 text-[11px] text-neutral-500 space-y-1.5">
          <div className="font-bold text-neutral-700 uppercase tracking-wider text-[10px]">
            Commercial Terms & Notes:
          </div>
          <p>• 50% advance required upon project initiation, balance 50% upon final artwork approval before master source file transfer.</p>
          <p>• All final deliverables include complete commercial usage rights and high-resolution output files.</p>
          <p>• Revisions beyond specified tier allowances will be quoted separately.</p>
          {notes && <p className="italic text-neutral-800 pt-1">Client Note: {notes}</p>}
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-200 flex justify-between items-center text-xs text-neutral-500">
          <div>Thank you for choosing T SQUARE SOLUTIONS.</div>
          <div className="font-mono">Authorized Signature</div>
        </div>
      </div>
    </div>
  );
};

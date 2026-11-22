import { CurrencyConfig, SelectedQuoteItem } from '../types';

export function formatCurrency(
  amountInINR: number,
  currency: CurrencyConfig
): string {
  const converted = Math.round(amountInINR * currency.rate);
  if (currency.code === 'INR') {
    return `₹${converted.toLocaleString('en-IN')}`;
  }
  return `${currency.symbol}${converted.toLocaleString()}`;
}

export function formatQuoteSummary(
  items: SelectedQuoteItem[],
  subtotal: number,
  currency: CurrencyConfig,
  clientName?: string,
  businessName?: string
): string {
  const dateStr = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  let text = `*GRAPHIC DESIGN ESTIMATE / QUOTATION*\n`;
  text += `Date: ${dateStr}\n`;
  if (clientName) text += `Client: ${clientName}\n`;
  if (businessName) text += `Brand: ${businessName}\n`;
  text += `------------------------------------\n`;

  items.forEach(({ item, quantity }, index) => {
    const itemTotal = item.price * quantity;
    text += `${index + 1}. ${item.title} x${quantity} = ${formatCurrency(itemTotal, currency)}\n`;
    if (item.unitNote) text += `   Note: ${item.unitNote}\n`;
  });

  text += `------------------------------------\n`;
  text += `*ESTIMATED TOTAL: ${formatCurrency(subtotal, currency)}*\n`;
  text += `File Formats: Print-ready vector (AI/EPS/PDF) + Web PNG/MP4\n`;
  text += `\nPrepared via T SQUARE SOLUTIONS Graphic Design Rate Card.`;

  return text;
}

export function createWhatsAppShareUrl(
  items: SelectedQuoteItem[],
  subtotal: number,
  currency: CurrencyConfig,
  clientName?: string,
  businessName?: string
): string {
  const message = formatQuoteSummary(items, subtotal, currency, clientName, businessName);
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

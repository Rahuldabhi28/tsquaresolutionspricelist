export type Category = 
  | 'all'
  | 'branding'
  | 'packaging'
  | 'social_motion'
  | 'print_editorial'
  | 'photo_mockup';

export interface PriceItem {
  id: string;
  title: string;
  price: number;
  unitNote?: string;
  category: Category;
  description: string;
  turnaround: string;
  deliverables: string[];
  popular?: boolean;
  tierNote?: string;
}

export interface SelectedQuoteItem {
  item: PriceItem;
  quantity: number;
}

export interface CuratedPackage {
  id: string;
  name: string;
  tagline: string;
  itemIds: { id: string; quantity: number }[];
  originalPrice: number;
  bundlePrice: number;
  highlight?: boolean;
}

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // relative to INR
}

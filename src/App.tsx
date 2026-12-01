import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  Printer,
  Palette,
  Film,
  Camera,
  FileText,
  BookOpen,
  Info,
} from 'lucide-react';
import { TSquareLogo } from './components/TSquareLogo';

interface PriceRow {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  note?: string;
}

const BRAND_NAME = 'T SQUARE SOLUTIONS';

// 1. General Graphic Design Work (Sorted Low to High)
const GRAPHIC_DESIGN_ITEMS: PriceRow[] = [
  { id: '1', name: 'Social Media Post', price: '₹200', numericPrice: 200 },
  { id: '2', name: 'Mockup Design', price: '₹250', numericPrice: 250 },
  { id: '3', name: 'Facebook & LinkedIn Cover Page', price: '₹300', numericPrice: 300 },
  { id: '4', name: 'ID Card', price: '₹300', numericPrice: 300 },
  { id: '5', name: 'Certificate Design', price: '₹350', numericPrice: 350 },
  { id: '6', name: 'Invitation Card Design', price: '₹400', numericPrice: 400 },
  { id: '7', name: 'Business Card', price: '₹500', numericPrice: 500, note: 'Design' },
  { id: '8', name: 'Letterhead', price: '₹500', numericPrice: 500 },
  { id: '9', name: 'Cover Design', price: '₹500', numericPrice: 500 },
  { id: '10', name: 'Flyer/Brochure (Single Side)', price: '₹500', numericPrice: 500 },
  { id: '11', name: 'Menu Design (Per Page)', price: '₹500', numericPrice: 500 },
  { id: '12', name: 'Bill Book (Single Colour)', price: '₹500', numericPrice: 500 },
  { id: '13', name: 'Sticker Design', price: '₹800', numericPrice: 800 },
  { id: '14', name: 'Banner Design', price: '₹800', numericPrice: 800 },
  { id: '15', name: 'Voucher Design', price: '₹800', numericPrice: 800 },
  {
    id: '16',
    name: 'Packaging Design (Single Colour Box)',
    price: '₹800',
    numericPrice: 800,
    note: 'Single Colour',
  },
  { id: '17', name: 'Bag Design (Single Colour)', price: '₹800', numericPrice: 800 },
  { id: '18', name: 'Dangler', price: '₹1,000', numericPrice: 1000 },
  { id: '19', name: 'Bill Book (4 Colour)', price: '₹1,000', numericPrice: 1000 },
  { id: '20', name: 'Bag Design (4 Colour)', price: '₹1,200', numericPrice: 1200 },
  {
    id: '21',
    name: 'Packaging Design (4 Colour Box)',
    price: '₹1,500',
    numericPrice: 1500,
    note: '2 Options',
  },
];

// 2. Catalogue Design (Separate Section)
const CATALOGUE_DESIGN_ITEMS: PriceRow[] = [
  {
    id: 'cat-1',
    name: 'Title Page Design Charge',
    price: '₹1,000',
    numericPrice: 1000,
  },
  {
    id: 'cat-2',
    name: 'Inner Page Design (Per Side)',
    price: '₹800',
    numericPrice: 800,
  },
];

const CATALOGUE_REQUIREMENT_NOTE =
  'Product Photography & Product Details Provided by The Client.';

// 3. Logo Design (1 Main Title with 3 Sub-categories) & Logo Branding
const LOGO_DESIGN_TIERS: PriceRow[] = [
  {
    id: 'l-basic',
    name: 'Basic',
    price: '₹1,500*',
    numericPrice: 1500,
    note: '2 Concepts',
  },
  {
    id: 'l-standard',
    name: 'Standard',
    price: '₹3,000*',
    numericPrice: 3000,
    note: '3 Concepts',
  },
  {
    id: 'l-premium',
    name: 'Premium',
    price: '₹5,000*',
    numericPrice: 5000,
    note: '4 Bespoke Concepts',
  },
];

const LOGO_BRANDING_ITEM: PriceRow = {
  id: 'l-branding',
  name: 'Logo Branding',
  price: '₹10,000',
  numericPrice: 10000,
  note: 'Complete Brand Identity Kit',
};

// 4. Reel Creation & Video
const REEL_ITEMS: PriceRow[] = [
  {
    id: 'r1',
    name: 'Simple Reel Creation',
    price: '₹1,000',
    numericPrice: 1000,
    note: 'Short-Form Video Edit',
  },
  {
    id: 'r2',
    name: 'Motion Reel',
    price: '₹1,500',
    numericPrice: 1500,
    note: 'Motion Reel',
  },
  {
    id: 'r3',
    name: 'Reel Shoot, Script & Edit',
    price: '₹3,500',
    numericPrice: 3500,
    note: 'Complete Production',
  },
];

// 5. Product Photography
const PHOTO_ITEMS: PriceRow[] = [
  {
    id: 'p1',
    name: 'Product Photography',
    price: '₹250',
    numericPrice: 250,
    note: 'Single Product Per View (White Background)',
  },
  {
    id: 'p2',
    name: 'Photography Editing Charge',
    price: '₹100',
    numericPrice: 100,
    note: 'Extra Per View',
  },
];

// Terms & Conditions (T&C) - 3 Sections
interface TermClause {
  title: string;
  desc: string;
}

interface TermSection {
  sectionTitle: string;
  items: TermClause[];
}

const TERMS_AND_CONDITIONS_SECTIONS: TermSection[] = [
  {
    sectionTitle: 'Section A: Graphic Design',
    items: [
      {
        title: 'Deliverables',
        desc: 'Social media designs in high-res JPG/PNG; print items in CMYK PDF. Open files (AI, PSD, CDR) incur extra charges.',
      },
      {
        title: 'Catalogue Design',
        desc: 'Product photography & product details provided by the client.',
      },
      {
        title: 'Revisions',
        desc: 'Includes up to 3 rounds of minor edits (text/colour/layout). New design concepts will be billed separately.',
      },
      {
        title: 'Client Assets & Proofing',
        desc: 'Clients must provide all final content/logos and verify all spellings & details before approval.',
      },
      {
        title: 'Extras',
        desc: 'Printing fees, paid stock images, and premium fonts are billed extra.',
      },
    ],
  },
  {
    sectionTitle: 'Section B: Product Photography',
    items: [
      {
        title: 'Background Scope',
        desc: 'Product Photography (₹250 per view) covers single product per view with white background. Photography editing charge is ₹100 extra per view.',
      },
      {
        title: 'Deliverables & RAW Files',
        desc: 'Delivered as high-res edited JPG/PNG. Unedited/RAW files are not included.',
      },
      {
        title: 'Product Transport',
        desc: 'Clients must ship products to the studio. All return courier/shipping charges are borne by the client.',
      },
      {
        title: 'Approvals & Timeline',
        desc: 'On-set approvals (if client is present) or test shots are final. Delivery takes 8–15 working days post-selection.',
      },
      {
        title: 'Props & Models',
        desc: 'Custom props, food styling, and hired models incur extra charges.',
      },
    ],
  },
  {
    sectionTitle: 'Section C: General Terms',
    items: [
      {
        title: 'Payments',
        desc: '50% advance deposit to start. Final files are released only after 100% payment completion.',
      },
      {
        title: 'Rush Fees',
        desc: 'Projects needed within 24–48 hours incur a 25%–50% rush fee.',
      },
      {
        title: 'Inactivity',
        desc: 'No response/feedback for 15 consecutive days will close the project and forfeit the deposit.',
      },
      {
        title: 'Note',
        desc: 'Final project scope, pricing, and timelines are agreed upon prior to starting.',
      },
    ],
  },
];

export default function App() {
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);

  // Filter helpers
  const filterList = (list: PriceRow[]) => {
    if (!search.trim()) return list;
    const q = search.toLowerCase();
    return list.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.note && item.note.toLowerCase().includes(q)) ||
        item.price.toLowerCase().includes(q)
    );
  };

  const filteredGraphic = filterList(GRAPHIC_DESIGN_ITEMS);
  const filteredCatalogue = filterList(CATALOGUE_DESIGN_ITEMS);
  const filteredLogoTiers = LOGO_DESIGN_TIERS.filter(
    (tier) =>
      !search.trim() ||
      'logo design'.includes(search.toLowerCase()) ||
      tier.name.toLowerCase().includes(search.toLowerCase()) ||
      tier.price.toLowerCase().includes(search.toLowerCase()) ||
      (tier.note && tier.note.toLowerCase().includes(search.toLowerCase()))
  );
  const filteredLogoBranding =
    !search.trim() ||
    LOGO_BRANDING_ITEM.name.toLowerCase().includes(search.toLowerCase()) ||
    LOGO_BRANDING_ITEM.price.toLowerCase().includes(search.toLowerCase())
      ? LOGO_BRANDING_ITEM
      : null;

  const filteredReels = filterList(REEL_ITEMS);
  const filteredPhoto = filterList(PHOTO_ITEMS);

  const formatItemForText = (item: PriceRow) => {
    return `• ${item.name} - ${item.price}${item.note ? ` (${item.note})` : ''}`;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    const text =
      `${BRAND_NAME} - GRAPHIC DESIGN PRICELIST\n\n` +
      `GRAPHIC DESIGN WORK (Low to High):\n` +
      GRAPHIC_DESIGN_ITEMS.map((i) => formatItemForText(i)).join('\n') +
      `\n\nCATALOGUE DESIGN:\n` +
      CATALOGUE_DESIGN_ITEMS.map((i) => formatItemForText(i)).join('\n') +
      `\n   "${CATALOGUE_REQUIREMENT_NOTE}"\n` +
      `\nLOGO DESIGN & BRANDING:\n` +
      LOGO_DESIGN_TIERS.map(
        (t) => `- ${t.name}: ${t.price}${t.note ? ` (${t.note})` : ''}`
      ).join('\n') +
      `\nLogo Branding - ₹10,000\n` +
      `\nREEL CREATION & VIDEO:\n` +
      REEL_ITEMS.map((i) => formatItemForText(i)).join('\n') +
      `\n\nPRODUCT PHOTOGRAPHY:\n` +
      PHOTO_ITEMS.map((i) => formatItemForText(i)).join('\n') +
      `\n\nTERMS & CONDITIONS:\n` +
      TERMS_AND_CONDITIONS_SECTIONS.map(
        (sec) =>
          `\n${sec.sectionTitle}\n` +
          sec.items.map((t) => `• ${t.title}: ${t.desc}`).join('\n')
      ).join('\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#080E12] text-neutral-100 font-sans selection:bg-[#3FA9B5] selection:text-white print:bg-white print:text-black">
      {/* Subtle brand ambient gradient mesh */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-20 no-print">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#3FA9B5]/25 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 h-96 w-96 rounded-full bg-[#F17A24]/15 blur-3xl" />
      </div>

      {/* Top Header Bar (Hidden in Print) */}
      <header className="no-print sticky top-0 z-40 border-b border-[#1A2D35] bg-[#080E12]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Logo brand lockup */}
          <div className="flex items-center gap-3">
            <TSquareLogo size="sm" showWordmark={true} />
            <div className="hidden sm:block pl-3 border-l border-[#1E3742] text-[11px] text-neutral-400">
              Commercial Rate Card
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="rounded-lg border border-[#1E3742] bg-[#0E1A20] px-3.5 py-1.5 text-xs font-medium text-neutral-300 hover:border-[#3FA9B5] hover:text-[#3FA9B5] transition-colors"
            >
              {copied ? 'Copied List!' : 'Copy List'}
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 rounded-lg bg-[#3FA9B5] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#33939E] transition-all shadow-md shadow-[#3FA9B5]/20 active:scale-95"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 print:px-0 print:py-4">
        {/* Print-Only Header (Appears cleanly on printed paper / PDF in 100% black) */}
        <div className="hidden print:block mb-6 border-b-2 border-black pb-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <TSquareLogo size="md" showWordmark={true} lightMode={true} />
              <div>
                <h1 className="text-xl font-black text-black tracking-tight">
                  T SQUARE SOLUTIONS
                </h1>
                <p className="text-xs text-black font-medium">
                  Official Graphic Design & Creative Visuals Pricelist
                </p>
              </div>
            </div>
            <div className="text-right text-xs text-black space-y-0.5 font-mono">
              <p><strong>Date:</strong> {new Date().toLocaleDateString('en-GB')}</p>
            </div>
          </div>
        </div>

        {/* Title Header (Screen View) */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8 border-b border-[#1A2D35] pb-6 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 print:hidden"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F17A24] mb-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F17A24]" />
              <span>Official Commercial Rates</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Pricelist for All Graphic Design Work
            </h2>
          </div>

          {/* Quick Search */}
          <div className="no-print relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#3FA9B5] pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pricelist..."
              className="w-full rounded-lg border border-[#1E3742] bg-[#0E1A20] pl-9 pr-3 py-2 text-xs text-neutral-100 placeholder-neutral-500 focus:border-[#3FA9B5] focus:outline-none focus:ring-1 focus:ring-[#3FA9B5] transition-all"
            />
          </div>
        </motion.div>

        {/* SECTION 1: GRAPHIC DESIGN WORK (Straight Format List - Low to High) */}
        {filteredGraphic.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-10 print:mb-6"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#1A2D35] print:border-black pb-2">
              <h3 className="text-base font-bold text-white print:text-black tracking-tight flex items-center gap-2">
                <span className="h-2 w-2 rounded-sm bg-[#3FA9B5]" />
                <span>Graphic Design Work</span>{' '}
                <span className="text-xs font-normal text-[#3FA9B5] print:text-black font-mono">
                  (₹200 – ₹1,500)
                </span>
              </h3>
              <span className="text-xs text-[#5A8191] print:text-black font-mono">
                {filteredGraphic.length} items
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#1A2D35] print:border-black bg-[#0D181E]/60 print:bg-white shadow-sm">
              <div className="divide-y divide-[#16272F] print:divide-neutral-300">
                {filteredGraphic.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: index * 0.012 }}
                    className="group flex items-center justify-between px-4 py-2.5 sm:px-6 hover:bg-[#12222B]/70 print:hover:bg-transparent transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 text-xs text-[#4F7280] print:text-neutral-700 font-mono">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <span className="text-sm font-semibold text-neutral-100 print:text-black group-hover:text-[#3FA9B5] print:group-hover:text-black transition-colors">
                          {item.name}
                        </span>
                        {item.note && (
                          <span className="ml-2 text-xs text-[#F17A24] print:text-neutral-700 font-medium">
                            ({item.note})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-sm sm:text-base font-bold text-white print:text-black font-mono tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 2: CATALOGUE DESIGN (Separate Section) */}
        {filteredCatalogue.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="mb-10 print:mb-6"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#1A2D35] print:border-black pb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#3FA9B5] print:text-black" />
                <h3 className="text-base font-bold text-white print:text-black tracking-tight">
                  Catalogue Design{' '}
                  <span className="text-xs font-normal text-[#3FA9B5] print:text-black font-mono">
                    (₹800 – ₹1,000)
                  </span>
                </h3>
              </div>
              <span className="text-xs text-[#5A8191] print:text-black font-mono">
                {filteredCatalogue.length} items
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#1A2D35] print:border-black bg-[#0D181E]/60 print:bg-white shadow-sm">
              <div className="divide-y divide-[#16272F] print:divide-neutral-300">
                {filteredCatalogue.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                    className="group flex items-center justify-between px-4 py-2.5 sm:px-6 hover:bg-[#12222B]/70 print:hover:bg-transparent transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 text-xs text-[#4F7280] print:text-neutral-700 font-mono">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <span className="text-sm font-semibold text-neutral-100 print:text-black group-hover:text-[#3FA9B5] print:group-hover:text-black transition-colors">
                          {item.name}
                        </span>
                        {item.note && (
                          <span className="ml-2 text-xs text-[#F17A24] print:text-neutral-700 font-medium">
                            ({item.note})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-sm sm:text-base font-bold text-white print:text-black font-mono tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Requirement Note */}
              <div className="border-t border-[#1A2D35] print:border-black bg-[#0A1318]/70 print:bg-neutral-100 px-4 py-3 sm:px-6 flex items-start gap-2.5">
                <Info className="h-4 w-4 text-[#F17A24] print:text-black shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-300 print:text-black leading-relaxed font-medium">
                  "{CATALOGUE_REQUIREMENT_NOTE}"
                </p>
              </div>
            </div>
          </motion.section>
        )}

        {/* ========================================================= */}
        {/* IN LAST SECTIONS: LOGO, REEL & PHOTOGRAPHY                */}
        {/* ========================================================= */}

        {/* SECTION 3 (IN LAST): LOGO DESIGN & BRANDING */}
        {(filteredLogoTiers.length > 0 || filteredLogoBranding) && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mb-10 print:mb-6"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#1A2D35] print:border-black pb-2">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-[#F17A24] print:text-black" />
                <h3 className="text-base font-bold text-white print:text-black tracking-tight">
                  Logo Design & Branding{' '}
                  <span className="text-xs font-normal text-[#3FA9B5] print:text-black font-mono">
                    (₹1,500 – ₹10,000)
                  </span>
                </h3>
              </div>
              <span className="text-xs text-[#F17A24] print:text-black font-mono">
                *Revisions & source files
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#1A2D35] print:border-black bg-[#0D181E]/60 print:bg-white divide-y divide-[#16272F] print:divide-neutral-300">
              {/* Main Title: Logo Design with 3 Sub-categories */}
              {filteredLogoTiers.length > 0 && (
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm sm:text-base font-bold text-[#3FA9B5] print:text-black uppercase tracking-wide">
                      Logo Design
                    </span>
                    <span className="text-xs text-neutral-400 print:text-neutral-700 font-medium">
                      3 Categories (Basic · Standard · Premium)
                    </span>
                  </div>

                  <div className="space-y-2 pl-3 border-l-2 border-[#3FA9B5] print:border-black">
                    {filteredLogoTiers.map((tier) => (
                      <div
                        key={tier.id}
                        className="flex items-center justify-between py-1.5 px-3 rounded-lg bg-[#081014]/70 print:bg-transparent"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-neutral-100 print:text-black">
                            {tier.name}
                          </span>
                          {tier.note && (
                            <span className="text-xs text-[#F17A24] print:text-neutral-700">
                              ({tier.note})
                            </span>
                          )}
                        </div>

                        <span className="text-sm sm:text-base font-bold text-[#F17A24] print:text-black font-mono tabular-nums">
                          {tier.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Logo Branding Item */}
              {filteredLogoBranding && (
                <div className="flex items-center justify-between px-4 py-3 sm:px-6 hover:bg-[#12222B]/70 print:hover:bg-transparent transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-xs text-[#4F7280] print:text-neutral-700 font-mono">
                      04
                    </span>
                    <div>
                      <span className="text-sm font-semibold text-neutral-100 print:text-black">
                        {filteredLogoBranding.name}
                      </span>
                      {filteredLogoBranding.note && (
                        <span className="ml-2 text-xs text-[#F17A24] print:text-neutral-700 font-medium">
                          ({filteredLogoBranding.note})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm sm:text-base font-bold text-[#3FA9B5] print:text-black font-mono tabular-nums">
                      {filteredLogoBranding.price}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.section>
        )}

        {/* SECTION 4: REEL CREATION & VIDEO */}
        {filteredReels.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="mb-10 print:mb-6"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#1A2D35] print:border-black pb-2">
              <div className="flex items-center gap-2">
                <Film className="h-4 w-4 text-[#3FA9B5] print:text-black" />
                <h3 className="text-base font-bold text-white print:text-black tracking-tight">
                  Reel Creation & Video{' '}
                  <span className="text-xs font-normal text-[#3FA9B5] print:text-black font-mono">
                    (₹1,000 – ₹3,500)
                  </span>
                </h3>
              </div>
              <span className="text-xs text-[#5A8191] print:text-black font-mono">
                Short-form & motion
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#1A2D35] print:border-black bg-[#0D181E]/60 print:bg-white">
              <div className="divide-y divide-[#16272F] print:divide-neutral-300">
                {filteredReels.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                    className="group flex items-center justify-between px-4 py-2.5 sm:px-6 hover:bg-[#12222B]/70 print:hover:bg-transparent transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 text-xs text-[#4F7280] print:text-neutral-700 font-mono">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <span className="text-sm font-semibold text-neutral-100 print:text-black group-hover:text-[#3FA9B5] print:group-hover:text-black transition-colors">
                          {item.name}
                        </span>
                        {item.note && (
                          <span className="ml-2 text-xs text-[#F17A24] print:text-neutral-700 font-medium">
                            ({item.note})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-sm sm:text-base font-bold text-white print:text-black font-mono tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 5: PRODUCT PHOTOGRAPHY */}
        {filteredPhoto.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mb-10 print:mb-6"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#1A2D35] print:border-black pb-2">
              <div className="flex items-center gap-2">
                <Camera className="h-4 w-4 text-[#F17A24] print:text-black" />
                <h3 className="text-base font-bold text-white print:text-black tracking-tight">
                  Product Photography{' '}
                  <span className="text-xs font-normal text-[#3FA9B5] print:text-black font-mono">
                    (₹100 – ₹250)
                  </span>
                </h3>
              </div>
              <span className="text-xs text-[#5A8191] print:text-black font-mono">
                Studio shoot & retouch
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#1A2D35] print:border-black bg-[#0D181E]/60 print:bg-white">
              <div className="divide-y divide-[#16272F] print:divide-neutral-300">
                {filteredPhoto.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center justify-between px-4 py-2.5 sm:px-6 hover:bg-[#12222B]/70 print:hover:bg-transparent transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 text-xs text-[#4F7280] print:text-neutral-700 font-mono">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <span className="text-sm font-semibold text-neutral-100 print:text-black group-hover:text-[#3FA9B5] print:group-hover:text-black transition-colors">
                          {item.name}
                        </span>
                        {item.note && (
                          <span className="ml-2 text-xs text-[#F17A24] print:text-neutral-700 font-medium">
                            ({item.note})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-sm sm:text-base font-bold text-white print:text-black font-mono tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* TERMS & CONDITIONS SECTION (IN LAST) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="rounded-xl border border-[#1A2D35] print:border-black bg-[#0D181E]/80 print:bg-white p-5 sm:p-6 mb-8 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#1A2D35] print:border-black">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#F17A24] print:text-black" />
              <h3 className="text-sm sm:text-base font-bold text-white print:text-black uppercase tracking-wider">
                Terms & Conditions
              </h3>
            </div>
            <span className="text-xs text-[#3FA9B5] print:text-black font-mono font-semibold">
              {BRAND_NAME}
            </span>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-neutral-300 print:text-black">
            {TERMS_AND_CONDITIONS_SECTIONS.map((section, secIdx) => (
              <div key={secIdx} className="space-y-2.5">
                <div className="font-bold text-[#F17A24] print:text-black uppercase tracking-wide text-xs border-b border-[#1A2D35] print:border-neutral-400 pb-1">
                  {section.sectionTitle}
                </div>
                <div className="space-y-2 pl-1">
                  {section.items.map((term, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-[#3FA9B5] print:text-black font-mono shrink-0 font-bold">
                        •
                      </span>
                      <div>
                        <strong className="text-white print:text-black font-semibold">
                          {term.title}:
                        </strong>{' '}
                        <span className="text-neutral-300 print:text-neutral-800 leading-relaxed">
                          {term.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1A2D35] bg-[#060B0E] py-8 text-neutral-400 text-xs print:hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <TSquareLogo size="sm" showWordmark={true} />
            <div className="text-[11px] text-neutral-500 pl-3 border-l border-[#1A2D35]">
              Commercial Rate Card
            </div>
          </div>
          <p className="text-neutral-500 text-[11px]">
            © {new Date().getFullYear()} T SQUARE SOLUTIONS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

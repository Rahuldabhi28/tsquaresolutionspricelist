import React from 'react';
import { Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 py-12 text-neutral-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="text-base font-bold text-white tracking-tight">
              Rahul Dabhi <span className="text-amber-400 font-normal">Studio</span>
            </div>
            <p className="mt-1 text-neutral-400 max-w-md text-xs">
              Graphic Design, Brand Identity Systems, Packaging Dielines, and Motion Reels.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <a
              href="#all-services"
              className="hover:text-white transition-colors"
            >
              Rate Card
            </a>
            <a
              href="#logo-branding"
              className="hover:text-white transition-colors"
            >
              Logo Tiers
            </a>
            <a
              href="#workflow"
              className="hover:text-white transition-colors"
            >
              Process
            </a>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[11px] text-neutral-500">
          <div>
            *Note on Logo Design tiers: includes 2 to unlimited minor revisions as specified per tier. Standard 50% advance to initiate project.
          </div>
          <div>
            © {new Date().getFullYear()} Rahul Dabhi Studio. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

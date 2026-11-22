import React from 'react';
import { motion } from 'motion/react';
import { FileText, Palette, Sliders, CheckCircle } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Briefing & Requirements',
      desc: 'Share your brand objective, preferred color palette, references, and exact dimensions or dielines.',
      icon: FileText,
    },
    {
      num: '02',
      title: 'Initial Concepts & Drafts',
      desc: 'Receive creative directions within 24 to 48 hours for review and alignment with your vision.',
      icon: Palette,
    },
    {
      num: '03',
      title: 'Revisions & Refinement',
      desc: 'Iterate on typography, alignments, color adjustments, and layout balance until 100% satisfied.',
      icon: Sliders,
    },
    {
      num: '04',
      title: 'Final Master Delivery',
      desc: 'All production-ready formats delivered: Print CMYK 300 DPI, Vector AI/EPS/SVG, Web PNG, and 4K MP4.',
      icon: CheckCircle,
    },
  ];

  return (
    <section id="workflow" className="border-b border-neutral-800 bg-neutral-950 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
            Execution Standard
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            How Projects Move From Concept to Print
          </h2>
          <p className="mt-2 text-sm text-neutral-300">
            A disciplined four-step creative pipeline ensuring zero delays and zero surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-extrabold text-neutral-600 font-mono">
                      {step.num}
                    </span>
                    <Icon className="h-5 w-5 text-amber-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { SELECTED_PROJECTS } from '../data/cvData';
import { ProjectItem } from '../types';
import {
  ShieldAlert,
  Smartphone,
  Store,
  CheckCircle2,
  Download,
  ExternalLink
} from 'lucide-react';

const renderProjectIcon = (icon: ProjectItem['icon']) => {
  switch (icon) {
    case 'fire-safety':
      return (
        <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800/50 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 shadow-2xs">
          <ShieldAlert className="w-6 h-6" aria-hidden="true" />
        </div>
      );
    case 'phone-sound':
      return (
        <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800/50 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 shadow-2xs">
          <Smartphone className="w-6 h-6" aria-hidden="true" />
        </div>
      );
    case 'store':
      return (
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 shadow-2xs">
          <Store className="w-6 h-6" aria-hidden="true" />
        </div>
      );
  }
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 md:py-28 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-1 w-6 bg-emerald-500 rounded-full" />
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Verified Technical Initiatives
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Selected Projects
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
            Practical mobile and web applications built for workplace safety, everyday utility, and digital market discovery.
          </p>
        </div>

        {/* Responsive 3-Card Application Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SELECTED_PROJECTS.map((proj) => (
            <article
              key={proj.id}
              className="group flex flex-col rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 sm:p-8 shadow-sm hover:shadow-lg hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all duration-300"
            >
              {/* Icon & Header */}
              <div className="flex items-start gap-4 mb-5">
                {renderProjectIcon(proj.icon)}
                <div className="min-w-0">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1 leading-snug">
                    {proj.tagline}
                  </p>
                </div>
              </div>

              {/* Concise Description */}
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {proj.description}
              </p>

              {/* Key Features */}
              <div className="flex-1 mb-7 pt-5 border-t border-slate-200/80 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3.5">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {proj.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Download Action */}
              <div className="mt-auto pt-4 border-t border-slate-200/80 dark:border-slate-800">
                <a
                  href={proj.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-slate-900 text-white hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{proj.buttonLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-75 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

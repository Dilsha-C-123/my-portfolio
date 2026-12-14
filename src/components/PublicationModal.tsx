'use client';

import React, { useEffect } from 'react';
import { X, BookOpen, ExternalLink, FileText, CheckCircle2, Award } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

interface PublicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PublicationModal: React.FC<PublicationModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-pink-100/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white border-4 border-slate-900 rounded-none shadow-[16px_16px_0px_0px_rgba(245,158,11,1)] p-6 sm:p-10 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-slate-100 border-2 border-slate-900 text-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-y-1 hover:shadow-none transition-all cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="space-y-4 pr-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-100 border-2 border-slate-900 text-slate-900 font-black uppercase tracking-widest text-xs shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <BookOpen className="w-4 h-4" />
            <span>Research Publications</span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none">
            Conference Papers &amp; Computer Vision Research
          </h3>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-widest">
            <span className="text-pink-600 font-black">
              {DEVELOPER_PROFILE.name}
            </span>
            <span>•</span>
            <span>MEA Engineering College</span>
            <span>•</span>
            <span>2 Conference Papers (2026)</span>
          </div>
        </div>

        <div className="mt-8 space-y-6 pt-6 border-t-4 border-slate-900">
          {DEVELOPER_PROFILE.researchPublications.map((pub) => (
            <div
              key={pub.id}
              className="p-5 bg-slate-50 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 border-2 border-slate-900 text-xs font-black uppercase tracking-widest ${
                    pub.status === 'Published'
                      ? 'bg-emerald-300 text-slate-900'
                      : 'bg-cyan-300 text-slate-900'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {pub.status === 'Published' ? 'Published' : 'Accepted for Presentation'}
                  </span>
                </span>
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">
                  {pub.year}
                </span>
              </div>

              <h4 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                “{pub.title}”
              </h4>

              <p className="text-xs sm:text-sm font-bold text-pink-600 uppercase tracking-wide">
                {pub.conference}
              </p>

              <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                {pub.description}
              </p>
            </div>
          ))}

          <div className="p-4 bg-purple-100 border-2 border-slate-900 text-xs sm:text-sm font-bold text-purple-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] uppercase tracking-wide leading-relaxed flex items-start gap-3">
            <Award className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
            <span>
              Author: <strong className="font-black text-slate-900">{DEVELOPER_PROFILE.name}</strong>, Department of Computer Science &amp; Engineering, {DEVELOPER_PROFILE.education.college}.
            </span>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t-4 border-slate-900 flex flex-wrap items-center justify-between gap-4">
          <a
            href={DEVELOPER_PROFILE.portfolioGithubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-4 bg-amber-400 border-4 border-slate-900 text-slate-900 font-black uppercase tracking-widest text-xs transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-y-1 hover:shadow-none"
          >
            <FileText className="w-5 h-5" />
            <span>View GitHub Profile</span>
            <ExternalLink className="w-4 h-4 ml-1" />
          </a>

          <button
            onClick={onClose}
            className="px-6 py-4 bg-white border-4 border-slate-900 text-slate-900 font-black uppercase tracking-widest text-xs transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-y-1 hover:shadow-none hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

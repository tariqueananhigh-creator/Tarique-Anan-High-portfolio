import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { PortfolioProject } from '../data/cvData';
import { PortfolioMockupVisual } from './BrandLogos';

interface LightboxModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onHireClick: () => void;
}

export function LightboxModal({ project, onClose, onHireClick }: LightboxModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0F]/92 p-4 backdrop-blur-md md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D6B779]/30 bg-[#121218] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-xs text-[#D6B779]">
              {project.projectType} · {project.category} · {project.year}
            </p>
            <h2
              id="lightbox-title"
              className="mt-1 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7] md:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F5F5F7] transition-colors hover:border-[#D6B779] hover:text-[#D6B779]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="overflow-hidden rounded-xl border border-[#D6B779]/20 bg-[#0B0B0F]">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="max-h-[440px] w-full object-cover"
              />
            ) : (
              <div className="h-[340px] w-full">
                <PortfolioMockupVisual project={project} />
              </div>
            )}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-[#D6B779]">Project Description</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{project.description}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#D6B779]">Creative Objective</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F5F7]">
                {project.creativeObjective}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <p className="text-xs text-[#A1A1AA]">
              Tools used: <span className="text-[#F5F5F7]">{project.toolsUsed.join(' · ')}</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/45 bg-[#7C3AED]/15 px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#D6B779]"
                >
                  Open Project Link
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onHireClick();
                }}
                className="rounded-lg bg-gradient-to-r from-[#D6B779] to-[#B99A61] px-5 py-2.5 text-xs font-semibold text-[#0B0B0F] transition-all hover:brightness-110"
              >
                Request Similar Concept
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

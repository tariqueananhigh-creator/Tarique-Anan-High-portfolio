import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  CV_DATA,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/cvData';
import { filterPortfolioProjects } from '../utils/portfolioFilters';
import { PortfolioMockupVisual } from '../components/BrandLogos';

interface PortfolioPageProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Social Media Design',
  'Social Media Marketing',
  'YouTube Thumbnail Design',
  'Banner Design',
  'Brand Identity',
  'Canva Graphics',
  'AI Content Creation',
  'AI Video Creation',
  'Short-Form Video Editing',
  'Digital Content Creation',
];

export function PortfolioPage({ onSelectProject }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(
    () => filterPortfolioProjects(CV_DATA.portfolioProjects, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  return (
    <section className="mx-auto max-w-6xl px-6 pt-10 md:pt-14">
      <div>
        <p className="text-xs font-medium tracking-wider text-[#D6B779]">
          DEMO &amp; SAMPLE CONCEPTS · EASY TO REPLACE WITH CLIENT WORK
        </p>
        <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-4xl font-semibold text-[#F5F5F7] md:text-5xl">
          Portfolio &amp; Visual Showcases
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
          Explore sample concepts across social media campaigns, YouTube thumbnails, channel
          banners, Canva graphics, AI visuals, and short-form edits. Each card is clearly labeled
          as a demo or sample concept.
        </p>
      </div>

      {/* Category Filter Tabs + Search Input */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="relative w-full lg:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
            />
            <label htmlFor="portfolio-search" className="sr-only">
              Search portfolio projects or tools
            </label>
            <input
              id="portfolio-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts, Canva, CapCut, Veo..."
              className="w-full rounded-xl border border-[#D6B779]/20 bg-[#121218] py-2.5 pl-10 pr-4 text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA]/60 focus:border-[#7C3AED] focus:outline-none"
            />
          </div>

          <p className="text-xs font-['JetBrains_Mono',monospace] tabular-nums text-[#A1A1AA]">
            Showing {filteredProjects.length} of {CV_DATA.portfolioProjects.length} Demo Concepts
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="flex flex-wrap gap-1.5 rounded-xl border border-[#D6B779]/18 bg-[#121218] p-1.5"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                  active
                    ? 'bg-gradient-to-r from-[#D6B779] to-[#B99A61] font-semibold text-[#0B0B0F]'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento & Mockup Gallery Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-white/10 bg-[#17171F] p-12 text-center">
          <p className="font-['Cormorant_Garamond',serif] text-2xl text-[#F5F5F7]">
            No matching demo concepts
          </p>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Clear your search keyword or switch back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 rounded-lg bg-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#6D28D9]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isHeroBento = index === 0 && selectedCategory === 'All' && !searchQuery;
            return (
              <button
                key={project.id}
                type="button"
                data-cursor="view"
                onClick={() => onSelectProject(project)}
                style={{ animationDelay: `${index * 45}ms` }}
                className={`cinematic-enter group flex flex-col overflow-hidden rounded-2xl border border-[#D6B779]/20 bg-[#17171F] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B779]/55 ${
                  isHeroBento ? 'md:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#0B0B0F] ${
                    isHeroBento
                      ? 'aspect-[16/9] lg:h-[320px] lg:aspect-auto'
                      : 'aspect-[4/3] lg:h-[320px] lg:aspect-auto'
                  }`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]">
                      <PortfolioMockupVisual project={project} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17171F]/90 via-transparent to-transparent opacity-70" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-[#D6B779]">
                      {project.projectType} · {project.category} · {project.year}
                    </p>
                    <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#D6B779]">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-white/10 pt-4 text-xs text-[#A1A1AA]">
                    Tools: <span className="text-[#F5F5F7]">{project.toolsUsed.join(' · ')}</span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

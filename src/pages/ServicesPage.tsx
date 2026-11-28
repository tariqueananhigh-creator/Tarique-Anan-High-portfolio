import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CV_DATA, type ToolGroup } from '../data/cvData';
import { BrandLogo } from '../components/BrandLogos';
import { MagneticWrapper, RevealOnScroll } from '../components/RevealOnScroll';

interface ServicesPageProps {
  onNavigateToContact: (prefillSubject?: string) => void;
}

export function ServicesPage({ onNavigateToContact }: ServicesPageProps) {
  const [activeGroupId, setActiveGroupId] = useState<ToolGroup['id']>('design');

  const activeGroup =
    CV_DATA.toolGroups.find((group) => group.id === activeGroupId) ?? CV_DATA.toolGroups[0];

  return (
    <section className="mx-auto max-w-6xl space-y-20 px-6 pt-10 md:pt-14">
      {/* Header */}
      <div>
        <p className="text-xs font-medium tracking-wider text-[#D6B779]">
          9 CORE SERVICES · TOOLS &amp; PLATFORMS
        </p>
        <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-4xl font-semibold text-[#F5F5F7] md:text-5xl">
          Creative &amp; Digital Services
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
          Tailored social media visuals, Canva design systems, YouTube thumbnails, AI-assisted
          content, short-form editing, and organized digital productivity for global clients.
        </p>
      </div>

      {/* 9 Service Offerings Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CV_DATA.services.map((service, index) => (
          <article
            key={service.id}
            style={{ animationDelay: `${index * 45}ms` }}
            className="cinematic-enter group flex flex-col justify-between rounded-2xl border border-[#D6B779]/20 bg-[#17171F] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B779]/50"
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={`font-['JetBrains_Mono',monospace] text-xs tabular-nums ${
                    service.accent === 'gold' ? 'text-[#D6B779]' : 'text-[#A78BFA]'
                  }`}
                >
                  {service.number}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0F] transition-colors group-hover:border-[#D6B779]/40">
                  <BrandLogo logoKey={service.logoKey} className="h-5 w-5" />
                </div>
              </div>

              <h2 className="mt-5 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#D6B779]">
                {service.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {service.description}
              </p>

              <ul className="mt-5 space-y-1.5 text-xs text-[#F5F5F7]/90">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      className={`h-1 w-1 rounded-full ${
                        service.accent === 'gold' ? 'bg-[#D6B779]' : 'bg-[#7C3AED]'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => onNavigateToContact(service.title)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6B779] transition-colors hover:text-[#F5F5F7]"
              >
                Inquire about {service.title}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Tools & Platform Logos Directory */}
      <RevealOnScroll>
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7]">
                Tools &amp; Platforms Directory
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">{activeGroup.subtitle}</p>
            </div>

            <div
              role="tablist"
              aria-label="Filter tools and platforms"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#D6B779]/18 bg-[#121218] p-1.5"
            >
              {CV_DATA.toolGroups.map((group) => {
                const active = group.id === activeGroupId;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveGroupId(group.id)}
                    className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#7C3AED] text-white'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeGroup.items.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-4 rounded-xl border border-[#D6B779]/18 bg-[#17171F] p-5 transition-colors hover:border-[#D6B779]/45"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0F]">
                  <BrandLogo logoKey={tool.logoKey} className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">{tool.name}</h3>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">{tool.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* Bottom Services CTA */}
      <RevealOnScroll>
        <div className="rounded-2xl border border-[#D6B779]/25 bg-gradient-to-br from-[#17171F] via-[#121218] to-[#0B0B0F] p-8 text-center md:p-12">
          <p className="text-xs font-medium tracking-wider text-[#D6B779]">START A COLLABORATION</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7] md:text-4xl">
            Let&apos;s turn your ideas into creative digital experiences.
          </h2>
          <div className="mt-7">
            <MagneticWrapper>
              <button
                type="button"
                onClick={() => onNavigateToContact()}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#D6B779] to-[#B99A61] px-6 py-3 text-sm font-semibold text-[#0B0B0F] transition-all hover:brightness-110"
              >
                Let&apos;s Work Together
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticWrapper>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

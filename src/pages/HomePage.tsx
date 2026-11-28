import { ArrowRight, Award, ExternalLink, GraduationCap } from 'lucide-react';
import {
  CV_DATA,
  HERO_STUDIO_IMAGE,
  PORTRAIT_IMAGE,
  type PageSlug,
  type PortfolioProject,
} from '../data/cvData';
import { BrandLogo } from '../components/BrandLogos';
import { MagneticWrapper, RevealOnScroll } from '../components/RevealOnScroll';

interface HomePageProps {
  onNavigate: (page: PageSlug) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

const MARQUEE_LOGOS = [
  { name: 'Canva', key: 'canva' },
  { name: 'Adobe Photoshop', key: 'photoshop' },
  { name: 'Adobe Illustrator', key: 'illustrator' },
  { name: 'CapCut', key: 'capcut' },
  { name: 'Google Veo', key: 'googleveo' },
  { name: 'Google Flow', key: 'googleflow' },
  { name: 'Google Gemini', key: 'gemini' },
  { name: 'YouTube', key: 'youtube' },
  { name: 'Instagram', key: 'instagram' },
  { name: 'TikTok', key: 'tiktok' },
  { name: 'LinkedIn', key: 'linkedin' },
  { name: 'Facebook', key: 'facebook' },
  { name: 'Pinterest', key: 'pinterest' },
  { name: 'ChatGPT', key: 'chatgpt' },
  { name: 'Claude', key: 'claude' },
];

export function HomePage({ onNavigate, onSelectProject }: HomePageProps) {
  const featuredProjects = CV_DATA.portfolioProjects.filter((p) => p.featured);
  const previewServices = CV_DATA.services.slice(0, 3);

  return (
    <div className="space-y-24">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="mx-auto max-w-6xl px-6 pt-8 md:pt-14">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left Typography & Actions */}
          <div className="cinematic-enter flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider text-[#D6B779]">
              <span>{CV_DATA.identity.displayName.toUpperCase()}</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">
                /
              </span>
              <span className="text-[#A1A1AA]">{CV_DATA.identity.role.toUpperCase()}</span>
            </div>

            <h1 className="mt-4 font-['Cormorant_Garamond',serif] text-4xl font-semibold leading-[1.03] tracking-tight text-[#F5F5F7] sm:text-5xl lg:text-[3.75rem]">
              Creative Ideas.{' '}
              <span className="bg-gradient-to-r from-[#D6B779] via-[#B99A61] to-[#7C3AED] bg-clip-text text-transparent">
                Powerful Visuals.
              </span>{' '}
              Digital Impact.
            </h1>

            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-[#A1A1AA]">
              Helping international brands, creators, and small businesses build memorable social
              media presence through Canva graphic design, thumb-stopping YouTube thumbnails,
              AI-assisted visual storytelling, and organized digital content production.
            </p>

            {/* Editable Availability Line (unboxed text, zero pulsing dots) */}
            <p className="mt-4 text-xs font-medium text-[#D6B779]">
              Status: {CV_DATA.identity.availabilityStatus} · Based in {CV_DATA.identity.location}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#D6B779] to-[#B99A61] px-6 py-3 text-sm font-semibold text-[#0B0B0F] transition-all duration-200 hover:brightness-110"
                >
                  View My Portfolio
                  <ArrowRight className="h-4 w-4" />
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#7C3AED]/45 bg-[#7C3AED]/15 px-5 py-3 text-sm font-medium text-[#F5F5F7] transition-colors duration-200 hover:border-[#D6B779]/60 hover:bg-[#7C3AED]/25"
                >
                  Let&apos;s Work Together
                </button>
              </MagneticWrapper>

              <a
                href={CV_DATA.identity.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-2 text-sm text-[#A1A1AA] transition-colors hover:text-[#D6B779]"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Luxury Portrait Stage with Floating Social Icons */}
          <div
            style={{ animationDelay: '90ms' }}
            className="cinematic-scale relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border border-[#D6B779]/25 bg-gradient-to-b from-[#17171F] via-[#121218] to-[#0B0B0F] lg:col-span-5"
          >
            {/* Subtle Gold & Violet Light Beams */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 right-0 h-56 w-56 rounded-full bg-[#D6B779]/15 blur-3xl"
            />

            {/* Floating Social & Design Icons */}
            <div
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute left-5 top-6 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6B779]/25 bg-[#0B0B0F]/80 backdrop-blur-sm"
            >
              <BrandLogo logoKey="canva" className="h-5 w-5" />
            </div>
            <div
              aria-hidden="true"
              style={{ animationDelay: '1.1s' }}
              className="animate-float-slow pointer-events-none absolute right-5 top-8 flex h-11 w-11 items-center justify-center rounded-xl border border-[#7C3AED]/35 bg-[#0B0B0F]/80 backdrop-blur-sm"
            >
              <BrandLogo logoKey="youtube" className="h-5 w-5" />
            </div>
            <div
              aria-hidden="true"
              style={{ animationDelay: '2s' }}
              className="animate-float-slow pointer-events-none absolute left-6 top-36 flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/30 bg-[#0B0B0F]/80 backdrop-blur-sm"
            >
              <BrandLogo logoKey="instagram" className="h-5 w-5" />
            </div>
            <div
              aria-hidden="true"
              style={{ animationDelay: '0.6s' }}
              className="animate-float-slow pointer-events-none absolute right-6 top-40 flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6B779]/25 bg-[#0B0B0F]/80 backdrop-blur-sm"
            >
              <BrandLogo logoKey="tiktok" className="h-5 w-5" />
            </div>

            {/* Real Portrait Asset */}
            <img
              src={PORTRAIT_IMAGE}
              alt="Tarique Anan — Social Media Content Creator and Designer"
              referrerPolicy="no-referrer"
              className="relative z-10 mx-auto h-[370px] w-auto object-contain object-bottom pt-6 transition-transform duration-700 hover:scale-[1.02] lg:h-[420px]"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/85 to-transparent" />
            <div className="relative z-30 px-6 pb-6 pt-2">
              <p className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
                {CV_DATA.identity.displayName}
              </p>
              <p className="mt-0.5 text-xs text-[#D6B779]">{CV_DATA.identity.role}</p>
            </div>
          </div>
        </div>

        {/* Elegant Scroll Indicator */}
        <div className="mt-10 flex items-center justify-center gap-3 text-xs text-[#A1A1AA]">
          <span className="relative h-6 w-[1px] overflow-hidden bg-white/15">
            <span className="animate-scroll-line absolute inset-x-0 top-0 h-3 bg-[#D6B779]" />
          </span>
          <span>Scroll to explore portfolio, skills &amp; credentials</span>
        </div>
      </section>

      {/* 2. INTRODUCTION & CREATIVE WORKSPACE VISUAL */}
      <RevealOnScroll>
        <section className="mx-auto max-w-6xl px-6">
          <div className="grid items-stretch gap-8 overflow-hidden rounded-2xl border border-[#D6B779]/20 bg-[#121218] lg:grid-cols-12">
            <div className="relative min-h-[260px] lg:col-span-5">
              <img
                src={HERO_STUDIO_IMAGE}
                alt="Creative digital design workspace with warm champagne lighting"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#121218]/90 hidden lg:block" />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-7">
              <p className="text-xs font-medium text-[#D6B779]">Professional Profile</p>
              <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7]">
                Thoughtful Design Grounded in Clarity &amp; Consistency
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">{CV_DATA.profile}</p>
              <div className="mt-6 flex flex-wrap gap-6 border-t border-white/10 pt-5 text-xs text-[#A1A1AA]">
                <span>
                  Location: <strong className="text-[#F5F5F7]">{CV_DATA.identity.location}</strong>
                </span>
                <span>
                  Proficiency:{' '}
                  <strong className="text-[#F5F5F7]">{CV_DATA.identity.computerProficiency}</strong>
                </span>
                <span>
                  Availability: <strong className="text-[#D6B779]">Full-time · Part-time · Freelance</strong>
                </span>
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* 3. SKILLS & TOOLS MARQUEE PREVIEW */}
      <section aria-label="Creative Tools and Social Platforms" className="border-y border-[#D6B779]/15 bg-[#121218]/80 py-5">
        <div className="overflow-hidden">
          <div className="animate-marquee items-center gap-8 px-4">
            {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((item, idx) => (
              <div
                key={`${item.key}-${idx}`}
                className="flex shrink-0 items-center gap-2.5 text-sm text-[#F5F5F7]/90"
              >
                <BrandLogo logoKey={item.key} className="h-5 w-5" />
                <span className="whitespace-nowrap font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CREATIVE SERVICES PREVIEW */}
      <RevealOnScroll>
        <section className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#D6B779]">What I Offer</p>
              <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7] md:text-4xl">
                Creative Services Preview
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D6B779] transition-colors hover:text-[#F5F5F7]"
            >
              Explore all 9 services
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {previewServices.map((srv) => (
              <div
                key={srv.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D6B779]/18 bg-[#17171F] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B779]/45"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-['JetBrains_Mono',monospace] text-xs tabular-nums text-[#D6B779]">
                      {srv.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0F]">
                      <BrandLogo logoKey={srv.logoKey} className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{srv.description}</p>
                </div>
                <p className="mt-5 border-t border-white/10 pt-4 text-xs text-[#D6B779]">
                  {srv.deliverables.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      </RevealOnScroll>

      {/* 5. FEATURED PORTFOLIO PROJECTS (DEMO CONCEPTS) */}
      <RevealOnScroll>
        <section className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#D6B779]">
                Featured Demo Concepts · Replaceable Showcase
              </p>
              <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7] md:text-4xl">
                Selected Creative Showcases
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D6B779] transition-colors hover:text-[#F5F5F7]"
            >
              Open full portfolio gallery
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                data-cursor="view"
                onClick={() => onSelectProject(project)}
                className="group overflow-hidden rounded-2xl border border-[#D6B779]/20 bg-[#17171F] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B779]/55"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0B0F]">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17171F] via-transparent to-transparent opacity-80" />
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#D6B779]">
                    {project.projectType} · {project.category}
                  </p>
                  <h3 className="mt-1.5 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#D6B779]">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#A1A1AA]">{project.description}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </RevealOnScroll>

      {/* 6. EXPERIENCE, EDUCATION & CERTIFICATION PREVIEW */}
      <RevealOnScroll>
        <section className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#D6B779]">Background &amp; Credentials</p>
              <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7] md:text-4xl">
                Experience, Education &amp; Google Certification
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D6B779] transition-colors hover:text-[#F5F5F7]"
            >
              Read full biography &amp; timeline
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#17171F] p-6">
              <p className="text-xs text-[#D6B779]">Work Experience · Bright Academy &amp; Future Goal</p>
              <h3 className="mt-2 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
                Digital Marketing, Data Entry &amp; Teaching
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Remote Data Entry &amp; Digital Marketing Assistant at Future Goal (Feb 2023 – Jun
                2025) and Teacher at Bright Academy (Jan 2025 – Sep 2026).
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#17171F] p-6">
              <div className="flex items-center gap-2 text-xs text-[#D6B779]">
                <GraduationCap className="h-4 w-4" />
                <span>Education &amp; Certification</span>
              </div>
              <h3 className="mt-2 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
                {CV_DATA.certification.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Pursuing Bachelor&apos;s in Islamic History &amp; Culture alongside Google
                Skillshop Fundamentals of Digital Marketing ({CV_DATA.certification.completed}).
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#17171F] p-6">
              <div className="flex items-center gap-2 text-xs text-[#7C3AED]">
                <Award className="h-4 w-4" />
                <span>Recognition</span>
              </div>
              <h3 className="mt-2 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
                {CV_DATA.award.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {CV_DATA.award.description}
              </p>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* 7. CLIENT CTA */}
      <RevealOnScroll>
        <section className="mx-auto max-w-6xl px-6">
          <div className="rounded-2xl border border-[#D6B779]/25 bg-gradient-to-br from-[#17171F] via-[#121218] to-[#0B0B0F] p-8 md:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#D6B779]">Ready for Your Next Project</p>
                <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7] md:text-4xl">
                  Let&apos;s turn your ideas into creative digital experiences.
                </h2>
                <p className="mt-3 text-sm text-[#A1A1AA]">
                  Available for international freelance collaborations across social media design,
                  YouTube thumbnails, AI-assisted content, and digital productivity.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#D6B779] to-[#B99A61] px-5 py-3 text-sm font-semibold text-[#0B0B0F] transition-all hover:brightness-110"
                >
                  Let&apos;s Work Together
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#7C3AED]/45 bg-[#7C3AED]/15 px-4 py-3 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#D6B779]/60"
                >
                  Explore Services
                </button>
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </div>
  );
}

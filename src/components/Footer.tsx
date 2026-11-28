import { ArrowUp } from 'lucide-react';
import { CV_DATA, type PageSlug } from '../data/cvData';
import { BrandLogo } from './BrandLogos';

interface FooterProps {
  onNavigate: (page: PageSlug) => void;
}

const FOOTER_LINKS: { slug: PageSlug; label: string }[] = [
  { slug: 'home', label: 'Home' },
  { slug: 'about', label: 'About' },
  { slug: 'portfolio', label: 'Portfolio' },
  { slug: 'services', label: 'Services' },
  { slug: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const configuredSocials = CV_DATA.identity.configurableSocials.filter((s) => Boolean(s.url));

  const handleNavigate = (slug: PageSlug) => {
    onNavigate(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-24 border-t border-[#D6B779]/18 bg-[#0B0B0F]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
              {CV_DATA.identity.displayName}
            </p>
            <p className="mt-1 text-sm text-[#D6B779]">{CV_DATA.identity.role}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Supporting international brands, creators, and small businesses with social media
              visuals, Canva design systems, AI-assisted content, and digital productivity.
            </p>
            <p className="mt-3 text-xs text-[#A1A1AA]">
              {CV_DATA.identity.location} · {CV_DATA.identity.email}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#D6B779]">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.slug}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(link.slug)}
                    className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#D6B779]">
              Configured Platforms &amp; Actions
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {configuredSocials.map((social) => (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#17171F] px-3 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#D6B779]/50"
                >
                  <BrandLogo logoKey={social.key} className="h-4 w-4" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="rounded-lg bg-gradient-to-r from-[#D6B779] to-[#B99A61] px-4 py-2 text-xs font-semibold text-[#0B0B0F] transition-all hover:brightness-110"
              >
                Let&apos;s Work Together
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-[#A1A1AA]">
            © {new Date().getFullYear()} {CV_DATA.identity.displayName}. Crafted for international
            clients.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D6B779]/25 bg-[#121218] px-3.5 py-2 text-xs font-medium text-[#D6B779] transition-all hover:-translate-y-0.5 hover:border-[#D6B779]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

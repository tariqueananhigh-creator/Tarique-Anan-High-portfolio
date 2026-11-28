import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageSlug } from '../data/cvData';

interface NavbarProps {
  activePage: PageSlug;
  onNavigate: (page: PageSlug) => void;
}

const NAV_ITEMS: { slug: PageSlug; label: string }[] = [
  { slug: 'home', label: 'Home' },
  { slug: 'about', label: 'About' },
  { slug: 'portfolio', label: 'Portfolio' },
  { slug: 'services', label: 'Services' },
  { slug: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectPage = (slug: PageSlug) => {
    onNavigate(slug);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6B779]/15 bg-[#0B0B0F]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="whitespace-nowrap shrink-0 font-['Cormorant_Garamond',serif] text-xl font-semibold tracking-tight text-[#F5F5F7] transition-colors hover:text-[#D6B779] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B779] sm:text-2xl"
        >
          Tarique Anan
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => handleSelectPage(item.slug)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B779] ${
                  isActive ? 'text-[#D6B779]' : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#D6B779] to-[#7C3AED] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={() => handleSelectPage('contact')}
            className="whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-[#D6B779] to-[#B99A61] px-4 py-2 text-xs font-semibold text-[#0B0B0F] transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B779]"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6B779]/25 text-[#F5F5F7] transition-colors hover:border-[#D6B779]/60 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#D6B779]/15 bg-[#121218] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleSelectPage(item.slug)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#7C3AED]/20 text-[#D6B779]'
                      : 'text-[#A1A1AA] hover:bg-white/5 hover:text-[#F5F5F7]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#D6B779]">Current</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

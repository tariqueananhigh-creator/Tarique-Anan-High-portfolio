import type { ReactNode } from 'react';
import type { PortfolioProject } from '../data/cvData';

interface BrandLogoProps {
  logoKey: string;
  className?: string;
}

export function BrandLogo({ logoKey, className = 'h-5 w-5' }: BrandLogoProps) {
  const icons: Record<string, ReactNode> = {
    canva: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="#D6B779" strokeWidth="1.6" />
        <path
          d="M15.4 9.2C14.5 8.1 13.1 7.6 11.6 7.8C9.2 8.1 7.7 10.3 8 12.7C8.3 15 10.4 16.5 12.8 16.2C14.2 16 15.3 15.1 15.8 13.8"
          stroke="#7C3AED"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    ),
    photoshop: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="#7C3AED" strokeWidth="1.6" />
        <text x="6.5" y="15.5" fill="#D6B779" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
          Ps
        </text>
      </svg>
    ),
    illustrator: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="#D6B779" strokeWidth="1.6" />
        <text x="7.5" y="15.5" fill="#A78BFA" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
          Ai
        </text>
      </svg>
    ),
    capcut: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M5 7L14.5 12L5 17V7Z"
          stroke="#D6B779"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M19 7L12 12L19 17"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    googleflow: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 15C7 9 11 9 12 12C13 15 17 15 20 9"
          stroke="#D6B779"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.2" fill="#7C3AED" />
      </svg>
    ),
    googleveo: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3.5" stroke="#7C3AED" strokeWidth="1.6" />
        <path d="M9.5 9L15.5 12L9.5 15V9Z" fill="#D6B779" />
      </svg>
    ),
    gemini: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5L14.4 9.6L21.5 12L14.4 14.4L12 21.5L9.6 14.4L2.5 12L9.6 9.6L12 2.5Z"
          stroke="#D6B779"
          strokeWidth="1.6"
          fill="rgba(124, 58, 237, 0.25)"
        />
      </svg>
    ),
    chatgpt: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="4 2.5" />
        <circle cx="12" cy="12" r="3.5" stroke="#D6B779" strokeWidth="1.6" />
      </svg>
    ),
    claude: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 3V21M4.5 7.5L19.5 16.5M19.5 7.5L4.5 16.5"
          stroke="#D6B779"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
    facebook: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" stroke="#7C3AED" strokeWidth="1.6" />
        <path
          d="M14.5 8.5H13.2C12.3 8.5 12 9 12 9.9V12H14.5L14.1 14.5H12V20.5"
          stroke="#D6B779"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    instagram: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="#D6B779" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="3.8" stroke="#7C3AED" strokeWidth="1.7" />
        <circle cx="17" cy="7" r="1" fill="#D6B779" />
      </svg>
    ),
    youtube: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="2.8" y="5.5" width="18.4" height="13" rx="4" stroke="#D6B779" strokeWidth="1.6" />
        <polygon points="10,9.2 15.8,12 10,14.8" fill="#7C3AED" />
      </svg>
    ),
    youtubestudio: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <polygon
          points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
          stroke="#D6B779"
          strokeWidth="1.6"
        />
        <polygon points="10.2,9 15.5,12 10.2,15" fill="#7C3AED" />
      </svg>
    ),
    tiktok: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M14 4V14.5C14 16.7 12.2 18.5 10 18.5C7.8 18.5 6 16.7 6 14.5C6 12.3 7.8 10.5 10 10.5"
          stroke="#D6B779"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M14 4C14.7 6.5 16.6 8.2 19 8.5"
          stroke="#7C3AED"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
    linkedin: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="#7C3AED" strokeWidth="1.6" />
        <path d="M8 10.5V16.5M8 7.5V7.6" stroke="#D6B779" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M11.5 16.5V12.5C11.5 11.1 12.5 10.3 13.8 10.3C15.1 10.3 16 11.1 16 12.5V16.5"
          stroke="#D6B779"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
    pinterest: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#D6B779" strokeWidth="1.6" />
        <path
          d="M10.2 18.2L11.8 11.5M9.5 12.5C9.2 10.4 10.6 8.5 12.8 8.5C14.8 8.5 15.8 10 15.5 11.8C15.2 13.5 13.8 14.4 12.2 14.1"
          stroke="#7C3AED"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
    behance: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="4" stroke="#D6B779" strokeWidth="1.5" />
        <text x="6" y="15.5" fill="#F5F5F7" fontSize="9" fontWeight="700" fontFamily="sans-serif">
          Bē
        </text>
      </svg>
    ),
    dribbble: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#7C3AED" strokeWidth="1.6" />
        <path d="M5.5 9.5C10 9.5 14 11.5 17 17.5" stroke="#D6B779" strokeWidth="1.4" />
        <path d="M4.5 14.5C9 14.5 14.5 13 19.5 9" stroke="#D6B779" strokeWidth="1.4" />
      </svg>
    ),
    meta: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4.5 14.5C4.5 10.5 7 7.5 9.2 7.5C11 7.5 12.2 10 13.5 12.8C14.6 15.2 15.8 16.5 17.3 16.5C19 16.5 20.2 14.5 20.2 12C20.2 9.5 18.8 7.5 17 7.5C14.8 7.5 13.2 10.5 11.5 13.8C10.2 16 8.8 16.5 7.4 16.5C5.6 16.5 4.5 15.6 4.5 14.5Z"
          stroke="#D6B779"
          strokeWidth="1.6"
        />
      </svg>
    ),
    msword: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" stroke="#7C3AED" strokeWidth="1.6" />
        <path
          d="M8 9L9.8 15L12 10.5L14.2 15L16 9"
          stroke="#D6B779"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    msexcel: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" stroke="#D6B779" strokeWidth="1.6" />
        <path d="M9 9L15 15M15 9L9 15" stroke="#7C3AED" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    msppt: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="#D6B779" strokeWidth="1.6" />
        <path d="M12 3.5V12H20.5" stroke="#7C3AED" strokeWidth="1.6" />
      </svg>
    ),
    googleworkspace: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.8" stroke="#D6B779" strokeWidth="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.8" stroke="#7C3AED" strokeWidth="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.8" stroke="#7C3AED" strokeWidth="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.8" stroke="#D6B779" strokeWidth="1.5" />
      </svg>
    ),
    fiverr: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#D6B779" strokeWidth="1.6" />
        <text x="8.5" y="16" fill="#D6B779" fontSize="11" fontWeight="700" fontFamily="sans-serif">
          fi
        </text>
      </svg>
    ),
    freelancer: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 7L12 10L20 6L14 14L17 19L11 15L6 18L9 12L4 7Z"
          stroke="#7C3AED"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };

  return (
    icons[logoKey] ?? (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="#D6B779" strokeWidth="1.6" />
      </svg>
    )
  );
}

export function PortfolioMockupVisual({ project }: { project: PortfolioProject }) {
  if (project.mockupType === 'restaurant-campaign') {
    return (
      <svg
        viewBox="0 0 480 340"
        className="h-full w-full object-cover"
        aria-label={project.title}
      >
        <defs>
          <linearGradient id="rest-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1B1426" />
            <stop offset="100%" stopColor="#0B0B0F" />
          </linearGradient>
        </defs>
        <rect width="480" height="340" fill="url(#rest-bg)" />
        {/* Mobile Post Mockup */}
        <rect x="64" y="34" width="166" height="272" rx="18" fill="#121218" stroke="#D6B779" strokeWidth="1.2" />
        <rect x="76" y="64" width="142" height="142" rx="10" fill="#1E182B" stroke="rgba(214,183,121,0.3)" />
        <circle cx="147" cy="135" r="42" fill="rgba(214,183,121,0.12)" stroke="#D6B779" strokeWidth="1.2" />
        <text x="147" y="131" textAnchor="middle" fill="#D6B779" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600">
          SAFFRON
        </text>
        <text x="147" y="149" textAnchor="middle" fill="#F5F5F7" fontSize="10" fontFamily="Manrope, sans-serif">
          CHEF&apos;S EVENING
        </text>
        <text x="80" y="230" fill="#F5F5F7" fontSize="12" fontWeight="600" fontFamily="Manrope, sans-serif">
          Weekend Tasting Menu
        </text>
        <text x="80" y="248" fill="#A1A1AA" fontSize="10" fontFamily="Manrope, sans-serif">
          Canva Story + Feed Template
        </text>
        <rect x="80" y="266" width="96" height="22" rx="6" fill="#D6B779" />
        <text x="128" y="281" textAnchor="middle" fill="#0B0B0F" fontSize="10" fontWeight="700" fontFamily="Manrope, sans-serif">
          RESERVE TABLE
        </text>
        {/* Secondary Card Preview */}
        <rect x="256" y="72" width="162" height="196" rx="14" fill="#17171F" stroke="rgba(124,58,237,0.45)" />
        <text x="276" y="106" fill="#D6B779" fontSize="11" fontFamily="Manrope, sans-serif" fontWeight="600">
          IG CAROUSEL SLIDE 02
        </text>
        <text x="276" y="144" fill="#F5F5F7" fontSize="22" fontFamily="Cormorant Garamond, serif" fontWeight="600">
          Crafted
        </text>
        <text x="276" y="170" fill="#D6B779" fontSize="22" fontFamily="Cormorant Garamond, serif" fontWeight="600">
          After Dusk
        </text>
        <line x1="276" y1="190" x2="392" y2="190" stroke="rgba(214,183,121,0.28)" />
        <text x="276" y="214" fill="#A1A1AA" fontSize="10.5" fontFamily="Manrope, sans-serif">
          Editable Canva Grid System
        </text>
      </svg>
    );
  }

  if (project.mockupType === 'fashion-carousel') {
    return (
      <svg viewBox="0 0 480 340" className="h-full w-full object-cover" aria-label={project.title}>
        <rect width="480" height="340" fill="#0D0C14" />
        <circle cx="380" cy="70" r="110" fill="rgba(124,58,237,0.16)" />
        <rect x="44" y="48" width="180" height="244" rx="14" fill="#17171F" stroke="rgba(214,183,121,0.35)" />
        <text x="64" y="88" fill="#D6B779" fontSize="10" fontFamily="Manrope, sans-serif" fontWeight="600">
          LOOKBOOK 01
        </text>
        <text x="64" y="142" fill="#F5F5F7" fontSize="26" fontFamily="Cormorant Garamond, serif" fontWeight="600">
          Atelier
        </text>
        <text x="64" y="170" fill="#D6B779" fontSize="26" fontFamily="Cormorant Garamond, serif" fontWeight="600">
          Monochrome
        </text>
        <rect x="64" y="206" width="140" height="58" rx="8" fill="#0B0B0F" stroke="rgba(255,255,255,0.1)" />
        <text x="78" y="232" fill="#F5F5F7" fontSize="11" fontFamily="Manrope, sans-serif">
          Editorial Drop Visuals
        </text>
        <text x="78" y="250" fill="#A1A1AA" fontSize="10" fontFamily="Manrope, sans-serif">
          1080 × 1350 Portrait Grid
        </text>

        <rect x="252" y="68" width="180" height="224" rx="14" fill="#121218" stroke="rgba(124,58,237,0.45)" />
        <circle cx="342" cy="148" r="46" fill="rgba(214,183,121,0.1)" stroke="#D6B779" strokeWidth="1.2" />
        <text x="342" y="154" textAnchor="middle" fill="#D6B779" fontSize="18" fontFamily="Cormorant Garamond, serif" fontWeight="600">
          A / W
        </text>
        <text x="342" y="226" textAnchor="middle" fill="#F5F5F7" fontSize="12" fontFamily="Manrope, sans-serif">
          Swipe Carousel Flow
        </text>
        <text x="342" y="246" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="Manrope, sans-serif">
          Instagram · Pinterest
        </text>
      </svg>
    );
  }

  if (project.mockupType === 'banner-suite') {
    return (
      <svg viewBox="0 0 480 340" className="h-full w-full object-cover" aria-label={project.title}>
        <rect width="480" height="340" fill="#0B0B0F" />
        {/* Desktop Laptop Banner Preview */}
        <rect x="38" y="42" width="404" height="162" rx="12" fill="#17171F" stroke="rgba(214,183,121,0.4)" />
        <rect x="54" y="56" width="372" height="114" rx="8" fill="#110E1C" stroke="rgba(124,58,237,0.4)" />
        <text x="74" y="96" fill="#D6B779" fontSize="10.5" fontFamily="Manrope, sans-serif" fontWeight="600">
          YOUTUBE CHANNEL BANNER SAFE ZONE (2560 × 1440)
        </text>
        <text x="74" y="128" fill="#F5F5F7" fontSize="24" fontFamily="Cormorant Garamond, serif" fontWeight="600">
          Creative Strategy &amp; Visual Storytelling
        </text>
        <text x="74" y="150" fill="#A1A1AA" fontSize="11" fontFamily="Manrope, sans-serif">
          Desktop · Tablet · Mobile Calibrated Typography
        </text>

        {/* Facebook & LinkedIn Cover Strip */}
        <rect x="38" y="224" width="240" height="80" rx="10" fill="#121218" stroke="rgba(214,183,121,0.28)" />
        <text x="56" y="256" fill="#D6B779" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
          LinkedIn Executive Header
        </text>
        <text x="56" y="278" fill="#A1A1AA" fontSize="10.5" fontFamily="Manrope, sans-serif">
          1584 × 396 px Brand Lockup
        </text>

        <rect x="294" y="224" width="148" height="80" rx="10" fill="#17171F" stroke="rgba(124,58,237,0.4)" />
        <text x="312" y="256" fill="#F5F5F7" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
          Facebook Cover
        </text>
        <text x="312" y="278" fill="#A1A1AA" fontSize="10.5" fontFamily="Manrope, sans-serif">
          820 × 312 px
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 480 340" className="h-full w-full object-cover" aria-label={project.title}>
      <defs>
        <linearGradient id="bg-cal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#141122" />
          <stop offset="100%" stopColor="#0B0B0F" />
        </linearGradient>
      </defs>
      <rect width="480" height="340" fill="url(#bg-cal)" />
      <rect x="34" y="34" width="412" height="272" rx="14" fill="rgba(23,23,31,0.94)" stroke="rgba(214,183,121,0.3)" />
      <text x="58" y="68" fill="#D6B779" fontSize="16" fontFamily="Cormorant Garamond, serif" fontWeight="600">
        30-Day Global Publishing Matrix
      </text>
      <line x1="58" y1="84" x2="422" y2="84" stroke="rgba(214,183,121,0.2)" />
      {[0, 1, 2, 3].map((row) => {
        const y = 104 + row * 48;
        const widths = [190, 238, 165, 220];
        const labels = [
          'Instagram Carousel · Brand Story',
          'YouTube Long-Form + Custom Thumbnail',
          'TikTok / CapCut Vertical Reel',
          'LinkedIn Authority Post + SEO',
        ];
        return (
          <g key={row}>
            <rect
              x="58"
              y={y}
              width="364"
              height="36"
              rx="8"
              fill="rgba(255,255,255,0.03)"
              stroke="rgba(255,255,255,0.08)"
            />
            <rect
              x="66"
              y={y + 8}
              width={widths[row]}
              height="20"
              rx="5"
              fill={row % 2 === 0 ? 'rgba(214,183,121,0.22)' : 'rgba(124,58,237,0.3)'}
            />
            <text x="76" y={y + 22} fill="#F5F5F7" fontSize="11" fontFamily="Manrope, sans-serif">
              {labels[row]}
            </text>
            <text x="382" y={y + 22} fill="#D6B779" fontSize="11" fontFamily="JetBrains Mono, monospace">
              W0{row + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

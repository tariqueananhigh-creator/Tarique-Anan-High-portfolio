import { CV_DATA, type PageSlug } from '../data/cvData';

export interface GoogleSitePageMeta {
  slug: PageSlug;
  pageNumber: string;
  title: string;
  googleSitesPageName: string;
  summary: string;
  recommendedHeight: string;
}

export const GOOGLE_SITE_PAGES: GoogleSitePageMeta[] = [
  {
    slug: 'home',
    pageNumber: '01',
    title: 'Home — Studio Overview',
    googleSitesPageName: 'Home',
    summary:
      'Hero showcase, availability indicator, animated cursor, key CV overview, and platform logo ribbon.',
    recommendedHeight: '1150px',
  },
  {
    slug: 'about',
    pageNumber: '02',
    title: 'About — Biography, Timeline & Credentials',
    googleSitesPageName: 'About',
    summary:
      'Professional biography, work experience at Bright Academy & Future Goal, Best Teacher Award 2025, 5-tier education, and Google certification.',
    recommendedHeight: '1450px',
  },
  {
    slug: 'portfolio',
    pageNumber: '03',
    title: 'Portfolio — Demo Concepts Gallery',
    googleSitesPageName: 'Portfolio',
    summary:
      'Filterable visual portfolio gallery clearly labeled Demo / Sample Concepts with interactive detail modal.',
    recommendedHeight: '1300px',
  },
  {
    slug: 'services',
    pageNumber: '04',
    title: 'Services — 9 Core Offerings & Tools',
    googleSitesPageName: 'Services',
    summary:
      'All 9 creative & productivity services, tool directory tabs, and bottom CTA.',
    recommendedHeight: '1350px',
  },
  {
    slug: 'contact',
    pageNumber: '05',
    title: 'Contact — Integration-Ready Inquiry Hub',
    googleSitesPageName: 'Contact',
    summary:
      'Direct contact details, configured links, and validated project brief composer.',
    recommendedHeight: '1050px',
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SHARED_EMBED_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Manrope:wght@400;500;600;700&display=swap');

  :root {
    --obsidian: #0B0B0F;
    --velvet: #121218;
    --card-bg: #17171F;
    --gold: #D6B779;
    --gold-soft: #B99A61;
    --violet: #7C3AED;
    --violet-deep: #4C1D95;
    --ivory: #F5F5F7;
    --mist: #A1A1AA;
    --border-hairline: rgba(214, 183, 121, 0.2);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    background-color: var(--obsidian);
    color: var(--ivory);
    font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
    line-height: 1.6;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  body {
    background-image:
      radial-gradient(ellipse 75% 45% at 15% 0%, rgba(124, 58, 237, 0.16), transparent 65%),
      radial-gradient(ellipse 65% 40% at 88% 10%, rgba(214, 183, 121, 0.11), transparent 60%);
    min-height: 100vh;
    padding: 36px 24px 56px;
  }

  .container {
    max-width: 1120px;
    margin: 0 auto;
  }

  .serif {
    font-family: 'Cormorant Garamond', Georgia, serif;
  }

  .kicker {
    font-size: 12px;
    letter-spacing: 0.14em;
    color: var(--gold);
    font-weight: 600;
    margin-bottom: 12px;
  }

  h1 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: clamp(2.4rem, 4.5vw, 4rem);
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.02em;
    color: var(--ivory);
  }

  h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: clamp(1.75rem, 3vw, 2.5rem);
    font-weight: 600;
    line-height: 1.12;
    color: var(--ivory);
  }

  h3 {
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--ivory);
  }

  .gold-gradient {
    background: linear-gradient(120deg, #D6B779 0%, #B99A61 48%, #7C3AED 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .surface {
    background: linear-gradient(180deg, rgba(23, 23, 31, 0.92) 0%, rgba(18, 18, 24, 0.96) 100%);
    border: 1px solid var(--border-hairline);
    border-radius: 16px;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease;
  }

  .surface:hover {
    border-color: rgba(214, 183, 121, 0.45);
    transform: translateY(-2px);
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 24px;
    border-radius: 10px;
    background: linear-gradient(135deg, #D6B779 0%, #B99A61 100%);
    color: #0B0B0F;
    font-weight: 600;
    font-size: 14px;
    text-decoration: none;
    border: none;
    cursor: pointer;
    white-space: nowrap;
    transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), filter 0.2s ease;
  }

  .btn-primary:hover {
    transform: translateY(-1px);
    filter: brightness(1.08);
  }

  .btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px 22px;
    border-radius: 10px;
    background: rgba(124, 58, 237, 0.15);
    border: 1px solid rgba(124, 58, 237, 0.42);
    color: var(--ivory);
    font-weight: 500;
    font-size: 14px;
    text-decoration: none;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.2s ease, border-color 0.2s ease;
  }

  .btn-secondary:hover {
    background: rgba(124, 58, 237, 0.28);
    border-color: rgba(214, 183, 121, 0.55);
  }

  .meta-line {
    font-size: 13px;
    color: var(--mist);
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }

  .divider {
    height: 1px;
    background: linear-gradient(90deg, rgba(214,183,121,0.28), rgba(124,58,237,0.25), transparent);
    margin: 32px 0;
  }

  .reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .lux-ring, .lux-dot {
    position: fixed;
    top: 0;
    left: 0;
    pointer-events: none;
    z-index: 9999;
    transform: translate3d(-100px, -100px, 0);
    transition: width 0.22s ease, height 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;
  }

  .lux-ring {
    width: 34px;
    height: 34px;
    margin-left: -17px;
    margin-top: -17px;
    border-radius: 999px;
    border: 1.5px solid rgba(214, 183, 121, 0.75);
    box-shadow: 0 0 22px rgba(124, 58, 237, 0.28);
  }

  .lux-ring.hover {
    width: 52px;
    height: 52px;
    margin-left: -26px;
    margin-top: -26px;
    border-color: #7C3AED;
    background: rgba(124, 58, 237, 0.14);
  }

  .lux-dot {
    width: 7px;
    height: 7px;
    margin-left: -3.5px;
    margin-top: -3.5px;
    border-radius: 999px;
    background: #D6B779;
  }

  @media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
    .lux-ring, .lux-dot { display: none !important; }
    .reveal { opacity: 1; transform: none; transition: none; }
  }

  @media (hover: hover) and (pointer: fine) {
    body, a, button, input, textarea, select { cursor: none; }
  }
`;

const SHARED_CURSOR_SCRIPT = `
  (function() {
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function(el) { io.observe(el); });
    } else {
      reveals.forEach(function(el) { el.classList.add('visible'); });
    }

    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    var ring = document.getElementById('lux-ring');
    var dot = document.getElementById('lux-dot');
    if (!ring || !dot) return;

    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener('mousemove', function(e) {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
    });

    function tick() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    document.addEventListener('mouseover', function(e) {
      if (e.target && e.target.closest('a, button, input, textarea, select, [data-interactive]')) {
        ring.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', function(e) {
      if (e.target && e.target.closest('a, button, input, textarea, select, [data-interactive]')) {
        ring.classList.remove('hover');
      }
    });
  })();
`;

function wrapHtmlDocument(title: string, extraCss: string, bodyHtml: string, extraScript = ''): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(title)}</title>
<style>
${SHARED_EMBED_CSS}
${extraCss}
</style>
</head>
<body>
<div id="lux-ring" class="lux-ring" aria-hidden="true"></div>
<div id="lux-dot" class="lux-dot" aria-hidden="true"></div>
<main class="container">
${bodyHtml}
</main>
<script>
${SHARED_CURSOR_SCRIPT}
${extraScript}
</script>
</body>
</html>`;
}

function buildHomeEmbed(): string {
  const extraCss = `
    .hero-grid { display: grid; grid-template-columns: 1.2fr 0.9fr; gap: 32px; align-items: stretch; }
    @media (max-width: 860px) { .hero-grid { grid-template-columns: 1fr; } }
    .visual-stage {
      position: relative;
      border-radius: 18px;
      border: 1px solid rgba(214,183,121,0.25);
      background: radial-gradient(circle at 25% 20%, rgba(124,58,237,0.24), transparent 55%),
                  radial-gradient(circle at 80% 80%, rgba(214,183,121,0.18), transparent 55%),
                  #121218;
      padding: 32px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 360px;
    }
    .marquee-wrap { overflow: hidden; margin-top: 36px; border-top: 1px solid rgba(214,183,121,0.18); border-bottom: 1px solid rgba(214,183,121,0.18); padding: 14px 0; }
    .marquee-track { display: flex; width: max-content; animation: mscroll 26s linear infinite; gap: 28px; font-size: 13px; color: var(--gold); letter-spacing: 0.08em; }
    @keyframes mscroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  `;

  const body = `
    <section class="hero-grid reveal">
      <div style="display:flex;flex-direction:column;justify-content:center;">
        <p class="kicker">${escapeHtml(CV_DATA.identity.displayName)} · ${escapeHtml(CV_DATA.identity.role)}</p>
        <h1>Creative Ideas. Powerful Visuals. <span class="gold-gradient">Digital Impact.</span></h1>
        <p style="color:var(--mist);margin-top:18px;font-size:15px;max-width:58ch;">
          ${escapeHtml(CV_DATA.profile)}
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:26px;">
          <a class="btn-primary" href="mailto:${escapeHtml(CV_DATA.identity.email)}?subject=Freelance%20Project%20Inquiry">Let's Work Together</a>
          <a class="btn-secondary" href="${escapeHtml(CV_DATA.identity.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
          <a class="btn-secondary" href="${escapeHtml(CV_DATA.identity.links.fiverr)}" target="_blank" rel="noopener noreferrer">Fiverr Studio</a>
        </div>
      </div>
      <div class="visual-stage">
        <div class="meta-line">
          <span style="color:var(--gold);">${escapeHtml(CV_DATA.identity.availabilityStatus)}</span>
          <span>·</span>
          <span>${escapeHtml(CV_DATA.identity.location)}</span>
        </div>
        <div style="margin:28px 0;">
          <svg viewBox="0 0 360 180" width="100%" style="display:block;" aria-label="Tarique Anan creative emblem">
            <defs>
              <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#D6B779"/>
                <stop offset="55%" stop-color="#B99A61"/>
                <stop offset="100%" stop-color="#7C3AED"/>
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="344" height="164" rx="14" fill="rgba(11,11,15,0.75)" stroke="url(#g1)" stroke-width="1.2"/>
            <circle cx="92" cy="90" r="46" fill="none" stroke="rgba(214,183,121,0.35)" stroke-width="1"/>
            <circle cx="92" cy="90" r="34" fill="rgba(124,58,237,0.18)" stroke="#7C3AED" stroke-width="1.2"/>
            <text x="92" y="99" text-anchor="middle" fill="#D6B779" font-family="Cormorant Garamond, serif" font-size="30" font-weight="600">TA</text>
            <text x="160" y="76" fill="#F5F5F7" font-family="Cormorant Garamond, serif" font-size="22" font-weight="600">Tarique Anan</text>
            <text x="160" y="98" fill="#A1A1AA" font-family="Manrope, sans-serif" font-size="11">Canva · Photoshop · Illustrator · CapCut</text>
            <text x="160" y="118" fill="#D6B779" font-family="Manrope, sans-serif" font-size="11">Google Veo · Flow · Gemini · Meta Suite</text>
          </svg>
        </div>
        <div class="meta-line" style="justify-content:space-between;">
          <span>${escapeHtml(CV_DATA.identity.email)}</span>
          <span>${escapeHtml(CV_DATA.identity.phone)}</span>
        </div>
      </div>
    </section>

    <div class="marquee-wrap reveal">
      <div class="marquee-track">
        <span>Social Media Design · YouTube Thumbnails · Canva Graphics · AI Content Creation · Short-Form Video · Banner Design ·</span>
        <span>Social Media Design · YouTube Thumbnails · Canva Graphics · AI Content Creation · Short-Form Video · Banner Design ·</span>
      </div>
    </div>
  `;

  return wrapHtmlDocument(`${CV_DATA.identity.displayName} — Home`, extraCss, body);
}

function buildAboutEmbed(): string {
  const extraCss = `
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 24px; }
    @media (max-width: 820px) { .grid-2 { grid-template-columns: 1fr; } }
    .bullet-list { padding-left: 18px; margin-top: 12px; display: grid; gap: 7px; color: var(--mist); font-size: 14px; }
    .edu-row { padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.08); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; }
    .edu-row:last-child { border-bottom: none; }
  `;

  const body = `
    <section class="reveal">
      <p class="kicker">Biography · Experience · Education</p>
      <h1>About <span class="gold-gradient">${escapeHtml(CV_DATA.identity.displayName)}</span></h1>
      <p style="color:var(--mist);margin-top:14px;font-size:15px;max-width:70ch;">
        ${escapeHtml(CV_DATA.profile)}
      </p>

      <div class="grid-2">
        ${CV_DATA.experience
          .map(
            (exp) => `
          <article class="surface" style="padding:24px;">
            <div class="meta-line">
              <span style="color:var(--gold);">${escapeHtml(exp.period)}</span>
              <span>·</span>
              <span>${escapeHtml(exp.location)}</span>
            </div>
            <h2 style="font-size:1.5rem;margin-top:8px;">${escapeHtml(exp.role)}</h2>
            <div style="font-size:14px;color:#A78BFA;font-weight:500;margin-top:2px;">${escapeHtml(exp.organization)}</div>
            <ul class="bullet-list">
              ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
          </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="grid-2 reveal" style="margin-top:28px;">
      <div class="surface" style="padding:24px;">
        <div class="kicker" style="margin-bottom:6px;">Certification</div>
        <h2 style="font-size:1.5rem;">${escapeHtml(CV_DATA.certification.title)}</h2>
        <div class="meta-line" style="margin-top:6px;">
          <span>${escapeHtml(CV_DATA.certification.issuer)}</span>
          <span>·</span>
          <span>Completed: ${escapeHtml(CV_DATA.certification.completed)}</span>
        </div>
        <div style="margin-top:16px;">
          <a class="btn-secondary" href="${escapeHtml(CV_DATA.certification.verificationUrl)}" target="_blank" rel="noopener noreferrer">Verify Google Credential</a>
        </div>
      </div>

      <div class="surface" style="padding:24px;">
        <div class="kicker" style="margin-bottom:6px;">Award &amp; Recognition</div>
        <h2 style="font-size:1.5rem;">${escapeHtml(CV_DATA.award.title)}</h2>
        <div class="meta-line" style="margin-top:6px;">
          <span>${escapeHtml(CV_DATA.award.issuer)}</span>
        </div>
        <p style="font-size:14px;color:var(--mist);margin-top:10px;">${escapeHtml(CV_DATA.award.description)}</p>
      </div>
    </section>

    <section class="surface reveal" style="margin-top:28px;padding:24px;">
      <h2 style="font-size:1.6rem;margin-bottom:12px;">Education Timeline</h2>
      ${CV_DATA.education
        .map(
          (ed) => `
        <div class="edu-row">
          <div>
            <div style="font-weight:600;color:var(--ivory);">${escapeHtml(ed.degree)}</div>
            <div style="font-size:13.5px;color:var(--mist);">${escapeHtml(ed.institution)}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:13px;color:var(--gold);font-variant-numeric:tabular-nums;">${escapeHtml(ed.period)}</div>
            <div style="font-size:13px;color:#A78BFA;font-variant-numeric:tabular-nums;">${escapeHtml(ed.detail)}</div>
          </div>
        </div>`
        )
        .join('')}
    </section>

    <section class="grid-2 reveal" style="margin-top:28px;">
      <div class="surface" style="padding:24px;">
        <h3 style="color:var(--gold);margin-bottom:10px;">Languages &amp; Availability</h3>
        <p style="font-size:14px;color:var(--ivory);">
          ${CV_DATA.languages.map((l) => `${escapeHtml(l.name)}: ${escapeHtml(l.level)}`).join(' · ')}
        </p>
        <p style="font-size:13.5px;color:var(--mist);margin-top:10px;">
          Computer Proficiency: ${escapeHtml(CV_DATA.identity.computerProficiency)} · ${escapeHtml(CV_DATA.identity.availabilityDetail)}
        </p>
      </div>
      <div class="surface" style="padding:24px;">
        <h3 style="color:var(--gold);margin-bottom:10px;">Professional Strengths</h3>
        <p style="font-size:14px;color:var(--mist);line-height:1.7;">
          ${CV_DATA.strengths.map((s) => escapeHtml(s)).join(' · ')}
        </p>
      </div>
    </section>
  `;

  return wrapHtmlDocument(`${CV_DATA.identity.displayName} — About`, extraCss, body);
}

function buildPortfolioEmbed(): string {
  const extraCss = `
    .filter-bar { display: inline-flex; flex-wrap: wrap; gap: 6px; padding: 6px; border-radius: 12px; background: rgba(18,18,24,0.9); border: 1px solid var(--border-hairline); margin-top: 22px; }
    .filter-btn { padding: 8px 14px; border-radius: 8px; border: none; background: transparent; color: var(--mist); font-size: 12.5px; font-weight: 500; cursor: pointer; transition: all 0.2s ease; }
    .filter-btn.active { background: linear-gradient(135deg, #D6B779, #B99A61); color: #0B0B0F; font-weight: 600; }
    .works-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 26px; }
    @media (max-width: 900px) { .works-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .works-grid { grid-template-columns: 1fr; } }
    .work-card { padding: 22px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; cursor: pointer; text-align: left; }
    .work-art { height: 145px; border-radius: 12px; border: 1px solid rgba(214,183,121,0.18); background: radial-gradient(circle at 20% 20%, rgba(124,58,237,0.28), transparent 60%), #0B0B0F; display: flex; align-items: center; justify-content: center; padding: 16px; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(11,11,15,0.88); backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; padding: 24px; z-index: 999; }
    .modal-backdrop.open { display: flex; }
    .modal-panel { max-width: 640px; width: 100%; padding: 28px; position: relative; }
  `;

  const categories = [
    'All',
    'Social Media Design',
    'YouTube Thumbnail Design',
    'AI Video Creation',
    'Brand Identity',
    'Canva Graphics',
    'Banner Design',
  ];

  const cardsHtml = CV_DATA.portfolioProjects
    .map(
      (p, idx) => `
      <button type="button" class="surface work-card reveal" data-cat="${escapeHtml(p.category)}" data-idx="${idx}">
        <div class="work-art">
          <div style="text-align:center;">
            <div class="serif" style="font-size:1.3rem;color:var(--gold);font-weight:600;">${escapeHtml(p.category)}</div>
            <div style="font-size:11.5px;color:#A78BFA;margin-top:4px;">${escapeHtml(p.projectType)}</div>
          </div>
        </div>
        <div>
          <div class="meta-line"><span>${escapeHtml(p.projectType)}</span><span>·</span><span>${escapeHtml(p.year)}</span></div>
          <h3 style="margin-top:6px;">${escapeHtml(p.title)}</h3>
          <p style="font-size:13.5px;color:var(--mist);margin-top:8px;">${escapeHtml(p.description)}</p>
        </div>
      </button>`
    )
    .join('');

  const worksJson = JSON.stringify(CV_DATA.portfolioProjects).replace(/</g, '\\u003c');

  const body = `
    <section class="reveal">
      <p class="kicker">Demo &amp; Sample Concepts Gallery</p>
      <h1>Editorial Visuals Built for <span class="gold-gradient">International Attention</span></h1>
      <div class="filter-bar" role="tablist" aria-label="Filter portfolio works">
        ${categories
          .map(
            (c, i) =>
              `<button type="button" class="filter-btn ${i === 0 ? 'active' : ''}" data-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`
          )
          .join('')}
      </div>
    </section>

    <section class="works-grid" id="works-grid">
      ${cardsHtml}
    </section>

    <div class="modal-backdrop" id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lb-title">
      <div class="surface modal-panel">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;">
          <div>
            <div id="lb-meta" class="meta-line"></div>
            <h2 id="lb-title" style="font-size:1.9rem;margin-top:6px;"></h2>
          </div>
          <button type="button" id="lb-close" class="btn-secondary" style="padding:8px 14px;">Close</button>
        </div>
        <p id="lb-summary" style="color:var(--mist);font-size:14.5px;margin-top:16px;"></p>
        <div class="divider" style="margin:20px 0;"></div>
        <div style="font-size:13px;color:var(--gold);font-weight:600;margin-bottom:6px;">Creative Objective</div>
        <p id="lb-obj" style="color:var(--ivory);font-size:14px;"></p>
        <div style="font-size:13px;color:var(--gold);font-weight:600;margin:14px 0 6px;">Tools Used</div>
        <p id="lb-tools" style="color:var(--mist);font-size:13.5px;"></p>
      </div>
    </div>
  `;

  const script = `
    var WORKS = ${worksJson};
    var filterBtns = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.work-card');
    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        cards.forEach(function(card) {
          var c = card.getAttribute('data-cat');
          card.style.display = (f === 'All' || c === f) ? 'flex' : 'none';
        });
      });
    });

    var lb = document.getElementById('lightbox');
    var lbTitle = document.getElementById('lb-title');
    var lbMeta = document.getElementById('lb-meta');
    var lbSummary = document.getElementById('lb-summary');
    var lbObj = document.getElementById('lb-obj');
    var lbTools = document.getElementById('lb-tools');
    var lbClose = document.getElementById('lb-close');

    cards.forEach(function(card) {
      card.addEventListener('click', function() {
        var idx = Number(card.getAttribute('data-idx'));
        var w = WORKS[idx];
        if (!w) return;
        lbMeta.textContent = w.projectType + ' · ' + w.category + ' · ' + w.year;
        lbTitle.textContent = w.title;
        lbSummary.textContent = w.description;
        lbObj.textContent = w.creativeObjective;
        lbTools.textContent = w.toolsUsed.join(' · ');
        lb.classList.add('open');
      });
    });

    lbClose.addEventListener('click', function() { lb.classList.remove('open'); });
    lb.addEventListener('click', function(e) { if (e.target === lb) lb.classList.remove('open'); });
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') lb.classList.remove('open'); });
  `;

  return wrapHtmlDocument(`${CV_DATA.identity.displayName} — Portfolio`, extraCss, body, script);
}

function buildServicesEmbed(): string {
  const extraCss = `
    .srv-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 26px; }
    @media (max-width: 900px) { .srv-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .srv-grid { grid-template-columns: 1fr; } }
    .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
    .tab-btn { padding: 9px 16px; border-radius: 8px; border: 1px solid var(--border-hairline); background: rgba(18,18,24,0.9); color: var(--mist); font-size: 13px; cursor: pointer; }
    .tab-btn.active { background: rgba(124,58,237,0.24); border-color: var(--gold); color: var(--ivory); }
    .tools-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 18px; }
    @media (max-width: 780px) { .tools-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 520px) { .tools-grid { grid-template-columns: 1fr; } }
  `;

  const body = `
    <section class="reveal">
      <p class="kicker">Creative &amp; Digital Offerings</p>
      <h1>Services Designed for <span class="gold-gradient">Modern Brands</span></h1>
      <div class="srv-grid">
        ${CV_DATA.services
          .map(
            (s) => `
          <article class="surface" style="padding:22px;">
            <div style="font-size:12px;color:var(--gold);font-weight:600;">${escapeHtml(s.number)}</div>
            <h2 style="font-size:1.35rem;margin-top:6px;">${escapeHtml(s.title)}</h2>
            <p style="font-size:13.5px;color:var(--mist);margin-top:8px;">${escapeHtml(s.description)}</p>
            <p style="font-size:12px;color:#A78BFA;margin-top:14px;">${escapeHtml(s.deliverables.join(' · '))}</p>
          </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="reveal" style="margin-top:38px;">
      <h2>Tools &amp; Platforms Directory</h2>
      <div class="tabs" id="tool-tabs">
        ${CV_DATA.toolGroups
          .map(
            (g, i) => `
          <button type="button" class="tab-btn ${i === 0 ? 'active' : ''}" data-group="${escapeHtml(g.id)}">${escapeHtml(g.label)}</button>`
          )
          .join('')}
      </div>
      <div id="tools-container" class="tools-grid"></div>
    </section>

    <section class="surface reveal" style="margin-top:36px;padding:28px;text-align:center;">
      <h2 style="font-size:1.85rem;">Let's turn your ideas into creative digital experiences.</h2>
      <div style="margin-top:16px;">
        <a class="btn-primary" href="mailto:${escapeHtml(CV_DATA.identity.email)}?subject=Service%20Inquiry">Discuss Your Project</a>
      </div>
    </section>
  `;

  const groupsJson = JSON.stringify(CV_DATA.toolGroups).replace(/</g, '\\u003c');
  const script = `
    var GROUPS = ${groupsJson};
    var container = document.getElementById('tools-container');
    var tabBtns = document.querySelectorAll('.tab-btn');

    function renderGroup(id) {
      var group = GROUPS.find(function(g) { return g.id === id; }) || GROUPS[0];
      container.innerHTML = group.items.map(function(item) {
        return '<div class="surface" style="padding:18px;">' +
          '<div style="font-weight:600;color:#D6B779;">' + item.name + '</div>' +
          '<div style="font-size:13px;color:#A1A1AA;margin-top:4px;">' + item.role + '</div>' +
        '</div>';
      }).join('');
    }

    renderGroup(GROUPS[0].id);
    tabBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        tabBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderGroup(btn.getAttribute('data-group'));
      });
    });
  `;

  return wrapHtmlDocument(`${CV_DATA.identity.displayName} — Services`, extraCss, body, script);
}

function buildContactEmbed(): string {
  const extraCss = `
    .contact-grid { display: grid; grid-template-columns: 0.95fr 1.15fr; gap: 28px; margin-top: 24px; }
    @media (max-width: 820px) { .contact-grid { grid-template-columns: 1fr; } }
    .field { display: grid; gap: 6px; margin-bottom: 14px; }
    .field label { font-size: 13px; color: var(--mist); font-weight: 500; }
    .field input, .field textarea {
      width: 100%; padding: 11px 14px; border-radius: 10px;
      background: #0B0B0F; border: 1px solid rgba(214,183,121,0.22);
      color: var(--ivory); font-family: inherit; font-size: 14px;
    }
    .field input:focus, .field textarea:focus {
      outline: none; border-color: var(--violet);
    }
    .channel-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-radius: 10px; background: rgba(18,18,24,0.85); border: 1px solid rgba(255,255,255,0.08); text-decoration: none; color: var(--ivory); transition: border-color 0.2s ease; }
    .channel-row:hover { border-color: var(--gold); }
  `;

  const activeSocials = CV_DATA.identity.configurableSocials.filter((s) => s.url);

  const body = `
    <section class="reveal">
      <p class="kicker">International Client Engagement</p>
      <h1>Let's Create Something <span class="gold-gradient">Extraordinary.</span></h1>
      <div class="contact-grid">
        <div class="surface" style="padding:24px;display:grid;gap:12px;align-content:start;">
          <h2 style="font-size:1.55rem;">Direct Channels</h2>
          <p style="font-size:14px;color:var(--mist);">
            Based in ${escapeHtml(CV_DATA.identity.location)} · ${escapeHtml(CV_DATA.identity.availabilityDetail)}.
          </p>
          <a class="channel-row" href="mailto:${escapeHtml(CV_DATA.identity.email)}">
            <span>Email · ${escapeHtml(CV_DATA.identity.email)}</span>
            <span style="color:var(--gold);font-size:12px;">Write</span>
          </a>
          <a class="channel-row" href="tel:${escapeHtml(CV_DATA.identity.phone.replace(/\s+/g, ''))}">
            <span>Phone / WhatsApp · ${escapeHtml(CV_DATA.identity.phone)}</span>
            <span style="color:var(--gold);font-size:12px;">Call</span>
          </a>
          ${activeSocials
            .map(
              (s) => `
            <a class="channel-row" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(s.label)} · ${escapeHtml(s.handle)}</span>
              <span style="color:#A78BFA;font-size:12px;">Open</span>
            </a>`
            )
            .join('')}
        </div>

        <form id="brief-form" class="surface" style="padding:24px;" novalidate>
          <h2 style="font-size:1.55rem;margin-bottom:14px;">Integration-Ready Contact Form</h2>
          <div class="field">
            <label for="c-name">Name</label>
            <input id="c-name" type="text" required placeholder="Your full name" />
          </div>
          <div class="field">
            <label for="c-email">Email</label>
            <input id="c-email" type="email" required placeholder="name@company.com" />
          </div>
          <div class="field">
            <label for="c-subject">Subject</label>
            <input id="c-subject" type="text" required placeholder="e.g., Social Media Design Package" />
          </div>
          <div class="field">
            <label for="c-notes">Project Details</label>
            <textarea id="c-notes" rows="4" required placeholder="Share your target platform, timeline, and creative direction..."></textarea>
          </div>
          <div id="form-feedback" style="font-size:13px;color:#FCA5A5;margin-bottom:12px;min-height:18px;"></div>
          <button type="submit" class="btn-primary" style="width:100%;">Prepare Inquiry via Email</button>
        </form>
      </div>
    </section>
  `;

  const script = `
    var form = document.getElementById('brief-form');
    var feedback = document.getElementById('form-feedback');
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var name = document.getElementById('c-name').value.trim();
      var email = document.getElementById('c-email').value.trim();
      var subject = document.getElementById('c-subject').value.trim();
      var notes = document.getElementById('c-notes').value.trim();
      if (name.length < 2 || !email.includes('@') || subject.length < 3 || notes.length < 10) {
        feedback.style.color = '#FCA5A5';
        feedback.textContent = 'Please complete Name, valid Email, Subject, and Project Details (10+ characters).';
        return;
      }
      feedback.style.color = '#D6B779';
      feedback.textContent = 'Note: Connect Formspree or a backend endpoint for direct delivery, or use your email app below.';
      var mailSubject = encodeURIComponent(subject + ' — ' + name);
      var mailBody = encodeURIComponent('Name: ' + name + '\\nEmail: ' + email + '\\n\\nProject Details:\\n' + notes);
      window.location.href = 'mailto:${CV_DATA.identity.email}?subject=' + mailSubject + '&body=' + mailBody;
    });
  `;

  return wrapHtmlDocument(`${CV_DATA.identity.displayName} — Contact`, extraCss, body, script);
}

export function generateGoogleSitesEmbedCode(page: PageSlug): string {
  switch (page) {
    case 'home':
      return buildHomeEmbed();
    case 'about':
      return buildAboutEmbed();
    case 'portfolio':
      return buildPortfolioEmbed();
    case 'services':
      return buildServicesEmbed();
    case 'contact':
      return buildContactEmbed();
  }
}

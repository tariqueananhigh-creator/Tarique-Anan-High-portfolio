import { useEffect, useState } from 'react';
import { PAGE_SEO, type PageSlug, type PortfolioProject } from './data/cvData';
import { LuxuryCursor } from './components/LuxuryCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

function getPageFromPath(pathname: string): PageSlug {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/about') return 'about';
  if (clean === '/portfolio') return 'portfolio';
  if (clean === '/services') return 'services';
  if (clean === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageSlug>(() =>
    getPageFromPath(window.location.pathname),
  );
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [contactSubject, setContactSubject] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[activePage];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [activePage]);

  const handleNavigate = (page: PageSlug) => {
    setActivePage(page);
    const targetPath = PAGE_SEO[page].path;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
  };

  const handleNavigateToContact = (prefillSubject?: string) => {
    if (prefillSubject) {
      setContactSubject(prefillSubject);
    }
    handleNavigate('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0B0B0F] text-[#F5F5F7]">
      <LuxuryCursor />

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="min-h-[75vh]">
        <div key={activePage} className="cinematic-enter">
          {activePage === 'home' && (
            <HomePage onNavigate={handleNavigate} onSelectProject={setSelectedProject} />
          )}
          {activePage === 'about' && <AboutPage />}
          {activePage === 'portfolio' && <PortfolioPage onSelectProject={setSelectedProject} />}
          {activePage === 'services' && (
            <ServicesPage onNavigateToContact={handleNavigateToContact} />
          )}
          {activePage === 'contact' && <ContactPage initialSubject={contactSubject} />}
        </div>
      </main>

      <Footer onNavigate={handleNavigate} />

      <LightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onHireClick={() => handleNavigateToContact(selectedProject?.title)}
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { CV_FILENAME, CV_URL, NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-[#07080B]/88 backdrop-blur-xl shadow-[0_12px_40px_-20px_rgba(0,0,0,0.9)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 items-center gap-3 rounded-lg py-1"
          aria-label="Kirlos Ayad — Back to top"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9A959]/40 bg-[#0F131C] shadow-[inset_0_1px_0_rgba(243,206,130,0.22)] transition-colors duration-300 group-hover:border-[#E5B966]">
            <span className="font-display text-sm font-bold tracking-wider">
              <span className="text-[#F5F7FA]">K</span>
              <span className="text-[#E5B966]">A</span>
            </span>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[15px] font-semibold whitespace-nowrap text-[#F5F7FA] transition-colors group-hover:text-[#F3CE82]">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] whitespace-nowrap text-[#8B97AB] lg:hidden xl:block">
              AI &amp; Software Eng.
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-lg px-2 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 xl:px-3 ${
                  isActive
                    ? 'text-[#F3CE82]'
                    : 'text-[#A6B1C4] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span className="absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#D9A959]/20 via-[#E5B966] to-[#D9A959]/20" />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={CV_URL}
            download={CV_FILENAME}
            className="btn-gold hidden shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap sm:inline-flex xl:px-4"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#E2E8F0] transition-colors hover:border-[#D9A959]/40 hover:text-[#F3CE82] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-menu"
          className="max-h-[calc(100vh-74px)] overflow-y-auto border-t border-white/[0.08] bg-[#090B10]/96 px-4 pb-6 pt-4 backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-[#D9A959]/40 bg-[#D9A959]/10 text-[#F3CE82]'
                      : 'border-white/[0.06] bg-white/[0.02] text-[#B6C0D0] hover:border-white/15 hover:text-[#F5F7FA]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.07] pt-4 sm:hidden">
            <a
              href={CV_URL}
              download={CV_FILENAME}
              onClick={() => setMobileOpen(false)}
              className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

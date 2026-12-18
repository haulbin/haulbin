import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { PageView } from '../types';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const RESOURCE_LINKS = [
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'Dumpster Sizes', sectionId: 'sizes' },
  { label: 'Accepted Materials', sectionId: 'materials' },
  { label: 'Pricing Factors', sectionId: 'pricing' },
  { label: 'Texas Coverage', sectionId: 'coverage' },
  { label: 'FAQs', sectionId: 'faq' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setResourcesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResourcesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNav = (page: PageView, sectionId?: string) => {
    setMobileOpen(false);
    setResourcesOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Original Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home', 'top')}
          aria-label="Haulbin home"
          className="flex cursor-pointer items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
        >
          <BrandLogo className="h-8 w-auto" />
        </button>

        {/* Zone 2: Primary Navigation (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            aria-current={currentPage === 'home' ? 'page' : undefined}
            onClick={() => handleNav('home', 'top')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 rounded ${
              currentPage === 'home' ? 'font-semibold text-slate-950' : ''
            }`}
          >
            Home
          </button>

          <button
            type="button"
            aria-current={currentPage === 'about' ? 'page' : undefined}
            onClick={() => handleNav('about')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 rounded ${
              currentPage === 'about' ? 'font-semibold text-slate-950' : ''
            }`}
          >
            About Us
          </button>

          <button
            type="button"
            onClick={() => handleNav('home', 'categories')}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 rounded"
          >
            Categories
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
              onClick={() => setResourcesOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 rounded"
            >
              <span>Guides</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  resourcesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {resourcesOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-52 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg"
              >
                {RESOURCE_LINKS.map((sub) => (
                  <button
                    key={sub.sectionId}
                    type="button"
                    role="menuitem"
                    onClick={() => handleNav('home', sub.sectionId)}
                    className="block w-full cursor-pointer px-4 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:bg-slate-50 focus-visible:outline-none"
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            onClick={() => handleNav('contact')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 rounded ${
              currentPage === 'contact' ? 'font-semibold text-slate-950' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('home', 'get-started')}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Start Comparing
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden focus-visible:outline-2 focus-visible:outline-amber-600"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            <button
              type="button"
              onClick={() => handleNav('home', 'top')}
              className={`flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-base font-medium ${
                currentPage === 'home' ? 'bg-slate-100 text-slate-950 font-semibold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('about')}
              className={`flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-base font-medium ${
                currentPage === 'about' ? 'bg-slate-100 text-slate-950 font-semibold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-base font-medium ${
                currentPage === 'contact' ? 'bg-slate-100 text-slate-950 font-semibold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'categories')}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-base font-medium text-slate-700 hover:bg-slate-50"
            >
              Categories
            </button>

            <div className="my-2 border-t border-slate-100 pt-2">
              <p className="px-3 pb-1 text-xs font-semibold text-slate-500">Rental Guides</p>
              {RESOURCE_LINKS.map((sub) => (
                <button
                  key={sub.sectionId}
                  type="button"
                  onClick={() => handleNav('home', sub.sectionId)}
                  className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                >
                  {sub.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleNav('home', 'get-started')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-slate-900 px-4 text-base font-semibold text-white hover:bg-slate-800"
            >
              Start Comparing
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

import { BrandLogo } from './BrandLogo';
import type { PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home', 'top')}
              aria-label="Back to Haulbin home"
              className="inline-block cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 rounded"
            >
              <BrandLogo className="h-7 w-auto" />
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Haulbin helps homeowners, contractors, and businesses across Texas compare local
              dumpster rental companies, evaluate customer feedback, and review rental terms before
              booking.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-500">Company &amp; Directory</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'top')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'categories')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  Project Categories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'coverage')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  Texas Coverage
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-slate-500">Rental Guides</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'how-it-works')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  How Dumpster Rental Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'sizes')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  Dumpster Sizes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'materials')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  Accepted &amp; Restricted Materials
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'pricing')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  Rental Cost Factors
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'faq')}
                  className="cursor-pointer hover:text-slate-950 hover:underline underline-offset-4"
                >
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Haulbin. Listings are compiled from public business information; always confirm details with the provider.</p>
          <p>Independent Texas Dumpster Rental Directory.</p>
        </div>
      </div>
    </footer>
  );
}

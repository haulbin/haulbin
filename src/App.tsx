import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  AlertTriangle,
  Ban,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HeroInfographic } from './components/HeroInfographic';
import { TexasCoverageVisual } from './components/TexasCoverageVisual';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import type { PageView } from './types';
import {
  COST_FACTORS,
  DUMPSTER_SIZES,
  FAQ_ITEMS,
  MATERIAL_GROUPS,
  PROJECT_CATEGORIES,
  RENTAL_STEPS,
  TEXAS_COVERAGE_AREAS,
  type CategoryGroup,
  type FaqCategory,
} from './data/haulbinContent';

const CATEGORY_TABS: { id: CategoryGroup; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'residential', label: 'Residential & Cleanouts' },
  { id: 'construction', label: 'Construction & Heavy Debris' },
  { id: 'commercial', label: 'Commercial & Urgent' },
];

const FAQ_TABS: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All Topics' },
  { id: 'directory', label: 'Using Haulbin' },
  { id: 'sizing', label: 'Sizes & Placement' },
  { id: 'pricing', label: 'Pricing & Weight' },
  { id: 'materials', label: 'Materials & Permits' },
];

const PAGE_META: Record<PageView, { title: string; description: string; path: string }> = {
  home: {
    title: 'Haulbin – Texas Dumpster Rental Directory & Comparison Guide',
    description:
      'Compare local dumpster rental companies across Texas, explore container sizes, understand pricing factors, and make informed rental decisions with Haulbin.',
    path: '/',
  },
  about: {
    title: 'About Haulbin | Texas Dumpster Rental Directory',
    description:
      'Learn how Haulbin helps you compare local dumpster rental companies in Texas through customer feedback, business information, and practical rental guides.',
    path: '/about',
  },
  contact: {
    title: 'Contact Haulbin | Texas Dumpster Rental Directory',
    description:
      'Contact Haulbin for help with Texas dumpster rental company listings, directory inquiries, business corrections, rankings, and featured listing opportunities.',
    path: '/contact',
  },
};

function getInitialPage(): PageView {
  const path = window.location.pathname.toLowerCase();
  if (path === '/about' || path === '/about/') return 'about';
  if (path === '/contact' || path === '/contact/') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(getInitialPage);
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryGroup>('all');
  const [selectedSizeId, setSelectedSizeId] = useState<string>(DUMPSTER_SIZES[2].id);
  const [activeFaqTab, setActiveFaqTab] = useState<FaqCategory>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // Sync browser back/forward history
  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update page title, meta description, and canonical URL per active page
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    const canonicalUrl = window.location.origin + window.location.pathname;
    if (existingCanonical) {
      existingCanonical.setAttribute('href', canonicalUrl);
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = canonicalUrl;
      document.head.appendChild(link);
    }
  }, [currentPage]);

  // Scroll to pending section once homepage renders
  useEffect(() => {
    if (currentPage === 'home' && pendingSection) {
      if (pendingSection === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(pendingSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      setPendingSection(null);
    }
  }, [currentPage, pendingSection]);

  const handleNavigate = useCallback(
    (page: PageView, sectionId?: string) => {
      const targetPath = PAGE_META[page].path;
      const hash = page === 'home' && sectionId && sectionId !== 'top' ? `#${sectionId}` : '';
      if (window.location.pathname !== targetPath || window.location.hash !== hash) {
        window.history.pushState({}, '', `${targetPath}${hash}`);
      }

      if (page === currentPage) {
        if (page === 'home' && sectionId) {
          if (sectionId === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        setCurrentPage(page);
        if (page === 'home' && sectionId) {
          setPendingSection(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      }
    },
    [currentPage]
  );

  const filteredCategories =
    activeCategory === 'all'
      ? PROJECT_CATEGORIES
      : PROJECT_CATEGORIES.filter((item) => item.group === activeCategory);

  const selectedSize =
    DUMPSTER_SIZES.find((size) => size.id === selectedSizeId) ?? DUMPSTER_SIZES[0];

  const filteredFaqs =
    activeFaqTab === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeFaqTab);

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content">
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}

        {currentPage === 'home' && (
          <>
            {/* HERO SECTION */}
            <section className="border-b border-slate-200 bg-white">
              <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
                  <div className="flex flex-col justify-center lg:col-span-6">
                    <p className="text-sm font-semibold text-amber-700">
                      Texas Dumpster Rental Directory
                    </p>

                    <h1 className="mt-3 text-balance font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-slate-950">
                      Compare Local Dumpster Rental Companies Across Texas
                    </h1>

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                      Haulbin is an independent informational directory built to help homeowners,
                      contractors, landlords, and businesses evaluate local dumpster rental
                      providers, understand container sizing, and clarify rental terms before
                      booking.
                    </p>

                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500">
                      Haulbin does not own trucks or rent containers directly—all quotes,
                      deliveries, and pickups are fulfilled by independent local companies.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <a
                        href="https://haulbin.com/#locations"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                      >
                        <span>Explore Texas Providers on Haulbin</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href="#how-it-works"
                        className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                      >
                        See How Rental Works
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <HeroInfographic />
                  </div>
                </div>
              </div>
            </section>

            {/* ABOUT HAULBIN & TRANSPARENCY PRINCIPLES */}
            <section id="about" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold text-amber-700">About the Directory</p>
                  <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    Transparency Behind Every Rental Decision
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    Choosing a waste hauler involves more than finding the lowest advertised rate.
                    Renters depend on punctual delivery, clear weight allowances, upfront fee
                    disclosures, and reliable pickup. Haulbin organizes local provider information
                    so you can compare options with confidence.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      01. Evaluation Beyond Star Ratings
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      A single numerical score rarely tells the whole story. Haulbin encourages
                      renters to look closely at reported experiences around delivery timeliness,
                      communication, billing clarity, and how providers resolve unexpected site or
                      weight issues.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm">
                      <a
                        href="https://haulbin.com/resources/methodology"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                      >
                        <span>Explore Evaluation Methodology</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleNavigate('about')}
                        className="cursor-pointer font-semibold text-slate-700 hover:text-slate-950 hover:underline underline-offset-4"
                      >
                        Read Full About Us Page
                      </button>
                    </div>
                  </article>

                  <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      02. Clear Directory Model
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      Haulbin connects people planning cleanouts or builds with independent Texas
                      dumpster companies—without acting as a broker or hauler itself. We publish
                      how the platform operates openly so visitors know how listings work.
                    </p>
                    <div className="mt-5 border-t border-slate-100 pt-4 text-sm">
                      <a
                        href="https://haulbin.com/how-we-make-money"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                      >
                        <span>How Haulbin Makes Money</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>

                  <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-12">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="max-w-2xl">
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          03. Help Keep Local Texas Information Accurate
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          Spotted outdated service details, a missing local dumpster company, or a
                          question about directory listings? Visitors and community members can
                          submit updates or project inquiries directly through our Contact page.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleNavigate('contact')}
                        className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-amber-600"
                      >
                        Open Contact Page
                      </button>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* DIRECTORY CATEGORIES BY PROJECT & WASTE TYPE */}
            <section id="categories" className="border-b border-slate-200 bg-white py-16 sm:py-20">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-sm font-semibold text-amber-700">Directory Categories</p>
                    <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      Explore Dumpster Rentals by Project and Waste Type
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      Every cleanup or construction job creates a distinct mix of materials. Filter
                      by project type below to review key planning considerations, then browse
                      matching providers on Haulbin.
                    </p>
                  </div>

                  {/* Interactive Category Filter Controls */}
                  <div
                    role="tablist"
                    aria-label="Filter rental project categories"
                    className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1"
                  >
                    {CATEGORY_TABS.map((tab) => {
                      const isActive = activeCategory === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveCategory(tab.id)}
                          className={`min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-amber-600 ${
                            isActive
                              ? 'bg-white text-slate-950 shadow-xs'
                              : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredCategories.map((cat) => (
                    <article
                      key={cat.id}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-slate-300 hover:bg-white"
                    >
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Typical range <span aria-hidden="true">·</span>{' '}
                          <span className="font-mono text-slate-700">{cat.typicalRange}</span>
                        </p>
                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                          {cat.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          {cat.summary}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-slate-500">
                          <span className="font-semibold text-slate-700">Note:</span>{' '}
                          {cat.considerations}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-200/80 pt-4">
                        <a
                          href="https://haulbin.com/service"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                        >
                          <span>View Service Category on Haulbin</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* HOW DUMPSTER RENTAL WORKS */}
            <section
              id="how-it-works"
              className="border-b border-slate-200 bg-slate-900 py-16 text-white sm:py-20"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-sm font-semibold text-amber-400">Step-by-Step Process</p>
                    <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      How Dumpster Rental Works: From Planning to Final Pickup
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-300">
                      Understanding each stage before you call helps you pick an appropriate
                      container, prepare your property, and prevent avoidable surcharges.
                    </p>
                  </div>
                  <a
                    href="https://haulbin.com/#locations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    <span>Find Local Companies</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {RENTAL_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="rounded-xl border border-slate-800 bg-slate-950/60 p-6"
                    >
                      <span className="font-mono text-sm font-semibold tabular-nums text-amber-400">
                        {item.step}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* EDUCATIONAL RESOURCES: SIZES */}
            <section id="sizes" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold text-amber-700">Educational Guides</p>
                  <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    Dumpster Sizes: Match Capacity to Your Project
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    Container dimensions, door styles, and weight limits vary by independent Texas
                    operator. Compare standard capacities below before requesting quotes.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Interactive Size Selector */}
                  <div
                    className="flex flex-col gap-2 lg:col-span-5"
                    role="tablist"
                    aria-label="Dumpster size options"
                  >
                    {DUMPSTER_SIZES.map((size) => {
                      const active = size.id === selectedSize.id;
                      return (
                        <button
                          key={size.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedSizeId(size.id)}
                          className={`flex min-h-[56px] w-full cursor-pointer items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-amber-600 ${
                            active
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300'
                          }`}
                        >
                          <div>
                            <span className="block font-display text-sm font-bold">
                              {size.label}
                            </span>
                            <span
                              className={`block text-xs ${
                                active ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {size.shortTag}
                            </span>
                          </div>
                          <span
                            className={`font-mono text-xs font-semibold tabular-nums ${
                              active ? 'text-amber-400' : 'text-slate-400'
                            }`}
                          >
                            {size.scalePercent}%
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Size Detail Panel */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
                        <h3 className="font-display text-xl font-bold text-slate-950">
                          {selectedSize.label}
                        </h3>
                        <span className="text-xs font-medium text-slate-500">
                          {selectedSize.shortTag}
                        </span>
                      </div>

                      {/* Proportional Scale Bar */}
                      <div className="mt-5">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>Relative volume capacity</span>
                          <span className="font-mono font-semibold tabular-nums text-slate-800">
                            {selectedSize.scalePercent}% of 40-yd max profile
                          </span>
                        </div>
                        <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-amber-600 transition-[width] duration-200"
                            style={{ width: `${selectedSize.scalePercent}%` }}
                          />
                        </div>
                      </div>

                      <dl className="mt-6 space-y-4">
                        <div>
                          <dt className="text-xs font-semibold text-slate-500">
                            Commonly Used For
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-slate-800 sm:text-base">
                            {selectedSize.idealFor}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-slate-500">
                            Placement &amp; Footprint
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                            {selectedSize.footprintNote}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-slate-500">
                            Planning Guidance
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                            {selectedSize.guidance}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-8 border-t border-slate-100 pt-5">
                      <a
                        href="https://haulbin.com/sizes"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                      >
                        <span>Explore Complete Container Size Guides on Haulbin</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ACCEPTED VS RESTRICTED MATERIALS */}
            <section id="materials" className="border-b border-slate-200 bg-white py-16 sm:py-20">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-sm font-semibold text-amber-700">Disposal Guidelines</p>
                    <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      What Can You Put in a Dumpster?
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      Permitted debris depends on the container type, landfill rules, and local
                      Texas regulations. Always confirm your exact item list with your provider
                      before delivery.
                    </p>
                  </div>
                  <a
                    href="https://haulbin.com/resources"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                  >
                    <span>View Haulbin Rental Resources</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {MATERIAL_GROUPS.map((group) => {
                    const Icon =
                      group.tone === 'accepted'
                        ? Check
                        : group.tone === 'caution'
                        ? AlertTriangle
                        : Ban;

                    const iconWrapClass =
                      group.tone === 'accepted'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : group.tone === 'caution'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200';

                    return (
                      <article
                        key={group.title}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-6"
                      >
                        <div>
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${iconWrapClass}`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="font-display text-lg font-bold text-slate-900">
                                {group.title}
                              </h3>
                              <p className="text-xs text-slate-500">{group.subtitle}</p>
                            </div>
                          </div>

                          <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                            {group.items.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600">
                          {group.note}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* PRICING DETERMINANTS */}
            <section id="pricing" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-sm font-semibold text-amber-700">Cost Breakdown</p>
                    <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      What Determines Your Dumpster Rental Cost in Texas?
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      Final pricing depends on container capacity, debris weight, rental duration,
                      and local haulage distance. Compare complete rental terms rather than relying
                      on a headline base rate alone.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <a
                      href="https://haulbin.com/guides/how-much-does-dumpster-rental-cost"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                    >
                      <span>Read Texas Cost Guide</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://haulbin.com/guides"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-slate-950 hover:underline underline-offset-4"
                    >
                      <span>All Rental Guides</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {COST_FACTORS.map((factor) => (
                    <article
                      key={factor.title}
                      className="rounded-xl border border-slate-200 bg-white p-5"
                    >
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {factor.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {factor.detail}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* VERIFIED TEXAS GEOGRAPHICAL COVERAGE */}
            <section id="coverage" className="border-b border-slate-200 bg-white py-16 sm:py-20">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <p className="text-sm font-semibold text-amber-700">Statewide Coverage</p>
                    <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      Find Local Dumpster Rentals Across Texas
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      Haulbin helps homeowners, contractors, and commercial property managers
                      discover independent dumpster rental companies across major Texas metros,
                      suburban towns, and regional rural communities. Always confirm delivery
                      availability for your exact address directly with your chosen hauler.
                    </p>

                    <div className="mt-6">
                      <p className="text-xs font-semibold text-slate-500">
                        Featured Metro &amp; Regional Hubs
                      </p>
                      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
                        {TEXAS_COVERAGE_AREAS.map((city) => (
                          <li
                            key={city}
                            className="flex items-center gap-2 text-sm font-medium text-slate-800"
                          >
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0 text-amber-600"
                              aria-hidden="true"
                            />
                            <span>{city}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <a
                        href="https://haulbin.com/#locations"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                      >
                        <span>Browse All Texas Locations</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <TexasCoverageVisual />
                  </div>
                </div>
              </div>
            </section>

            {/* FREQUENTLY ASKED QUESTIONS */}
            <section id="faq" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="text-sm font-semibold text-amber-700">Common Questions</p>
                  <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    Frequently Asked Questions About Texas Dumpster Rentals
                  </h2>
                  <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                    Clear answers covering how Haulbin works, choosing container sizes, avoiding
                    extra fees, and preparing for delivery.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter FAQs by topic"
                  className="mt-8 flex flex-wrap justify-center gap-1.5"
                >
                  {FAQ_TABS.map((tab) => {
                    const active = activeFaqTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setActiveFaqTab(tab.id);
                          const firstMatch =
                            tab.id === 'all'
                              ? FAQ_ITEMS[0]
                              : FAQ_ITEMS.find((item) => item.category === tab.id);
                          setOpenFaqId(firstMatch ? firstMatch.id : null);
                        }}
                        className={`min-h-[40px] cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-amber-600 ${
                          active
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                  {filteredFaqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div key={faq.id}>
                        <h3>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`faq-panel-${faq.id}`}
                            onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                            className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 sm:px-6 sm:text-base focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-amber-600"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </h3>
                        {isOpen && (
                          <div
                            id={`faq-panel-${faq.id}`}
                            className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6"
                          >
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* FINAL CTA & OPERATOR PORTAL */}
            <section id="get-started" className="bg-white py-16 sm:py-20">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl border border-slate-200 bg-slate-950 p-8 text-white sm:p-12">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                      <p className="text-sm font-semibold text-amber-400">Ready to Compare</p>
                      <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        Find the Right Dumpster Rental Company for Your Next Texas Project
                      </h2>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                        Visit the official Haulbin directory to look up local providers serving your
                        city, compare container options, and review customer feedback before booking.
                      </p>
                      <div className="mt-7 flex flex-wrap gap-4">
                        <a
                          href="https://haulbin.com/#locations"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                        >
                          <span>Search Providers on Haulbin</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleNavigate('contact')}
                          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                        >
                          Contact Directory Support
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 lg:col-span-5">
                      <h3 className="font-display text-base font-bold text-white">
                        For Texas Dumpster Rental Operators
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        Manage your company’s directory information or learn how local haulers gain
                        additional visibility across Texas service areas.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href="https://haulbin.com/claim"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-700"
                        >
                          <span>Claim Your Listing</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href="https://haulbin.com/get-featured"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
                        >
                          <span>Get Featured</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

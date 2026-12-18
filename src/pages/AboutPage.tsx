import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { PageView } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const TEAM_MEMBERS = [
  {
    initials: 'JW',
    name: 'James Walker',
    role: 'Founder & Directory Director',
    bio: "Oversees Haulbin's directory strategy, business selection standards, and commitment to helping Texas customers make informed rental decisions.",
  },
  {
    initials: 'EB',
    name: 'Ethan Brooks',
    role: 'Business Listings & Research Manager',
    bio: 'Manages local business research, listing accuracy, service information, and customer feedback across the Texas directory.',
  },
  {
    initials: 'OM',
    name: 'Olivia Mitchell',
    role: 'Editorial & Content Manager',
    bio: 'Develops practical rental guides and oversees editorial quality, helping customers understand container sizes, pricing, rental terms, and disposal considerations.',
  },
  {
    initials: 'CR',
    name: 'Charlotte Reed',
    role: 'Directory Operations & User Experience Manager',
    bio: 'Focuses on directory usability, business discovery, listing corrections, and making it easier for customers to connect with local providers.',
  },
];

const EDITORIAL_PRINCIPLES = [
  {
    number: '01',
    title: 'Comparison Based on Clear Criteria',
    body: 'Meaningful recognition should be based on the applicable directory comparison process, not promotional language alone. Annual awards recognize eligible businesses according to the directory’s scoring process and reflect the relevant local comparison for that award year. An award is not a guarantee of future performance or regulatory approval.',
  },
  {
    number: '02',
    title: 'Balanced Context for Customer Feedback',
    body: 'Customer feedback should be presented with appropriate context. Positive experiences and negative concerns both matter when evaluating a provider. We encourage readers to consider written experiences alongside overall ratings and to look for recurring patterns rather than relying on isolated comments.',
  },
  {
    number: '03',
    title: 'Distinguishing Published Info From Confirmed Terms',
    body: 'Business descriptions, advertised prices, insurance statements, and service claims should not be confused with independently verified guarantees. Our guidance distinguishes published company information from confirmed rental arrangements. You should verify current prices, availability, relevant credentials, accepted materials, and local placement requirements before booking.',
  },
  {
    number: '04',
    title: 'Ongoing Accuracy & Correction Process',
    body: 'Accurate information matters. Business details, service areas, prices, equipment, and operating arrangements can change. We encourage customers and business owners to report inaccurate or outdated listing information through the available correction process. Important rental details should always be confirmed directly with the provider.',
  },
];

const ABOUT_FAQS = [
  {
    id: 'missing-company',
    question: 'Why is a local dumpster rental company missing from your directory?',
    answer:
      'Haulbin helps you discover and compare local dumpster rental companies in Texas, but directory coverage does not necessarily include every business operating in every area. A missing listing does not mean a company is unsuitable or unqualified. If you know of a relevant local provider that is not listed, you can suggest the business through our available directory submission options. Include the correct business name, location, website, and service information to help identify the company.',
  },
  {
    id: 'paid-placement',
    question: 'Can a company pay to appear on Haulbin?',
    answer:
      'Featured placement opportunities may be available to businesses. Promotional visibility is different from ordinary directory listings and annual award recognition. A featured placement should not be interpreted as evidence of better customer satisfaction, lower prices, stronger professional credentials, or guaranteed service quality. You should evaluate each provider using its available business information, customer feedback, confirmed rental terms, and suitability for your project.',
  },
  {
    id: 'report-inaccurate',
    question: 'How can I report incorrect or outdated company information?',
    answer:
      'If you notice an inaccurate business name, location, website, service description, or other listing detail, you can submit a correction through our Contact page or the official directory correction process. Include the company name, the information you believe is incorrect, and the relevant correction. Supporting information can help clarify the discrepancy. Business owners can also use available listing management options to address information about their companies.',
  },
  {
    id: 'direct-rental',
    question: 'Is Haulbin a direct dumpster rental company?',
    answer:
      'No. Haulbin is a directory designed to help you explore and compare local dumpster rental companies in Texas. We do not deliver containers, collect waste, set individual provider prices, or guarantee rental availability. Your chosen company is responsible for confirming your quote, container size, accepted materials, included weight, rental duration, delivery and pickup arrangements, and other applicable terms.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(ABOUT_FAQS[0].id);

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-amber-700">About Haulbin</p>
            <h1 className="mt-3 text-balance font-display text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight text-slate-950">
              Helping You Compare Local Dumpster Rental Companies in Texas
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              At Haulbin, our mission is to make finding and comparing local dumpster rental
              companies in Texas simpler, clearer, and more informative. We help homeowners,
              contractors, property managers, and businesses explore rental options using local
              business information, customer feedback, and practical project guidance.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Whether you are renovating your home, clearing unwanted belongings, managing
              construction debris, or arranging commercial waste disposal, we help you understand
              your options before choosing a provider.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="https://haulbin.com/#locations"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                <span>Explore Texas Service Locations</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                Submit a Directory Inquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Built Haulbin */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-amber-700">Our Purpose</p>
              <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Why We Built Haulbin
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Finding a suitable dumpster rental company should not mean relying on an advertised
                starting price or a star rating alone. Container sizes, weight allowances, accepted
                materials, delivery schedules, pickup arrangements, and additional fees can differ
                considerably between providers.
              </p>
              <p className="mt-4 text-sm font-medium leading-relaxed text-slate-800">
                We are a directory, not the company delivering your container. Your chosen provider
                is responsible for confirming prices, availability, rental terms, delivery,
                collection, and disposal arrangements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-bold text-slate-900">
                  What Renters Value Most
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  <li>On-time delivery and scheduled pickup</li>
                  <li>Fair, transparent pricing with clear weight limits</li>
                  <li>Professional crew conduct and driveway protection</li>
                  <li>Fast responses and straightforward communication</li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Common Concerns to Watch For
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  <li>Missed pickups or unexplained delivery delays</li>
                  <li>Hidden fees, overcharging, or unclear overage rates</li>
                  <li>Poor communication or unanswered inquiries</li>
                  <li>Unplanned property or driveway surface damage</li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:col-span-2">
                <p className="text-sm leading-relaxed text-slate-600">
                  Our Texas-focused directory helps you explore options relevant to your location
                  and project—from garage cleanouts and home renovations to construction projects,
                  estate clearances, landscaping, and commercial waste management—so you can ask
                  better questions and make a more informed choice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency and Accountability */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-amber-700">Transparency &amp; Accountability</p>
            <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Clear Information. Meaningful Comparisons. Informed Decisions.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Our commitment is to make local company comparisons useful and understandable. You
              should be able to distinguish business information, customer experiences, directory
              rankings, and promotional visibility before deciding which provider to hire.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Listings vs. Guarantees
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Business listings help you discover and compare local dumpster rental companies. A
                listing is not a guarantee of current availability, pricing, insurance coverage,
                operating credentials, or future service quality.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Featured Visibility vs. Earned Recognition
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Featured placements are promotional opportunities and should be clearly
                distinguishable from ordinary directory comparisons. Promotional visibility should
                not be mistaken for earned recognition, customer satisfaction, or suitability for
                your project.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Considering Positive &amp; Negative Feedback
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Customer ratings and reviews provide context about previous experiences. We
                encourage you to consider positive and negative feedback together, particularly
                comments about punctuality, pricing, professionalism, communication, pickup
                reliability, and property protection.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="font-display text-lg font-bold text-slate-900">
                How Haulbin Sustains the Platform
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Any service or commercial placement associated with Haulbin is distinguished from
                third-party company listings. Read our methodology and business disclosure to see
                how comparisons and introductions work.
              </p>
              <div className="mt-4 flex flex-wrap gap-5 text-sm">
                <a
                  href="https://haulbin.com/resources/methodology"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                >
                  <span>Selection Methodology</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://haulbin.com/how-we-make-money"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-slate-950 hover:underline underline-offset-4"
                >
                  <span>How We Make Money</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* How Haulbin Helps You Make Better Rental Decisions */}
      <section className="border-b border-slate-200 bg-slate-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-400">How We Help</p>
            <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How Haulbin Helps You Make Better Rental Decisions
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Discover and Compare Local Companies
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Explore local providers across Texas and compare available business information,
                  customer feedback, and service descriptions. Confirm service coverage and
                  availability for your exact address before booking.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-800 pt-4">
                <a
                  href="https://haulbin.com/#locations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 hover:underline underline-offset-4"
                >
                  <span>Explore Texas Service Locations</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Plan Your Project With Practical Guides
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Understand container sizes, rental costs, weight limits, additional charges,
                  accepted materials, delivery requirements, placement restrictions, and pickup
                  arrangements before calling a provider.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-800 pt-4">
                <a
                  href="https://haulbin.com/guides"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 hover:underline underline-offset-4"
                >
                  <span>Explore Dumpster Rental Guides</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Get Help With Directory Questions
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Have a question about a company listing, directory information, or how to use
                  Haulbin? Submit an inquiry, report incorrect business details, or suggest a
                  missing Texas company.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 hover:underline underline-offset-4"
                >
                  <span>Go to Contact Page</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Meet the People Behind Haulbin */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700">Editorial &amp; Operations Team</p>
            <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Meet the People Behind Haulbin
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Our directory strategy, local business research, rental guides, and listing support are
              maintained by a dedicated team focused on clarity for Texas renters.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50/50 p-6"
              >
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-display text-sm font-bold text-amber-400"
                >
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{member.name}</h3>
                  <p className="text-xs font-semibold text-amber-700">{member.role}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Editorial Principles */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-amber-700">Our Editorial Principles</p>
              <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                The Standards Behind Our Directory and Rental Guides
              </h2>
            </div>
            <a
              href="https://haulbin.com/resources/methodology"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
            >
              <span>Read Selection &amp; Ranking Methodology</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDITORIAL_PRINCIPLES.map((item) => (
              <article
                key={item.number}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-amber-700">
                  {item.number}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About FAQs & Closing CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-balance font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Frequently Asked Questions About Haulbin
          </h2>

          <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {ABOUT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`about-faq-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 sm:px-6 sm:text-base"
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
                      id={`about-faq-${faq.id}`}
                      className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Contact Haulbin
            </button>
            <a
              href="https://haulbin.com/get-featured"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <span>Explore Featured Listing Opportunities</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

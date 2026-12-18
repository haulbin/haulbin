import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import type { PageView } from '../types';

interface ContactPageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const SIZE_OPTIONS = [
  '6-Yard Dumpster',
  '10-Yard Dumpster',
  '14-Yard Dumpster',
  '15-Yard Dumpster',
  '17-Yard Dumpster',
  '18-Yard Dumpster',
  '20-Yard Dumpster',
  '25-Yard Dumpster',
  '30-Yard Dumpster',
  '40-Yard Dumpster',
  'Not sure',
];

const PROJECT_OPTIONS = [
  'Home Renovation and Remodeling',
  'Garage and Household Cleanout',
  'Construction and Demolition',
  'Yard Waste and Landscaping',
  'Roofing and Shingle Removal',
  'Moving and Estate Cleanout',
  'Commercial Property Cleanup',
  'Concrete and Heavy Debris',
  'Short-Notice or Same-Day Rental',
  'Long-Term or Multi-Container Rental',
  'Other',
];

const TIMELINE_OPTIONS = [
  'No preference',
  'As soon as possible',
  'Within a week',
  'Within a month',
  'Just gathering quotes',
];

interface FormValues {
  name: string;
  phone: string;
  email: string;
  zip: string;
  size: string;
  projectType: string;
  timeline: string;
  details: string;
  consent: boolean;
}

const INITIAL_FORM: FormValues = {
  name: '',
  phone: '',
  email: '',
  zip: '',
  size: '',
  projectType: '',
  timeline: '',
  details: '',
  consent: false,
};

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<string[]>([]);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validateAndSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors: string[] = [];

    if (!form.name.trim()) {
      validationErrors.push('Please enter your name.');
    }
    if (!form.phone.trim() && !form.email.trim()) {
      validationErrors.push('Please provide either a phone number or an email address so we can reply.');
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      validationErrors.push('Please enter a valid email address.');
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) {
      validationErrors.push('Please enter a valid phone number (at least 7 digits).');
    }
    if (form.zip.trim() && !/^\d{5}(-\d{4})?$/.test(form.zip.trim())) {
      validationErrors.push('If entering a Texas ZIP code, please use a 5-digit format.');
    }
    if (!form.consent) {
      validationErrors.push('Please confirm the inquiry acknowledgement checkbox before submitting.');
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    setSubmittedData(form);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors([]);
    setSubmittedData(null);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-amber-700">Contact Haulbin</p>
            <h1 className="mt-3 text-balance font-display text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight text-slate-950">
              Directory Support and Business Inquiries
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Have a question about Haulbin, a local business listing, or finding a suitable
              dumpster rental company in Texas? Use this page to prepare an inquiry, report
              incorrect information, understand our rankings, or explore business listing
              opportunities.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              We operate as an informational directory, not a direct rental provider. For specific
              prices, container availability, delivery schedules, and pickup arrangements, confirm
              the details directly with your chosen company.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: Inquiry Form + Support Guidance */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Inquiry Form Column */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-slate-950 sm:text-2xl">
                  Submit Your Directory Inquiry
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Tell us how we can help. If your inquiry concerns a particular business, include
                  its name, Texas location, and relevant listing details. For information
                  corrections, explain what needs to be updated and provide supporting details where
                  available. Please do not include payment card information or other sensitive
                  personal data.
                </p>

                {submittedData ? (
                  <div
                    role="status"
                    className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-950">
                          Inquiry Summary Ready
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-700">
                          Thank you, <span className="font-semibold">{submittedData.name}</span>.
                          Your inquiry details have been validated. To send your request directly to
                          the Haulbin directory team for review or provider matching, continue on
                          the official Haulbin contact portal.
                        </p>

                        <dl className="mt-4 space-y-1.5 rounded-lg border border-emerald-200 bg-white p-4 text-xs text-slate-700">
                          <div>
                            <dt className="inline font-semibold">Contact: </dt>
                            <dd className="inline">
                              {[submittedData.email, submittedData.phone].filter(Boolean).join(' · ')}
                            </dd>
                          </div>
                          {submittedData.zip && (
                            <div>
                              <dt className="inline font-semibold">ZIP Code: </dt>
                              <dd className="inline font-mono">{submittedData.zip}</dd>
                            </div>
                          )}
                          {submittedData.size && (
                            <div>
                              <dt className="inline font-semibold">Container Size: </dt>
                              <dd className="inline">{submittedData.size}</dd>
                            </div>
                          )}
                          {submittedData.projectType && (
                            <div>
                              <dt className="inline font-semibold">Project Type: </dt>
                              <dd className="inline">{submittedData.projectType}</dd>
                            </div>
                          )}
                          {submittedData.timeline && (
                            <div>
                              <dt className="inline font-semibold">Timeline: </dt>
                              <dd className="inline">{submittedData.timeline}</dd>
                            </div>
                          )}
                        </dl>

                        <div className="mt-5 flex flex-wrap gap-3">
                          <a
                            href="https://haulbin.com/contact"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-700"
                          >
                            <span>Complete Submission on Haulbin.com</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={resetForm}
                            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                          >
                            Edit or Start Another Inquiry
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={validateAndSubmit} noValidate className="mt-6 space-y-5">
                    {errors.length > 0 && (
                      <div
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
                      >
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                          <ul className="space-y-1">
                            {errors.map((err) => (
                              <li key={err}>{err}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-900">
                        Your name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-semibold text-slate-900">
                          Phone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="(512) 555-0140"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-900">
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
                        />
                      </div>
                    </div>
                    <p className="-mt-2 text-xs text-slate-500">
                      A phone or an email — one is enough, so we can reply.
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-zip" className="block text-sm font-semibold text-slate-900">
                          ZIP code <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <input
                          id="contact-zip"
                          type="text"
                          inputMode="numeric"
                          value={form.zip}
                          onChange={(e) => setForm({ ...form, zip: e.target.value })}
                          placeholder="e.g. 78701"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-size" className="block text-sm font-semibold text-slate-900">
                          What size dumpster do you need?{' '}
                          <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <select
                          id="contact-size"
                          value={form.size}
                          onChange={(e) => setForm({ ...form, size: e.target.value })}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none"
                        >
                          <option value="">Choose one</option>
                          {SIZE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-project" className="block text-sm font-semibold text-slate-900">
                          What type of project are you planning?{' '}
                          <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <select
                          id="contact-project"
                          value={form.projectType}
                          onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none"
                        >
                          <option value="">Choose one</option>
                          {PROJECT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-timeline" className="block text-sm font-semibold text-slate-900">
                          Timeline <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <select
                          id="contact-timeline"
                          value={form.timeline}
                          onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none"
                        >
                          <option value="">Select timeline</option>
                          {TIMELINE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-details" className="block text-sm font-semibold text-slate-900">
                        Anything else we should pass on?{' '}
                        <span className="font-normal text-slate-500">(optional)</span>
                      </label>
                      <textarea
                        id="contact-details"
                        rows={4}
                        value={form.details}
                        onChange={(e) => setForm({ ...form, details: e.target.value })}
                        placeholder="The more detail, the better the match — or describe the listing correction or inquiry."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
                      />
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-slate-600">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-amber-600 focus:ring-amber-600"
                        />
                        <span>
                          By sending this request, I acknowledge that Haulbin operates as an
                          informational directory and may share relevant project inquiry details
                          with suitable dumpster rental companies so they may respond. Dumpster
                          rental companies may compensate Haulbin for introductions.{' '}
                          <a
                            href="https://haulbin.com/how-we-make-money"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-amber-700 hover:underline"
                          >
                            See how Haulbin makes money
                          </a>
                          .
                        </span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                    >
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Sidebar: Official Support & Correction Channels */}
            <div className="space-y-6 lg:col-span-5">
              <article className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Find and Compare Local Dumpster Rental Companies in Texas
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Looking for a container for a home renovation, garage cleanout, construction
                  project, yard cleanup, estate clearance, or commercial property? Start by
                  exploring local company listings on Haulbin and confirm container size, rental
                  duration, weight allowance, and total price directly with the provider.
                </p>
                <div className="mt-4">
                  <a
                    href="https://haulbin.com/#locations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                  >
                    <span>Browse Local Dumpster Rental Companies in Texas</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Report Incorrect or Outdated Business Information
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Accurate business details help customers make better rental decisions. If you
                  notice an incorrect company name, address, website, service area, or service
                  description, provide the business name, Texas location, and supporting correction
                  details. Business owners can also claim and update their own listing.
                </p>
                <div className="mt-4">
                  <a
                    href="https://haulbin.com/claim"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                  >
                    <span>Claim and Manage Your Business Listing</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Questions About Our Rankings and Selection Process
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Directory rankings help compare local providers using our scoring methodology,
                  considering customer experiences around delivery reliability, pricing,
                  professionalism, and pickup arrangements. A high ranking or featured placement is
                  not a guarantee of the lowest price or immediate availability.
                </p>
                <div className="mt-4">
                  <a
                    href="https://haulbin.com/resources/methodology"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                  >
                    <span>Read Selection and Ranking Methodology</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Business Listings and Featured Opportunities
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Operate a dumpster rental company serving Texas customers? Explore featured
                  listing opportunities to highlight your service coverage, available container
                  sizes, accepted materials, and rental options.
                </p>
                <div className="mt-4 flex flex-wrap gap-5 text-sm">
                  <a
                    href="https://haulbin.com/get-featured"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-amber-700 hover:text-amber-800 hover:underline underline-offset-4"
                  >
                    <span>Explore Featured Opportunities</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="cursor-pointer font-semibold text-slate-700 hover:text-slate-950 hover:underline underline-offset-4"
                  >
                    Read About Haulbin
                  </button>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

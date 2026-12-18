export type CategoryGroup = 'all' | 'residential' | 'construction' | 'commercial';

export interface ProjectCategory {
  id: string;
  title: string;
  group: Exclude<CategoryGroup, 'all'>;
  typicalRange: string;
  summary: string;
  considerations: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    id: 'roll-off',
    title: 'Roll-Off Dumpster Rentals',
    group: 'construction',
    typicalRange: '10 to 40 yards',
    summary:
      'Open-top rectangular containers delivered and picked up by specialized roll-off trucks for residential, renovation, and jobsite waste.',
    considerations:
      'Verify driveway clearance, overhead wire height, and surface protection before scheduling delivery.',
  },
  {
    id: 'residential-renovation',
    title: 'Home Renovations & Remodeling',
    group: 'residential',
    typicalRange: '10 to 20 yards',
    summary:
      'Collect approved debris from kitchen tear-outs, bathroom remodels, flooring replacements, and interior wall updates.',
    considerations:
      'Confirm whether mixed drywall, lumber, tile, and cabinetry are allowed in a single container.',
  },
  {
    id: 'garage-estate',
    title: 'Garage, Attic & Estate Cleanouts',
    group: 'residential',
    typicalRange: '10 to 20 yards',
    summary:
      'Clear household belongings, boxed storage, unwanted furniture, and property clutter during moves, downsizing, or estate transitions.',
    considerations:
      'Sort out restricted items such as paint, batteries, tires, and appliances with refrigerants beforehand.',
  },
  {
    id: 'construction-demolition',
    title: 'Construction & Demolition Debris',
    group: 'construction',
    typicalRange: '20 to 40 yards',
    summary:
      'Manage framing lumber, drywall offcuts, packaging, siding, and structural tear-down debris across active Texas jobsites.',
    considerations:
      'Plan container exchanges in advance for multi-phase builds and verify weight limits for dense materials.',
  },
  {
    id: 'yard-landscaping',
    title: 'Yard Waste & Landscaping Cleanup',
    group: 'residential',
    typicalRange: '10 to 20 yards',
    summary:
      'Dispose of tree branches, brush, leaves, storm limbs, and general organic yard trimmings after seasonal or property clearing.',
    considerations:
      'Ask providers whether green waste must stay separated from soil, stumps, sod, or treated fencing.',
  },
  {
    id: 'roofing-shingles',
    title: 'Roofing & Shingle Tear-Offs',
    group: 'construction',
    typicalRange: '15 to 20 yards',
    summary:
      'Handle asphalt shingles, underlayment, and roofing felt during residential or commercial roof replacement projects.',
    considerations:
      'Shingles are heavy; many haulers restrict roofing waste to mid-size containers with lower maximum fill lines.',
  },
  {
    id: 'concrete-heavy',
    title: 'Concrete, Dirt & Heavy Debris',
    group: 'construction',
    typicalRange: 'Dedicated heavy-material boxes',
    summary:
      'Remove broken concrete slabs, brick, pavers, rock, asphalt, and clean fill dirt using containers built for dense loads.',
    considerations:
      'General-purpose dumpsters often prohibit dense inert materials; confirm dedicated container rules before loading.',
  },
  {
    id: 'commercial-long-term',
    title: 'Commercial, Multi-Family & Swap-Outs',
    group: 'commercial',
    typicalRange: '20 to 40 yards',
    summary:
      'Support office build-outs, retail turnovers, apartment maintenance, and extended projects requiring scheduled swap-outs.',
    considerations:
      'Discuss recurring pickup schedules, multiple container placements, and property access protocols directly with the hauler.',
  },
  {
    id: 'same-day-urgent',
    title: 'Short-Notice & Rural Property Cleanups',
    group: 'commercial',
    typicalRange: 'Varies by availability',
    summary:
      'Compare local companies that advertise flexible delivery windows for urgent cleanups or service barns, workshops, and rural acreage.',
    considerations:
      'Same-day delivery and rural road access depend on provider fleet proximity and must be confirmed directly.',
  },
];

export interface RentalStep {
  step: string;
  title: string;
  description: string;
}

export const RENTAL_STEPS: RentalStep[] = [
  {
    step: '01',
    title: 'Find Local Companies',
    description:
      'Search your Texas city or surrounding town on Haulbin to identify independent dumpster rental providers serving your area.',
  },
  {
    step: '02',
    title: 'Choose the Right Container',
    description:
      'Match container capacity to your debris volume, material density, and available placement space on your driveway or jobsite.',
  },
  {
    step: '03',
    title: 'Compare Quotes & Rental Terms',
    description:
      'Review total pricing, included rental days, weight allowances, accepted waste rules, and potential overage or extension fees.',
  },
  {
    step: '04',
    title: 'Schedule Delivery & Prep Site',
    description:
      'Book directly with your chosen hauler. Clear a flat, stable surface with unobstructed truck access and check local permit rules.',
  },
  {
    step: '05',
    title: 'Load Approved Waste Safely',
    description:
      'Fill the container evenly with permitted materials below the maximum fill line while keeping hazardous items completely out.',
  },
  {
    step: '06',
    title: 'Arrange Pickup & Review Invoice',
    description:
      'Confirm whether pickup is automatic or call-in, keep access clear for the truck, and verify final weight and rental charges.',
  },
];

export interface DumpsterSizeSpec {
  id: string;
  label: string;
  shortTag: string;
  idealFor: string;
  footprintNote: string;
  guidance: string;
  scalePercent: number;
}

export const DUMPSTER_SIZES: DumpsterSizeSpec[] = [
  {
    id: '10-yard',
    label: '10-Yard Dumpster',
    shortTag: 'Compact residential & tight driveways',
    idealFor: 'Single-room remodels, small garage cleanouts, minor flooring removal, and limited yard debris.',
    footprintNote: 'Compact footprint suited for shorter residential driveways and tighter access points.',
    guidance:
      'A practical starting point when space is limited or debris volume is modest. Confirm exact dimensions and weight limits with your provider.',
    scalePercent: 34,
  },
  {
    id: '15-yard',
    label: '15-Yard Dumpster',
    shortTag: 'Mid-size home cleanouts & roofing',
    idealFor: 'Kitchen or bathroom renovations, multi-room decluttering, and smaller shingle tear-offs.',
    footprintNote: 'Balanced residential footprint offering extra wall height without excessive length.',
    guidance:
      'Often offered by Texas haulers for home remodeling and certain roofing jobs where weight limits matter more than pure volume.',
    scalePercent: 48,
  },
  {
    id: '20-yard',
    label: '20-Yard Dumpster',
    shortTag: 'Whole-room renovations & mid-size builds',
    idealFor: 'Substantial home remodeling, full garage or attic clear-outs, deck removal, and general construction.',
    footprintNote: 'Commonly fits standard residential driveways while accommodating bulky renovation materials.',
    guidance:
      'One of the most versatile container sizes across residential and contractor projects. Verify included tonnage before loading heavy debris.',
    scalePercent: 64,
  },
  {
    id: '30-yard',
    label: '30-Yard Dumpster',
    shortTag: 'Large construction & estate projects',
    idealFor: 'Major home additions, commercial build-outs, whole-house cleanouts, and high-volume jobsite debris.',
    footprintNote: 'Extended length and taller sidewalls requiring ample clearance for roll-off truck positioning.',
    guidance:
      'Best suited for lighter, bulky debris generated at scale. Confirm gate widths, overhead clearance, and total allowable weight.',
    scalePercent: 82,
  },
  {
    id: '40-yard',
    label: '40-Yard Dumpster',
    shortTag: 'High-volume demolition & commercial sites',
    idealFor: 'Large-scale demolition, major commercial renovations, warehouse cleanouts, and multi-unit properties.',
    footprintNote: 'Maximum standard roll-off profile designed for commercial lots and spacious staging areas.',
    guidance:
      'Ideal for high-volume non-dense waste. Dense materials like concrete or dirt should never be loaded to full height in a 40-yard box.',
    scalePercent: 100,
  },
  {
    id: 'specialty',
    label: 'Specialty & Heavy-Material Sizes',
    shortTag: 'Dedicated inert & intermediate capacities',
    idealFor: 'Heavy dirt, concrete, brick, asphalt, or intermediate capacities (such as 6, 14, 17, 18, 21, or 25 yards).',
    footprintNote: 'Lower-wall heavy-duty tubs or regional intermediate sizes offered by select local fleets.',
    guidance:
      'Availability varies by Texas market. Always ask local providers whether heavy materials require a dedicated clean-fill container.',
    scalePercent: 42,
  },
];

export interface MaterialRuleGroup {
  title: string;
  subtitle: string;
  tone: 'accepted' | 'caution' | 'prohibited';
  items: string[];
  note: string;
}

export const MATERIAL_GROUPS: MaterialRuleGroup[] = [
  {
    title: 'Commonly Accepted Materials',
    subtitle: 'Standard general-purpose containers',
    tone: 'accepted',
    items: [
      'Approved non-hazardous household junk',
      'Old furniture (subject to provider rules)',
      'Cardboard and shipping packaging',
      'Construction lumber and framing offcuts',
      'Drywall scraps and non-asbestos remodeling debris',
      'Branches, leaves, and yard trimmings (where permitted)',
    ],
    note: 'Always share your full waste list before delivery; some haulers require yard waste or recyclables to stay separate.',
  },
  {
    title: 'Materials Requiring Special Approval',
    subtitle: 'Dedicated containers or extra disposal rules',
    tone: 'caution',
    items: [
      'Concrete, brick, stone, and asphalt',
      'Dirt, soil, and heavy sod',
      'Roofing shingles and heavy underlayment',
      'Mattresses and box springs',
      'Tires and automotive parts',
      'Large appliances and scrap metal',
    ],
    note: 'Dense or bulky items frequently carry lower fill lines, dedicated load rules, or separate per-item disposal charges.',
  },
  {
    title: 'Prohibited & Hazardous Materials',
    subtitle: 'Must stay out of standard dumpsters',
    tone: 'prohibited',
    items: [
      'Liquid paint, stains, and solvents',
      'Motor oil, gasoline, and flammable fuels',
      'Car batteries and industrial batteries',
      'Propane tanks and pressurized cylinders',
      'Chemical waste and pesticides',
      'Asbestos-containing materials & Freon appliances',
    ],
    note: 'Use an authorized local hazardous waste facility or licensed specialist. Stop work and consult a professional if asbestos is suspected.',
  },
];

export interface CostFactor {
  title: string;
  detail: string;
}

export const COST_FACTORS: CostFactor[] = [
  {
    title: 'Container Size & Capacity',
    detail:
      'Larger roll-off volumes carry higher base rates and often include different disposal allowances than compact residential containers.',
  },
  {
    title: 'Waste Type & Density',
    detail:
      'General household or construction debris is priced differently from dense inert materials like concrete, brick, dirt, or roofing shingles.',
  },
  {
    title: 'Weight Allowance vs. Overage',
    detail:
      'Every rental includes a set weight limit (tonnage). Exceeding that allowance triggers per-ton or prorated landfill overage charges.',
  },
  {
    title: 'Rental Duration & Extensions',
    detail:
      'Packages include a fixed number of rental days. Keeping a container beyond the agreed window usually incurs a daily extension fee.',
  },
  {
    title: 'Flat-Rate vs. Weight-Based Quotes',
    detail:
      'Some providers bundle delivery, pickup, and disposal into one flat package, while others itemize base rental plus actual scale weight.',
  },
  {
    title: 'Delivery Distance & Site Access',
    detail:
      'Your Texas zip code, rural mileage, or blocked placement access (which can cause a dry-run trip charge) directly affects final billing.',
  },
  {
    title: 'Municipal & HOA Permits',
    detail:
      'Placing a dumpster on a public street or right-of-way may require city permits or HOA sign-off, which are separate from hauler pricing.',
  },
  {
    title: 'Ancillary Fees to Confirm Upfront',
    detail:
      'Before booking, ask about fuel surcharges, environmental fees, prohibited-item penalties, cancellation policies, and local taxes.',
  },
];

export const TEXAS_COVERAGE_AREAS = [
  'Houston',
  'San Antonio',
  'Dallas',
  'Fort Worth',
  'Austin',
  'El Paso',
  'Southwest Houston',
  'Arlington',
  'Corpus Christi',
  'North Fort Worth',
  'Plano',
  'Lubbock',
];

export type FaqCategory = 'all' | 'directory' | 'sizing' | 'pricing' | 'materials';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'does-haulbin-deliver',
    category: 'directory',
    question: 'Does Haulbin deliver or collect dumpsters?',
    answer:
      'No. Haulbin is an independent informational directory and comparison resource. It does not own trucks, rent containers directly, or collect waste. All quotes, deliveries, pickups, and rental agreements are handled directly by the independent Texas dumpster rental company you select.',
  },
  {
    id: 'how-to-book',
    category: 'directory',
    question: 'How do I book a rental through a company listed on Haulbin?',
    answer:
      'Use Haulbin to explore local providers serving your Texas city or surrounding town, compare container options and customer experiences, and then contact your preferred provider directly to confirm availability, total pricing, accepted materials, and delivery scheduling.',
  },
  {
    id: 'choose-reliable',
    category: 'directory',
    question: 'Should I choose a dumpster rental company based only on its star rating?',
    answer:
      'Star ratings are only a starting point. Reading detailed customer feedback helps you evaluate how providers handle delivery punctuality, clear invoicing, weight overage communication, and pickup reliability—including how they respond when issues arise.',
  },
  {
    id: 'find-local',
    category: 'directory',
    question: 'How do I find a local dumpster rental company near me in Texas?',
    answer:
      'Visit the Haulbin directory and select or search your Texas city or nearby town. Because many haulers operate across regional service corridors, always verify delivery coverage for your exact street address before confirming a rental.',
  },
  {
    id: 'what-size',
    category: 'sizing',
    question: 'What size dumpster do I need?',
    answer:
      'Smaller cleanouts and single-room projects often align with 10- to 15-yard containers, mid-to-large home renovations and construction jobs commonly use 20- to 30-yard boxes, and major demolition or commercial sites often require 40-yard containers. Always match capacity to both volume and material weight.',
  },
  {
    id: 'what-is-roll-off',
    category: 'sizing',
    question: 'What is a roll-off dumpster?',
    answer:
      'A roll-off dumpster is an open-top rectangular steel container with wheels on the rear frame, delivered by a specialized hydraulic truck that rolls the container gently onto your driveway or jobsite and winches it back onto the truck at pickup.',
  },
  {
    id: 'driveway-damage',
    category: 'sizing',
    question: 'Can a dumpster be placed on my driveway without damaging it?',
    answer:
      'Most residential rentals sit on concrete or asphalt driveways. To minimize surface marks or cracking from heavy loads, ask your provider whether they place wooden boards or protective runners beneath the container wheels and rails.',
  },
  {
    id: 'delivery-space',
    category: 'sizing',
    question: 'How much space is needed for dumpster delivery, and do I need to be home?',
    answer:
      'Roll-off trucks need clear straight-line approach room, sufficient width, and high overhead clearance free of low tree limbs or utility lines. Many haulers do not require you to be home if placement instructions are clear and the drop zone is unobstructed.',
  },
  {
    id: 'cost-factors',
    category: 'pricing',
    question: 'What is included in a dumpster rental price, and how can I avoid hidden fees?',
    answer:
      'Standard quotes typically cover delivery, pickup, a set number of rental days, and a base weight allowance. To avoid surprise charges, request a written breakdown covering overage rates per ton, daily extension fees, dry-run charges, fuel fees, and prohibited-item penalties.',
  },
  {
    id: 'weight-limits',
    category: 'pricing',
    question: 'Is the included weight allowance the same as the maximum weight limit?',
    answer:
      'No. The included weight allowance is the tonnage covered in your base quote—exceeding it triggers overage fees. The maximum weight limit is the legal and mechanical safety cap the truck can safely haul; exceeding that limit may require offloading material before pickup.',
  },
  {
    id: 'dry-run-fee',
    category: 'pricing',
    question: 'What is a dry-run fee?',
    answer:
      'A dry-run (or wasted-trip) fee is charged when a driver arrives as scheduled but cannot safely deliver or retrieve the dumpster because of locked gates, parked vehicles, low overhead lines, or an overloaded container.',
  },
  {
    id: 'same-day-extensions',
    category: 'pricing',
    question: 'Is same-day delivery available, and can I extend my rental period?',
    answer:
      'Some local Texas providers offer short-notice or same-day delivery depending on truck availability and time of day, though it is never guaranteed. Most haulers also allow rental extensions for a daily fee when arranged ahead of your scheduled pickup.',
  },
  {
    id: 'what-materials',
    category: 'materials',
    question: 'What materials can and cannot go into a standard dumpster?',
    answer:
      'Commonly accepted debris includes non-hazardous household junk, lumber, drywall, cardboard, and approved furniture. Hazardous items—such as liquid paint, motor oil, fuels, batteries, propane tanks, Freon appliances, and asbestos—are strictly prohibited.',
  },
  {
    id: 'concrete-shingles',
    category: 'materials',
    question: 'Can I put concrete, dirt, or roofing shingles in a rented dumpster?',
    answer:
      'Heavy materials often require dedicated containers or lower fill lines because they reach truck weight limits long before the box looks full. Always tell the rental company upfront if you are disposing of concrete, soil, brick, or roofing shingles.',
  },
  {
    id: 'texas-permits',
    category: 'materials',
    question: 'Do I need a permit for a dumpster rental in Texas?',
    answer:
      'If the dumpster sits entirely on your private driveway or property, a municipal permit is usually not required, though HOA rules may still apply. Placing a container on a public street, alley, or sidewalk typically requires local city or county right-of-way approval.',
  },
];

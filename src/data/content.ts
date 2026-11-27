import { StatItem, ContactInfo, ServiceItem, WhyItem, StepItem, IndustryItem, FAQItem } from '@/types';

export const STATS: StatItem[] = [
  { value: '₹5,000 Cr+', label: 'Capital Arranged' },
  { value: '50+', label: 'Businesses Funded' },
  { value: '8+', label: 'Sectors Served' },
];

export const CONTACT: ContactInfo = {
  email: '[ Email address to be added ]',
  phone: '[ Phone number to be added ]',
  address: '[ Office address to be added ]',
};

export const SERVICES: ServiceItem[] = [
  {
    slug: 'bridge-funds',
    icon: 'bridge',
    title: 'Bridge Funds',
    short:
      'Short-term capital to bridge the gap between immediate funding needs and long-term financing. Fast, structured, and designed for businesses that cannot afford to wait.',
    points: [
      'Short-term capital requirements',
      'Immediate liquidity gaps',
      'Time-sensitive business opportunities',
      'Interim funding requirements',
    ],
    heading: 'Bridge Funding for Time-Sensitive Business Needs.',
    highlights: [
      'Immediate liquidity requirements',
      'Short-term funding gaps',
      'Time-sensitive business opportunities',
      'Interim funding requirements',
    ],
    cta: 'Discuss Bridge Funding',
    img: 'tower',
  },
  {
    slug: 'working-capital',
    icon: 'cycle',
    title: 'Working Capital',
    short:
      'Flexible working capital solutions that keep your operations running smoothly – from inventory financing to receivables management and cash flow optimisation.',
    points: [
      'Operational cash-flow requirements',
      'Inventory financing',
      'Receivables management',
      'Working capital gaps',
    ],
    heading: 'Maintain Business Momentum with Working Capital.',
    highlights: [
      'Operational cash-flow requirements',
      'Inventory financing',
      'Receivables management',
      'Working capital gaps',
      'Business operating requirements',
    ],
    cta: 'Explore Working Capital',
    img: 'trading',
  },
  {
    slug: 'structured-debt',
    icon: 'layers',
    title: 'Structured Debt',
    short:
      'Bespoke debt structures tailored to your business model, growth stage, and repayment capacity. We arrange the right instrument, not the easiest one.',
    points: [
      'Customised debt structures',
      'Business expansion requirements',
      'Debt restructuring',
      'Alternative financing arrangements',
    ],
    heading: 'Structured Debt Designed Around Your Business.',
    highlights: [
      'Customised debt structures',
      'Business expansion requirements',
      'Debt restructuring',
      'Alternative financing arrangements',
      'Funding aligned with repayment capacity',
    ],
    cta: 'Discuss Structured Debt',
    img: 'boardroom',
  },
];

export const WHY: WhyItem[] = [
  {
    icon: 'speed',
    title: 'Speed Without Compromise',
    text: 'We move at the pace your business demands – without cutting corners on structure or diligence.',
    img: 'boardroom',
  },
  {
    icon: 'globe',
    title: 'Sector-Agnostic Expertise',
    text: 'From manufacturing to technology, we understand the capital needs of diverse industries and structure accordingly.',
    img: 'manufacturing',
  },
  {
    icon: 'network',
    title: 'Lender Relationships',
    text: 'Deep relationships with Banks, NBFCs, and alternative lenders mean we can access capital through established funding relationships.',
    img: 'tower',
  },
  {
    icon: 'route',
    title: 'End-to-End Arrangement',
    text: 'From structuring to documentation to disbursement – we manage the entire process so you can focus on your business.',
    img: 'sme',
  },
];

export const STEPS: StepItem[] = [
  {
    title: 'Understand Your Requirement',
    text: 'We understand your business, funding requirement and immediate objectives.',
  },
  {
    title: 'Structure the Solution',
    text: 'We assess the requirement and explore suitable capital structures.',
  },
  {
    title: 'Connect with Funding Partners',
    text: 'We facilitate connections with relevant private capital partners and financial institutions.',
  },
  {
    title: 'Facilitate the Arrangement',
    text: 'We coordinate the arrangement process, documentation and subsequent stages through to disbursement, subject to partner approval.',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    name: 'Manufacturing',
    img: 'manufacturing',
    desc: 'Capital for production cycles, raw material procurement and capacity requirements.',
    needs: ['Working capital', 'Inventory financing', 'Expansion funding'],
  },
  {
    name: 'Trading and Distribution',
    img: 'trading',
    desc: 'Liquidity solutions for stock cycles, supplier payments and receivables.',
    needs: ['Receivables management', 'Stock financing', 'Short-term liquidity'],
  },
  {
    name: 'Infrastructure',
    img: 'infrastructure',
    desc: 'Structured funding arrangements for long-gestation, capital-intensive projects.',
    needs: ['Structured debt', 'Interim funding', 'Project cash-flow gaps'],
  },
  {
    name: 'Technology and IT',
    img: 'technology',
    desc: 'Funding aligned with growth stage, contract cycles and scaling requirements.',
    needs: ['Growth capital', 'Working capital', 'Alternative financing'],
  },
  {
    name: 'Logistics and Transportation',
    img: 'logistics',
    desc: 'Capital for fleet operations, fuel cycles and operating cash-flow needs.',
    needs: ['Operational cash flow', 'Fleet expansion', 'Receivables cycles'],
  },
  {
    name: 'Import and Export',
    img: 'trade',
    desc: 'Short-term funding for trade cycles, shipments and cross-border payment gaps.',
    needs: ['Trade cycle funding', 'Bridge funds', 'Working capital gaps'],
  },
  {
    name: 'EPC and Construction',
    img: 'epc',
    desc: 'Funding for project execution, mobilisation and delayed milestone payments.',
    needs: ['Mobilisation capital', 'Bridge funds', 'Debt restructuring'],
  },
  {
    name: 'Large Corporates',
    img: 'corporate',
    desc: 'Bespoke structures for complex, time-sensitive and larger-ticket requirements.',
    needs: ['Structured debt', 'Debt restructuring', 'Interim funding'],
  },
  {
    name: 'SMEs and Mid-Market Businesses',
    img: 'sme',
    desc: 'Accessible capital arrangements for growing businesses beyond conventional avenues.',
    needs: ['Working capital', 'Expansion funding', 'Alternative financing'],
  },
];

export const FAQ_CATS = [
  'General Questions',
  'Funding Solutions',
  'Process and Documentation',
  'Business Eligibility',
  'Capital Partners',
] as const;

export const FAQS: FAQItem[] = [
  {
    cat: 'General Questions',
    q: 'What is Nakadh?',
    a: 'Nakadh is a capital facilitation platform focused on working capital, short-term business funding and structured debt solutions. We connect businesses seeking capital with relevant private funding partners.',
  },
  {
    cat: 'Funding Solutions',
    q: 'What types of funding solutions does Nakadh facilitate?',
    a: 'Nakadh focuses on bridge funding, working capital solutions and structured debt arrangements based on individual business requirements.',
  },
  {
    cat: 'Capital Partners',
    q: 'Does Nakadh provide direct loans?',
    a: 'Nakadh operates as a capital facilitation platform, connecting businesses with private funding partners and relevant financial institutions. Funding is subject to partner assessment, eligibility and approval.',
  },
  {
    cat: 'Business Eligibility',
    q: 'Who can approach Nakadh?',
    a: 'Businesses with immediate liquidity requirements, working capital gaps, expansion requirements, debt restructuring needs or other structured funding requirements can contact our team.',
  },
  {
    cat: 'Funding Solutions',
    q: 'Can Nakadh help with urgent funding requirements?',
    a: 'Nakadh works with businesses facing time-sensitive funding needs and explores suitable capital arrangements based on the requirement and available funding opportunities.',
  },
  {
    cat: 'Process and Documentation',
    q: 'What information is required to discuss a funding requirement?',
    a: 'Businesses may be asked to provide details about their organisation, funding requirement, purpose, financial position and relevant supporting documentation.',
  },
  {
    cat: 'Business Eligibility',
    q: 'Does Nakadh support businesses across different industries?',
    a: 'Yes. Nakadh follows a sector-agnostic approach and works to understand the capital requirements of businesses across diverse industries.',
  },
  {
    cat: 'Process and Documentation',
    q: 'How does the funding process work?',
    a: 'The process generally begins with understanding the business requirement, assessing the funding need, exploring a suitable structure and facilitating connections with relevant funding partners.',
  },
  {
    cat: 'General Questions',
    q: 'Is funding guaranteed?',
    a: 'No. Funding is subject to due diligence, eligibility, documentation, funding partner assessment and final approval.',
  },
  {
    cat: 'General Questions',
    q: 'How can I contact Nakadh?',
    a: 'You can submit an enquiry through the Get in Touch form on our website. Our team can then review your requirement and connect with you regarding the next steps.',
  },
];

export const HOME_FAQ_IDX = [0, 1, 2, 3, 8];

export const LEGAL_PAGES = {
  privacy: {
    title: 'Privacy Policy',
    sub: 'How Nakadh collects, uses, and safeguards client and enquiry information.',
    sections: [
      { title: 'Information We Collect', text: 'We may collect information voluntarily submitted through our enquiry forms, including name, email address, telephone number, business information and details of a funding requirement.' },
      { title: 'How Information May Be Used', text: 'Submitted information may be used to understand an enquiry, communicate regarding next steps, assess potential suitability and facilitate relevant introductions, subject to applicable requirements.' },
      { title: 'Data Sharing with Funding Partners', text: 'Information should only be shared with relevant service providers or funding partners where appropriate and subject to consent, confidentiality and applicable law.' },
      { title: 'Data Security and Retention', text: 'Reasonable administrative and technical safeguards are maintained. Retention periods and deletion procedures are confirmed in accordance with industry best practice.' },
      { title: 'Your Choices and Contact', text: 'Users may request access, correction or deletion of personal information by contacting the official privacy contact.' },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    sub: 'Editable terms governing use of the Nakadh website and enquiry experience.',
    sections: [
      { title: 'Website Use', text: 'This website provides general information about Nakadh and its capital facilitation services. Content is not financial, legal, tax or investment advice.' },
      { title: 'Nature of Services', text: 'Nakadh operates as a capital facilitation platform, connecting prospective commercial borrowers with established funding partners.' },
      { title: 'No Offer or Guarantee of Funding', text: 'Information on this website does not constitute an offer, sanction, approval or commitment to provide funding. Submitting an enquiry does not guarantee approval, interest rates or terms.' },
      { title: 'Intellectual Property', text: 'Website content, branding and visual material may not be reproduced without appropriate permission, except where permitted by law.' },
      { title: 'Limitation of Liability & Changes', text: 'Nakadh does not accept liability for independent decisions made by funding partners or third-party institutions.' },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    sub: 'Important information about Nakadh’s role as a capital facilitation platform.',
    sections: [
      { title: 'Capital Facilitation Only', text: 'Nakadh is a capital facilitation platform. Nakadh is not represented on this website as a bank, non-banking financial company (NBFC) or direct lender.' },
      { title: 'Subject to Partner Approval', text: 'All funding arrangements are subject to due diligence, eligibility, documentation, funding partner assessment and final approval.' },
      { title: 'No Guarantee of Funding or Terms', text: 'Funding, interest rates, capital structures and disbursement timelines are strictly subject to third-party lender underwriting.' },
      { title: 'General Information & Verification', text: 'Statistics, contact information and legal wording are subject to business verification before formal engagement.' },
    ],
  },
};

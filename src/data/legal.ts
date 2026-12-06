// Terms & Conditions and Privacy Policy.
// CLIENT COPY, verbatim from the current site (r5global.co.uk/terms-conditions/
// and /privacy-policy/, "Last updated: December 2025"), copied 6 Dec 2026.
// (Terms only — the Privacy Policy below now comes from the client's new docx.)
//
// Blocks: a heading, then paragraphs and/or a list. A list item written as
// "Term: text" shows the term in bold.

export type LegalBlock = { heading: string; id?: string; paragraphs?: string[]; list?: string[]; after?: string[]; /** show the cookie table + settings link */ cookies?: boolean };
export type LegalPage = { title: string; updated: string; intro: string[]; blocks: LegalBlock[] };

const opening =
  'By instructing R5 Global to proceed with any case or service, you agree to the following terms. These terms protect both you, the client, and R5 Global.';

const retentionStaff =
  'Staff and Contractors: Personal data of security officers, sole traders, and other personnel (including onboarding documents, identification, shift records, and any data related to security operations) will be retained for the duration of their engagement and any legally required period, even if they work on an ad hoc, rolling, or cover basis. Once the engagement ends, we will delete all personal data within 30 days, unless a longer retention period is required by law.';

export const terms: LegalPage = {
  title: 'Terms & Conditions',
  updated: 'December 2025',
  intro: [opening],
  blocks: [
    {
      heading: 'Service Limitations & Disclaimers',
      paragraphs: [
        'R5 Global provides services on an “as-is” basis. We make no warranties regarding the accuracy, completeness, or suitability of the information provided. We are not liable for any direct, indirect, or consequential damages arising from the use of our services.',
      ],
    },
    {
      heading: 'Scope of Services',
      paragraphs: ['R5 Global provides services including, but not limited to:'],
      list: [
        'Tracing',
        'Process Serving',
        'Investigations and Consultancy Work',
        'Security Services, including on-site security, mobile patrols, asset protection, event security, and manned guarding',
      ],
    },
    {
      heading: 'Service Delivery & Timelines',
      paragraphs: [
        'Start dates for services will be agreed upon.',
        'We aim to complete services promptly; delays due to circumstances beyond our control (weather, traffic, regulatory restrictions, etc.) do not entitle clients to refunds.',
      ],
    },
    {
      heading: 'Refunds & Retraces',
      paragraphs: ['Retraces or refunds for tracing services will be provided at our discretion if information is incorrect.'],
    },
    {
      heading: 'Payment Terms',
      paragraphs: [
        'Fees must be paid in full before investigations, consultancy work, final reports, or security services are provided.',
        'Payments accepted via credit card, debit card, bank transfer, or cheque.',
        'Late payments may incur interest and additional legal costs.',
        'No investigations, consultancy work, final reports, or security services will be delivered until full payment is received.',
      ],
    },
    {
      heading: 'Cancellation Policy',
      paragraphs: [
        'Confirmed services generally cannot be cancelled.',
        'A £100 cancellation fee applies for traces after instructions.',
        'For security services, investigations, consultancy work, or final reports, cancellations after operative or assignment confirmation incur full fees.',
      ],
    },
    {
      heading: 'Liability Limitation',
      paragraphs: [
        'Our liability is limited to the cost of the service provided.',
        'We are not liable for indirect, consequential, or punitive damages, including loss of profits or business.',
      ],
    },
    {
      heading: 'Legal Compliance',
      paragraphs: [
        'Clients are responsible for complying with applicable laws, regulations, and taxes.',
        'Clients agree to indemnify R5 Global against legal claims arising from their use of our services.',
      ],
    },
    {
      heading: 'Complaint Handling',
      paragraphs: [
        'Complaints must be submitted in writing within 7 days of the issue.',
        'Complaints made publicly before investigation may forfeit refund/retrace rights.',
      ],
    },
    {
      heading: 'Privacy & Data Protection',
      list: [
        'Clients: Personal data and reports are retained for up to 30 days from delivery. After this, data is securely deleted unless legally required.',
        retentionStaff,
      ],
      after: ['Data is used only to provide services, communicate, or comply with the law.'],
    },
    {
      heading: 'Jurisdiction',
      paragraphs: ['This agreement is governed by English law. Any disputes are subject to the exclusive jurisdiction of English courts.'],
    },
  ],
};

// Privacy Policy: CLIENT COPY, verbatim from "R5 Global Privacy Statement.docx"
// (sent by the client, Dec 2026). Replaces the old site's December 2025 policy.
// The cookie table under section 10 (`cookies: true`) is OURS: section 10 points
// to "cookie information and consent controls", and this is them.
export const privacy: LegalPage = {
  title: 'Privacy Policy',
  updated: 'December 2026',
  intro: [],
  blocks: [
    {
      heading: '1. Introduction',
      paragraphs: [
        'R5 Global is committed to protecting personal information and respecting individual privacy.',
        'This Privacy Policy explains how we collect, use, store and protect personal information in connection with our website, security services, investigations, tracing, process serving and consultancy activities.',
        'We process personal information in accordance with applicable UK data protection legislation, including the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018, as amended.',
      ],
    },
    {
      heading: '2. Information We Collect',
      paragraphs: ['Depending on the nature of our relationship with you and the services provided, we may collect and process:'],
      list: [
        'Names and contact information.',
        'Business and professional information.',
        'Information relating to enquiries and service instructions.',
        'Contractual and financial information.',
        'Information relevant to security operations and investigations.',
        'Website usage and technical information, including IP addresses and browser information.',
      ],
      after: [
        'Information may be obtained directly from individuals, clients, authorised third parties, publicly available sources and other lawful sources.',
        'Where necessary and legally permitted, we may process special category data or information relating to criminal offences, subject to applicable legal requirements and safeguards.',
      ],
    },
    {
      heading: '3. How We Use Personal Information',
      paragraphs: ['We may process personal information for the following purposes:'],
      list: [
        'Providing and managing our services.',
        'Responding to enquiries and communicating with clients.',
        'Conducting lawful security and investigative activities.',
        'Managing contractual and business relationships.',
        'Maintaining safety and security.',
        'Complying with legal and regulatory obligations.',
        'Preventing fraud and protecting legal rights.',
        'Improving our website and services.',
        'Providing relevant marketing communications where legally permitted.',
      ],
    },
    {
      heading: '4. Lawful Basis for Processing',
      paragraphs: ['We process personal information where an appropriate lawful basis applies, including:'],
      list: [
        'Performance of a contract or steps taken before entering into a contract.',
        'Compliance with legal obligations.',
        'Legitimate business interests, where these are not overridden by individual rights and freedoms.',
        'Consent, where required.',
        'Protection of vital interests, where applicable.',
      ],
      after: [
        'Our legitimate interests may include delivering professional services, maintaining security, preventing fraud, managing business relationships and establishing or defending legal claims.',
        'Where consent is relied upon, individuals may withdraw their consent at any time.',
      ],
    },
    {
      heading: '5. Sharing Personal Information',
      paragraphs: ['Personal information may be shared where necessary and lawful with:'],
      list: [
        'Clients and authorised representatives.',
        'Employees, contractors and professional service providers.',
        'Legal advisers, insurers and regulatory bodies.',
        'Law enforcement agencies and relevant authorities.',
        'Technology and business support providers.',
        'Relevant parties in connection with a business sale or restructuring.',
      ],
      after: [
        'We take appropriate steps to ensure personal information is handled securely and in accordance with applicable data protection requirements.',
        'We do not sell personal information.',
      ],
    },
    {
      heading: '6. Data Retention',
      paragraphs: [
        'Personal information is retained only for as long as necessary to fulfil the purposes for which it was collected.',
        'Retention periods are determined by the nature of the information, the services provided and applicable legal, regulatory, contractual, insurance and operational requirements.',
        'Information is securely deleted or anonymised when it is no longer required.',
      ],
    },
    {
      heading: '7. Data Security',
      paragraphs: [
        'We implement appropriate technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss or misuse.',
        'Access to personal information is restricted to authorised individuals where necessary for legitimate business and operational purposes.',
      ],
    },
    {
      heading: '8. International Data Transfers',
      paragraphs: [
        'Where personal information is transferred outside the United Kingdom, we ensure that appropriate safeguards are in place in accordance with applicable UK data protection legislation.',
        'These may include recognised adequacy regulations, approved contractual safeguards or other legally permitted transfer mechanisms.',
      ],
    },
    {
      heading: '9. Your Data Protection Rights',
      paragraphs: ['Subject to applicable legal conditions and exemptions, individuals may have the right to:'],
      list: [
        'Access their personal information.',
        'Request correction of inaccurate information.',
        'Request deletion of personal information.',
        'Request restriction of processing.',
        'Object to certain processing activities.',
        'Request data portability.',
        'Withdraw consent where processing is based on consent.',
        'Object to direct marketing.',
      ],
      after: ['Requests may be submitted using the contact details provided below.'],
    },
    {
      heading: '10. Cookies and Website Usage',
      id: 'cookies',
      paragraphs: [
        'Our website may use cookies and similar technologies to support website functionality, analyse usage and improve user experience.',
        'Where legally required, consent will be obtained before non-essential cookies or similar technologies are used.',
        'Further information about the cookies used on our website and available preferences is provided through our cookie information and consent controls, where applicable.',
      ],
      cookies: true,
    },
    {
      heading: '11. Third-Party Websites',
      paragraphs: ['Our website may contain links to external websites. R5 Global is not responsible for the privacy practices of independent third-party websites.'],
    },
    {
      heading: '12. Changes to This Privacy Policy',
      paragraphs: [
        'We may update this Privacy Policy periodically to reflect changes in our services, business practices or legal requirements.',
        'The latest version will be available on our website.',
      ],
    },
    {
      heading: '13. Contact',
      paragraphs: [
        'For enquiries regarding this Privacy Policy or the processing of personal information, please contact info@r5global.co.uk.',
        'You also have the right to lodge a complaint with the Information Commissioner\'s Office (www.ico.org.uk).',
      ],
    },
  ],
};

// OURS (not client copy) — added for the cookie banner. CLIENT TO APPROVE.
export const cookieTable = [
  { name: 'r5-cookie-consent', purpose: 'Remembers whether you accepted or rejected analytics cookies. Stored in your browser, not sent to us.', lasts: '12 months' },
  { name: '_ga', purpose: 'Google Analytics: tells visits apart. Only set if you accept.', lasts: '2 years' },
  { name: '_ga_*', purpose: 'Google Analytics: keeps track of a visit. Only set if you accept.', lasts: '2 years' },
];

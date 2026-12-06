// Terms & Conditions and Privacy Policy.
// CLIENT COPY, verbatim from the current site (r5global.co.uk/terms-conditions/
// and /privacy-policy/, "Last updated: December 2025"), copied 6 Dec 2026.
// Only exception: the "Cookies on this website" section at the end of the
// privacy policy is OURS. It describes the new cookie banner and Google
// Analytics, which the old policy didn't cover. CLIENT TO APPROVE.
//
// Blocks: a heading, then paragraphs and/or a list. A list item written as
// "Term: text" shows the term in bold.

export type LegalBlock = { heading: string; paragraphs?: string[]; list?: string[]; after?: string[] };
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

export const privacy: LegalPage = {
  title: 'Privacy Policy',
  updated: 'December 2025',
  intro: [
    opening,
    'R5 Global is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our website and services.',
  ],
  blocks: [
    {
      heading: 'Definitions',
      list: [
        'Company: R5 Global, London',
        'Service: Our website and the services provided through it',
        'Personal Data: Any information that identifies or can identify you, such as your name, email, or phone number',
        'Usage Data: Automatically collected information, including your IP address, browser type, and pages visited',
        'Cookies: Small files stored on your device to enhance your experience',
      ],
    },
    {
      heading: 'Information We Collect',
      list: [
        'Personal Data: Name, email, phone number',
        'Usage Data: IP address, browser type, pages visited',
        'Cookies & Tracking: Used to improve your experience; you can manage cookies via your browser settings',
      ],
    },
    {
      heading: 'How We Use Your Data',
      list: [
        'Provide, manage, and improve our services',
        'Communicate with clients regarding cases, accounts, or requests',
        'Offer updates, promotions, and relevant offers (unless you opt-out)',
        'Analyse service usage to improve our website and operations',
      ],
    },
    {
      heading: 'Data Sharing',
      list: [
        'Service Providers: Third-party companies assisting in providing our services',
        'Business Transfers: In the event of a merger, sale, or reorganisation',
        'Legal Requirements: To comply with laws or protect our rights',
      ],
      after: ['We do not sell your personal information to third parties for marketing purposes without consent.'],
    },
    {
      heading: 'Data Retention',
      list: [
        'Clients: All personal data and reports are retained for up to 30 days from delivery. After this, data is securely deleted unless retention is legally required.',
        retentionStaff,
      ],
    },
    {
      heading: 'Data Security',
      paragraphs: ['We use commercially reasonable measures to protect your data. However, no system is completely secure, and we cannot guarantee absolute security.'],
    },
    {
      heading: 'Data Transfer',
      paragraphs: ['Your personal data may be transferred to locations outside your jurisdiction. Adequate protections are in place to safeguard your information.'],
    },
    {
      heading: 'Children’s Privacy',
      paragraphs: ['We do not knowingly collect data from children under 13. If discovered, we will delete it promptly.'],
    },
    {
      heading: 'External Links',
      paragraphs: ['Our site may contain links to third-party websites. We are not responsible for their privacy practices.'],
    },
    {
      heading: 'Changes to This Policy',
      paragraphs: ['We may update this Privacy Policy. Any changes will be communicated via email or a prominent notice on our website.'],
    },
    {
      heading: 'Contact',
      paragraphs: ['For questions about this policy, contact us at:'],
      list: ['Email: info@r5global.co.uk'],
    },
  ],
};

// OURS (not client copy) — added for the cookie banner. CLIENT TO APPROVE.
export const cookieTable = [
  { name: 'r5-cookie-consent', purpose: 'Remembers whether you accepted or rejected analytics cookies. Stored in your browser, not sent to us.', lasts: '12 months' },
  { name: '_ga', purpose: 'Google Analytics: tells visits apart. Only set if you accept.', lasts: '2 years' },
  { name: '_ga_*', purpose: 'Google Analytics: keeps track of a visit. Only set if you accept.', lasts: '2 years' },
];

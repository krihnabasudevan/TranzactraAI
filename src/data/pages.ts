import {
  Landmark,
  Rocket,
  Store,
  HandCoins,
  Building2,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export const partnerGateways = [
  {
    name: "Razorpay",
    logo: "/gateways/razorpay.png",
    desc: "India's leading payment gateway with UPI, cards, net banking and wallets.",
    features: [
      "UPI payments",
      "50+ net banking",
      "All wallets",
      "Indian market",
    ],
  },
  {
    name: "Stripe",
    logo: "/gateways/stripe.png",
    desc: "Global card payments with 135+ currencies, 3D Secure and tokenisation.",
    features: [
      "135+ currencies",
      "3D Secure 2.0",
      "Card tokenisation",
      "Global reach",
    ],
  },
  {
    name: "PayU",
    logo: "/gateways/payu.png",
    desc: "Fast-growing gateway with a strong presence in emerging markets.",
    features: [
      "Emerging markets",
      "EMI options",
      "BNPL support",
      "Multi-currency",
    ],
  },
  {
    name: "Cashfree",
    logo: "/gateways/cashfree.png",
    desc: "High-success-rate gateway with instant payouts and bulk disbursements.",
    features: [
      "High success rate",
      "Instant payouts",
      "Bulk disbursals",
      "UPI Autopay",
    ],
  },
  {
    name: "PhonePe",
    logo: "/gateways/phonepe.png",
    desc: "India's largest UPI wallet and payment platform with deep merchant reach.",
    features: ["UPI-first", "Wallet payments", "QR & intent", "Merchant tools"],
  },
  {
    name: "Paytm",
    logo: "/gateways/paytm.png",
    desc: "Wallet, UPI and payments bank with wide merchant adoption.",
    features: ["Wallet + UPI", "Postpaid", "QR & intent", "Payments bank"],
  },
  {
    name: "Easebuzz",
    logo: "/gateways/easebuzz.png",
    desc: "India-focused gateway with strong SMB and startup onboarding.",
    features: [
      "Fast onboarding",
      "UPI & cards",
      "Payment links",
      "SMB friendly",
    ],
  },
  {
    name: "PayPal",
    logo: "/gateways/paypal.png",
    desc: "Global cross-border payments and international wallet acceptance.",
    features: [
      "Cross-border",
      "International cards",
      "Buyer protection",
      "200+ markets",
    ],
  },
  {
    name: "Google Pay",
    logo: "/gateways/gpay.png",
    desc: "UPI-based peer-to-peer and merchant payments across India.",
    features: [
      "UPI intent",
      "QR payments",
      "Instant settlement",
      "Wide coverage",
    ],
  },
  {
    name: "Airpay",
    logo: "/gateways/airpay.png",
    desc: "Omnichannel payment gateway with strong merchant tooling.",
    features: [
      "Omnichannel",
      "UPI & cards",
      "Collections",
      "Merchant dashboard",
    ],
  },
  {
    name: "SabPaisa",
    logo: "/gateways/sabpaisa.png",
    desc: "Multi-bank payment gateway with a focus on institutional payments.",
    features: ["Multi-bank", "UPI & cards", "NEFT/RTGS", "Institutional"],
  },
  {
    name: "Adyen",
    logo: "/gateways/adyen.png",
    desc: "Global payment platform supporting unified online, in-store, and marketplace payments.",
    features: [
      "Global Payments",
      "UPI & Cards",
      "Multi-currency",
      "Fraud Prevention",
    ],
  },
];

export type Solution = {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  subtitle: string;
  challenges: { title: string; desc: string }[];
  outcomes: string[];
  products: string[];
  stats: { value: string; label: string }[];
  steps: { title: string; desc: string }[];
  deliveryNote: string;
  faqs: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "banks",
    title: "For Banks",
    icon: Landmark,
    short:
      "Connect regional payment providers, card networks and bank rails without replacing core systems.",
    subtitle:
      "A provider-neutral orchestration model for banks operating across markets and payment networks.",
    challenges: [
      {
        title: "Legacy switches",
        desc: "Slow change cycles block new payment products.",
      },
      {
        title: "Regulatory load",
        desc: "Requirements differ across regulators, payment networks and jurisdictions.",
      },
      {
        title: "Merchant demand",
        desc: "Merchants need clear settlement terms and modern tooling.",
      },
    ],
    outcomes: [
      "Connect regional rails through provider adapters",
      "Apply market and method-aware routing policies",
      "Reconcile provider settlement records",
      "Map compliance obligations by jurisdiction",
    ],
    stats: [
      { value: "Market-specific", label: "Payment methods" },
      { value: "Provider-led", label: "Connectivity" },
      { value: "Multi-currency", label: "Transaction context" },
      { value: "Configurable", label: "Routing policy" },
    ],
    steps: [
      {
        title: "Discovery",
        desc: "Map existing switches, core banking interfaces and compliance requirements.",
      },
      {
        title: "Integration",
        desc: "Implement and validate each provider adapter against its API and operational contract.",
      },
      {
        title: "Certification",
        desc: "Complete local acquiring, network and regulatory requirements for each launch market.",
      },
      {
        title: "Go live",
        desc: "Enable only verified providers, methods, currencies and settlement flows after implementation.",
      },
    ],
    deliveryNote:
      "UPI, BBPS and other local rails remain market-specific options and require compatible, certified provider integrations.",
    faqs: [
      {
        q: "Do we need to replace our core banking system?",
        a: "The target architecture is designed to integrate through provider and banking interfaces; no integration is implemented in this repository.",
      },
      {
        q: "Can UPI be included?",
        a: "UPI can be considered for India when an appropriate provider and required certifications are in place.",
      },
      {
        q: "Can regional requirements be supported?",
        a: "They must be assessed and implemented for each market, provider and deployment.",
      },
    ],
    products: ["payment-orchestration", "connected-banking", "soundbox"],
  },
  {
    slug: "fintechs",
    title: "For Fintechs",
    icon: Rocket,
    short:
      "Coordinate payment acceptance, payouts and verification around configured provider connections.",
    subtitle:
      "A single orchestration model can normalize provider differences while preserving market-specific behavior.",
    challenges: [
      {
        title: "Provider sprawl",
        desc: "Every new feature means a new vendor contract.",
      },
      {
        title: "Downtime risk",
        desc: "Single-acquirer setups fail at peak traffic.",
      },
      { title: "Onboarding friction", desc: "Slow KYC kills conversion." },
    ],
    outcomes: [
      "Policy-based routing across enabled providers",
      "Country- and currency-aware payment intents",
      "Provider-supported local payout methods",
      "Risk checks and auditable transaction events",
    ],
    stats: [
      { value: "Multi-provider", label: "Routing scope" },
      { value: "Market-aware", label: "Method selection" },
      { value: "ISO 4217", label: "Currency context" },
      { value: "Configurable", label: "Risk policies" },
    ],
    steps: [
      {
        title: "Scope",
        desc: "Confirm markets, provider availability, currencies and payment methods.",
      },
      {
        title: "Build",
        desc: "Implement server-side provider adapters and lifecycle mapping.",
      },
      {
        title: "Validate",
        desc: "Test provider states, idempotency, risk decisions and reconciliation.",
      },
      {
        title: "Scale",
        desc: "Add providers and methods without touching your code.",
      },
    ],
    deliveryNote:
      "Provider adapters, routing policies, API contracts and sandbox services are not included in this frontend repository.",
    faqs: [
      {
        q: "How long does integration take?",
        a: "It depends on provider onboarding, certification, implementation and testing.",
      },
      {
        q: "Can we bring our own acquirers?",
        a: "The target model supports adapter-based integration; no acquirer connector is implemented here.",
      },
      {
        q: "Do you support webhooks?",
        a: "Webhook contracts, signing and delivery retries require a backend service not present in this repository.",
      },
    ],
    products: [
      "payment-orchestration",
      "verification-suite",
      "connected-banking",
    ],
  },
  {
    slug: "merchants",
    title: "For Merchants",
    icon: Store,
    short:
      "Orchestrate cards, digital wallets, bank payments and regional methods for online and in-store commerce.",
    subtitle:
      "Give merchants a market-aware payment experience using only methods enabled by their connected providers.",
    challenges: [
      {
        title: "Payment fraud",
        desc: "Fake screenshots and failed confirmations cost money.",
      },
      {
        title: "Many devices",
        desc: "Separate machines for cards, QR and billing.",
      },
      {
        title: "Slow settlement",
        desc: "Cash flow suffers while waiting for funds.",
      },
    ],
    outcomes: [
      "Display only provider-supported payment methods",
      "Normalize checkout and in-store provider responses",
      "Show provider-defined settlement timing and currency",
      "Retain regional methods such as UPI where configured",
    ],
    stats: [
      { value: "Market-specific", label: "Method availability" },
      { value: "Provider-defined", label: "Settlement terms" },
      { value: "Multi-channel", label: "Checkout context" },
      { value: "Regional", label: "APM support" },
    ],
    steps: [
      {
        title: "Onboarding design",
        desc: "Define merchant identity checks and onboarding requirements for the jurisdiction.",
      },
      {
        title: "Configure providers",
        desc: "Implement and verify providers that serve the merchant's region.",
      },
      {
        title: "Offer methods",
        desc: "Present cards, bank payments, wallets or regional methods supported by those providers.",
      },
      {
        title: "Reconcile",
        desc: "Track provider status, settlement currency and exceptions through connected systems.",
      },
    ],
    deliveryNote:
      "Soundbox and UPI are region-specific offerings; device hardware, local payment rails and provider connections require separate implementation.",
    faqs: [
      {
        q: "Are Soundbox and UPI available globally?",
        a: "No. They are regional options, and any deployment requires compatible hardware and provider integrations.",
      },
      {
        q: "Which payment methods are available?",
        a: "Methods vary by merchant country and enabled provider.",
      },
      {
        q: "How fast is settlement?",
        a: "Settlement timing and currency are provider- and contract-dependent.",
      },
    ],
    products: ["soundbox", "pos", "payment-orchestration"],
  },
  {
    slug: "nbfcs",
    title: "For NBFCs",
    icon: HandCoins,
    short:
      "Coordinate lending payments with market-specific identity and banking providers.",
    subtitle:
      "Connect onboarding, payment, disbursement and collection services where local providers and regulations allow.",
    challenges: [
      { title: "Manual KYC", desc: "Paper-based checks slow down approvals." },
      {
        title: "Agreement delays",
        desc: "Physical stamping and signatures take days.",
      },
      { title: "Collections", desc: "Mandate failures and manual follow-ups." },
    ],
    outcomes: [
      "Use approved local identity-verification providers",
      "Apply jurisdiction-appropriate signature workflows",
      "Route disbursements through enabled payout providers",
      "Reconcile collections and payment events",
    ],
    stats: [
      { value: "Jurisdiction-specific", label: "Identity checks" },
      { value: "Provider-dependent", label: "Disbursements" },
      { value: "Market-specific", label: "Repayment rails" },
      { value: "Backend required", label: "Risk decisions" },
    ],
    steps: [
      {
        title: "Verify",
        desc: "Select identity checks permitted in the customer's jurisdiction.",
      },
      {
        title: "Agree",
        desc: "Use locally valid electronic-signature providers and contract controls.",
      },
      {
        title: "Disburse",
        desc: "Use a connected payout provider and its supported local bank rails.",
      },
      {
        title: "Collect",
        desc: "Configure permitted local payment methods and mandate providers.",
      },
    ],
    deliveryNote:
      "Identity checks, lending rules, signatures and repayment mandates vary by country and are not implemented in this frontend.",
    faqs: [
      {
        q: "Are identity workflows compliant in every market?",
        a: "Compliance must be reviewed against local rules and the selected verification provider.",
      },
      {
        q: "Are e-signatures supported globally?",
        a: "Signature validity and stamping requirements vary by jurisdiction and need local provider integrations.",
      },
      {
        q: "Can collections be automated?",
        a: "This requires connected payment providers, a backend workflow and market-specific authorization.",
      },
    ],
    products: ["video-kyc", "digital-contracts", "connected-banking"],
  },
  {
    slug: "enterprises",
    title: "For Enterprises",
    icon: Building2,
    short:
      "Coordinate treasury, payouts, escrow and reconciliation across connected providers.",
    subtitle:
      "Model accounts, currencies, approvals and provider settlement data across regional banking services.",
    challenges: [
      {
        title: "Scattered banking",
        desc: "Dozens of portals and manual statements.",
      },
      {
        title: "Payout errors",
        desc: "Bulk uploads without proper approvals.",
      },
      {
        title: "Trust in deals",
        desc: "High-value transactions need neutral holding.",
      },
    ],
    outcomes: [
      "Normalize provider account and statement data",
      "Apply role-based payout approvals",
      "Use local settlement currencies and cutoffs",
      "Reconcile provider reports with an auditable ledger",
    ],
    stats: [
      { value: "Provider-defined", label: "Bank coverage" },
      { value: "Multi-currency", label: "Settlement model" },
      { value: "Configurable", label: "Approval rules" },
      { value: "Backend required", label: "Audit ledger" },
    ],
    steps: [
      {
        title: "Connect",
        desc: "Implement secure connections to supported banking providers.",
      },
      {
        title: "Configure",
        desc: "Define approval rules, roles and payout limits in a backend service.",
      },
      {
        title: "Automate",
        desc: "Build payout, escrow and reconciliation workflows where legally supported.",
      },
      {
        title: "Report",
        desc: "Build dashboards and exportable audit reports from verified transaction data.",
      },
    ],
    deliveryNote:
      "Account access, payouts, escrow and reconciliation depend on connected financial institutions and jurisdiction-specific legal arrangements.",
    faqs: [
      {
        q: "Which banks are supported?",
        a: "Coverage depends on separately implemented banking or payout providers in each market.",
      },
      {
        q: "Can we integrate with our ERP?",
        a: "ERP integrations require their own adapters; none are included in this repository.",
      },
      {
        q: "How are payouts approved?",
        a: "A production backend must enforce authorization, limits, idempotency and audit history.",
      },
    ],
    products: ["connected-banking", "escrow", "digital-contracts"],
  },
  {
    slug: "education",
    title: "For Education",
    icon: GraduationCap,
    short:
      "Coordinate tuition collection across local and cross-border payment providers.",
    subtitle:
      "Support domestic and international payer journeys with explicit currencies, provider coverage and settlement rules.",
    challenges: [
      {
        title: "Fee follow-ups",
        desc: "Manual reminders and missed deadlines.",
      },
      {
        title: "International students",
        desc: "Complex cross-border collections and FX.",
      },
      {
        title: "Reconciliation",
        desc: "Matching payments to students by hand.",
      },
    ],
    outcomes: [
      "Use local payment methods where configured",
      "Track transaction, presentment and settlement currencies",
      "Reconcile provider records to student invoices",
      "Apply payment plans only through supported providers",
    ],
    stats: [
      { value: "Provider-defined", label: "Currencies and corridors" },
      { value: "Market-specific", label: "Payment methods" },
      { value: "Configurable", label: "Reconciliation rules" },
      { value: "Provider-dependent", label: "Payment plans" },
    ],
    steps: [
      {
        title: "Set up",
        desc: "Define student records, fee structures and data-protection requirements.",
      },
      {
        title: "Notify",
        desc: "Connect and test notification providers for the target markets.",
      },
      {
        title: "Collect",
        desc: "Offer enabled local methods and cross-border providers for the payer's market.",
      },
      {
        title: "Reconcile",
        desc: "Match provider references to invoices using a configured backend ledger.",
      },
    ],
    deliveryNote:
      "International payment acceptance and FX depend on provider contracts, supported corridors and settlement arrangements.",
    faqs: [
      {
        q: "Can international students pay fees?",
        a: "Only where a connected provider supports the payer's market, currency and settlement corridor.",
      },
      {
        q: "Do you support instalments?",
        a: "Instalments require a payment provider or lender that offers them in the relevant market.",
      },
      {
        q: "Are receipts generated automatically?",
        a: "Receipt generation and delivery require a connected transaction and notification service.",
      },
    ],
    products: ["cross-border-payments", "payment-orchestration", "pos"],
  },
];

export const getSolution = (s?: string) => solutions.find((x) => x.slug === s);

export type InfoItem = {
  title: string;
  desc: string;
  badge?: string;
  meta?: string;
};
export type InfoPage = {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: {
    heading: string;
    body?: string;
    items?: InfoItem[];
    list?: string[];
  }[];
  cta?: { label: string; to: string };
};

export const companyPages: Record<string, InfoPage> = {
  careers: {
    eyebrow: "Careers",
    title: "Careers at TranzactraAI",
    subtitle: "This site does not publish or maintain verified job openings.",
    sections: [
      {
        heading: "Open roles",
        body: "No active vacancies are listed here. Confirm any recruitment opportunity directly through an independently verified company contact.",
      },
    ],
  },
  blog: {
    eyebrow: "Editorial",
    title: "Topics for the payments frontier",
    subtitle:
      "Editorial themes for future engineering and product content; no articles are published in this frontend.",
    sections: [
      {
        heading: "Planned topics",
        items: [
          {
            title: "Designing a multi-provider payment lifecycle",
            desc: "Normalize payment states without losing provider-specific references.",
            meta: "Engineering",
            badge: "Architecture",
          },
          {
            title: "Handling currencies in global transaction reporting",
            desc: "Keep transaction, presentment and settlement currencies distinct.",
            meta: "Engineering",
            badge: "Payments",
          },
          {
            title: "Building safe retries for payment APIs",
            desc: "Use idempotency and provider state to avoid duplicate transactions.",
            meta: "Engineering",
            badge: "Reliability",
          },
          {
            title: "Rule-based risk decisions before routing",
            desc: "Version rules, record reason codes and keep review paths auditable.",
            meta: "Engineering",
            badge: "Risk",
          },
          {
            title: "Regional payment methods and provider coverage",
            desc: "Treat local methods as provider- and market-specific capabilities.",
            meta: "Product",
            badge: "Payments",
          },
          {
            title: "UPI as one regional payment method",
            desc: "Model India-specific methods without hardcoding them into global flows.",
            meta: "Product",
            badge: "Regional payments",
          },
        ],
      },
    ],
  },
  press: {
    eyebrow: "Press",
    title: "TranzactraAI in the news",
    subtitle: "For press enquiries, contact press@tranzactra.ai.",
    sections: [
      {
        heading: "Media enquiries",
        body: "No press announcements or provider partnerships are listed in this frontend.",
      },
      {
        heading: "Media kit",
        body: "Logos, product screenshots and leadership materials should be published here only after they are verified.",
      },
    ],
    cta: { label: "Contact press team", to: "/contact" },
  },
  partners: {
    eyebrow: "Partners",
    title: "Several gateways, one integration",
    subtitle:
      "We've partnered with the leading payment gateways so you don't have to. Connect once and access them all.",
    sections: [
      {
        heading: "The gateways we orchestrate",
        body: "Each gateway brings unique strengths. Our smart routing engine picks the best one for each transaction.",
        items: partnerGateways.map((g) => ({
          title: g.name,
          desc: g.desc,
          meta: g.features.join(" · "),
          badge: g.logo,
        })),
      },
      {
        heading: "How it works",
        items: [
          {
            title: "Connect",
            desc: "Integrate with TranzactraAI using a single API call.",
            badge: "01",
          },
          {
            title: "Configure",
            desc: "Enable the gateways you want from the dashboard.",
            badge: "02",
          },
          {
            title: "Route",
            desc: "Our engine routes each payment to the best gateway.",
            badge: "03",
          },
          {
            title: "Receive",
            desc: "Get webhook notifications for every transaction.",
            badge: "04",
          },
          {
            title: "Monitor",
            desc: "Track transactions, payment status, and gateway performance in real time.",
            badge: "05",
          },
          {
            title: "Optimize",
            desc: "Improve payment success rates with smart routing and automated failover.",
            badge: "06",
          },
        ],
      },
    ],
    cta: { label: "Become a partner", to: "/contact" },
  },
};

export const resourcePages: Record<string, InfoPage> = {
  documentation: {
    eyebrow: "Documentation",
    title: "Guides for every integration",
    subtitle:
      "Reference topics for a future API and provider integration implementation; no live payment API is provided here.",
    sections: [
      {
        heading: "Getting started",
        items: [
          {
            title: "Payment intent",
            desc: "Define amount, ISO 4217 currency, merchant market and method in a documented API contract.",
          },
          {
            title: "Provider adapters",
            desc: "Implement authentication, capabilities and status mapping for each gateway.",
          },
          {
            title: "Risk decisions",
            desc: "Specify rule versions, outcomes, reason codes and review workflows.",
          },
          {
            title: "Retries and webhooks",
            desc: "Define idempotency, provider state handling, event signing and deduplication.",
          },
          {
            title: "Payins and payouts",
            desc: "Add local rails only when supported by a connected, approved provider.",
          },
          {
            title: "Settlement and reporting",
            desc: "Track fees, FX and settlement currency from verified provider records.",
          },
        ],
      },
    ],
    cta: { label: "Discuss integration requirements", to: "/contact" },
  },
  "api-reference": {
    eyebrow: "API Reference",
    title: "REST API reference",
    subtitle:
      "Illustrative endpoint inventory only. These API routes and response contracts are not implemented in this repository.",
    sections: [
      {
        heading: "Core endpoints",
        items: [
          {
            title: "POST /v1/payments",
            desc: "Illustrative payin intent; supported method and market require a provider adapter.",
            badge: "Target contract",
          },
          {
            title: "GET /v1/payments/:id",
            desc: "Illustrative transaction lookup; no transaction store or API exists here.",
            badge: "Target contract",
          },
          {
            title: "POST /v1/payouts",
            desc: "Illustrative payout intent; country-specific bank details must not be assumed.",
            badge: "Target contract",
          },
          {
            title: "POST /v1/refunds",
            desc: "Illustrative refund operation; provider state and original transaction must be validated.",
            badge: "Target contract",
          },
          {
            title: "POST /v1/risk/evaluate",
            desc: "Risk API is not implemented; a rule service, persistence and audit trail are required.",
            badge: "Not implemented",
          },
          {
            title: "POST /v1/settlements/reconcile",
            desc: "Settlement ingestion and multi-currency reconciliation are not implemented.",
            badge: "Not implemented",
          },
        ],
      },
    ],
    cta: { label: "Discuss API availability", to: "/contact" },
  },
  sandbox: {
    eyebrow: "Sandbox",
    title: "Sandbox implementation checklist",
    subtitle:
      "No sandbox, test credentials or mock payment flows are implemented in this project.",
    sections: [
      {
        heading: "What a production sandbox needs",
        list: [
          "Provider-approved test environments",
          "Market- and currency-aware test cases",
          "Simulated provider timeouts and uncertain states",
          "Webhook signing, replay and deduplication",
          "Risk-rule test fixtures and audit events",
        ],
      },
    ],
    cta: { label: "Discuss a sandbox implementation", to: "/contact" },
  },
  status: {
    eyebrow: "Status",
    title: "Status feed not connected",
    subtitle:
      "This frontend has no live service-status integration or uptime data.",
    sections: [
      {
        heading: "Services",
        items: [
          {
            title: "Payment API",
            desc: "No API service is included in this repository.",
            badge: "Unavailable",
          },
          {
            title: "Provider connections",
            desc: "No gateway or acquirer adapters are configured here.",
            badge: "Unavailable",
          },
          {
            title: "Risk Engine",
            desc: "No risk scoring or decision service is included.",
            badge: "Unavailable",
          },
          {
            title: "Settlement and reporting",
            desc: "No settlement feed, ledger or reporting store is included.",
            badge: "Unavailable",
          },
        ],
      },
    ],
  },
  security: {
    eyebrow: "Security",
    title: "Security at every layer",
    subtitle:
      "Security requirements vary by deployment, provider and jurisdiction; this frontend does not implement payment security controls.",
    sections: [
      {
        heading: "Production requirements",
        items: [
          {
            title: "Card-data scope",
            desc: "Use provider-hosted or tokenized flows and define PCI responsibilities.",
          },
          {
            title: "Credential handling",
            desc: "Store and rotate provider secrets in an access-controlled backend.",
          },
          {
            title: "Encryption",
            desc: "Define encryption, key management and transport requirements for each service.",
          },
          {
            title: "Audit trail",
            desc: "Persist payment, risk and operator decisions with traceable identifiers.",
          },
          {
            title: "Data residency",
            desc: "Select storage locations according to jurisdiction and provider contract.",
          },
          {
            title: "Monitoring",
            desc: "Connect operational telemetry and incident workflows before production.",
          },
        ],
      },
    ],
    cta: { label: "Report a vulnerability", to: "/contact" },
  },
  compliance: {
    eyebrow: "Compliance",
    title: "Regional compliance requirements",
    subtitle:
      "Licensing, payment-network rules, privacy, data residency and consumer protections vary by jurisdiction.",
    sections: [
      {
        heading: "Market review",
        list: [
          "Identify merchant and customer jurisdictions",
          "Confirm provider licensing and acquiring scope",
          "Map payment-network and method-specific rules",
          "Assess privacy, data retention and residency",
          "Review dispute, refund and settlement obligations",
          "Obtain local legal and compliance approval",
        ],
      },
    ],
    cta: { label: "Discuss regional requirements", to: "/contact" },
  },
};

export const legalPages: Record<string, InfoPage> = {
  privacy: {
    eyebrow: "Legal",
    title: "Privacy notice",
    subtitle:
      "Template content only. Obtain legal review and replace with the actual data practices before launch.",
    sections: [
      {
        heading: "Information submitted",
        body: "This frontend has no server-side form handler or payment processing. The contact form prepares a mailto message in the visitor's email application.",
      },
      {
        heading: "Service data",
        body: "No transaction, account, device or payment data store is implemented in this repository. Update this notice to reflect any future services and processors.",
      },
      {
        heading: "International transfers",
        body: "Data location, retention, transfer safeguards and data-subject rights must be documented for each deployed service and jurisdiction.",
      },
      {
        heading: "Contact",
        body: "Confirm the privacy contact address and response process before publishing this notice.",
      },
    ],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms of Service",
    subtitle:
      "Template content only. Obtain legal review before offering payment services.",
    sections: [
      {
        heading: "Acceptance",
        body: "Replace this template with terms that accurately describe the deployed TranzactraAI services and the relevant contracting entities.",
      },
      {
        heading: "Permitted use",
        body: "Requirements depend on payment methods, providers, merchants and the jurisdictions in which services operate.",
      },
      {
        heading: "Fees and settlement",
        body: "Document provider fees, FX, settlement currency and timing in the applicable commercial agreements.",
      },
      {
        heading: "Liability",
        body: "Define responsibilities with qualified counsel for each service, payment flow and market.",
      },
    ],
  },
  "rbi-compliance": {
    eyebrow: "Regional legal reference",
    title: "India-specific regulatory considerations",
    subtitle:
      "Reference checklist only; it does not establish licensing, approval or compliance by TranzactraAI.",
    sections: [
      {
        heading: "Regulatory framework",
        body: "India payment aggregation, gateway, KYC and data-localisation requirements may apply depending on the service and operating model. Obtain qualified local review.",
      },
      {
        heading: "UPI and local networks",
        body: "UPI and other India-specific methods require eligible providers, scheme participation and applicable approvals.",
      },
      {
        heading: "Operational contacts",
        body: "Publish grievance, nodal-officer and escalation details only after the responsible entity and process are verified.",
      },
    ],
    cta: { label: "Discuss regional requirements", to: "/contact" },
  },
};

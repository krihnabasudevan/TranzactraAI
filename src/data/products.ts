import {
  CreditCard, Speaker, Smartphone, Globe2, ShieldCheck, ScanFace, QrCode,
  Landmark, Lock, FileSignature, type LucideIcon,
} from "lucide-react";

export type Product = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  icon: LucideIcon;
  image: string;
  endpoint: string;
  faqs: { q: string; a: string }[];
  category: string;
  features: { title: string; desc: string }[];
  stats: { value: string; label: string }[];
  useCases: string[];
};

export const productGroups: { title: string; slugs: string[] }[] = [
  { title: "Payments & commerce", slugs: ["payment-orchestration", "soundbox", "pos", "cross-border-payments"] },
  { title: "Verification & trust", slugs: ["verification-suite", "video-kyc", "secure-codes"] },
  { title: "Banking & operations", slugs: ["connected-banking", "escrow"] },
  { title: "Business workflows", slugs: ["digital-contracts"] },
];

export const products: Product[] = [
  {
    slug: "payment-orchestration", endpoint: "POST /v1/payments", faqs: [{ q: "Which payment methods are available?", a: "Availability depends on the merchant market and configured gateway adapters. UPI is a regional option; cards, bank payments, wallets and APMs require compatible providers." }, { q: "How should routing choose a provider?", a: "A production router needs explicit merchant, market, method, cost, health and risk policies. No routing service is implemented in this frontend." }], image: "https://images.pexels.com/photos/6995252/pexels-photo-6995252.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Payment Orchestration", short: "Coordinate payment flows across configured providers.",
    tagline: "A provider-neutral orchestration model for cards, bank payments, wallets, UPI and regional APMs. Actual market coverage depends on implemented provider connections.",
    icon: CreditCard, category: "Payments & commerce",
    features: [
      { title: "Market-aware routing", desc: "A production routing policy should consider merchant market, enabled methods and connected provider capabilities." },
      { title: "Safe retry and fallback", desc: "Retry only when provider state and idempotency guarantees make it safe; never replay an uncertain payment blindly." },
      { title: "Normalized payment intent", desc: "Keep amount, ISO 4217 currency, country, method and payin or payout intent explicit." },
      { title: "Provider lifecycle mapping", desc: "Normalize provider-specific statuses and preserve their original references for reconciliation." },
    ],
    stats: [{ value: "Provider-dependent", label: "Method coverage" }, { value: "ISO 4217", label: "Currency context" }, { value: "Configured", label: "Routing policies" }],
    useCases: ["E-commerce checkout", "Subscription billing", "Marketplace collections", "Bill payments"],
  },
  {
    slug: "soundbox", endpoint: "POST /v1/devices/soundbox/activate", faqs: [{ q: "Is Soundbox available?", a: "No device, merchant application or payment notification service is implemented in this repository." }, { q: "Which regions and languages would it support?", a: "Hardware, languages, network connectivity and payment confirmation providers must be selected for each market." }], image: "https://images.pexels.com/photos/6205512/pexels-photo-6205512.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Soundbox", short: "Regional payment-alert device concept.",
    tagline: "An India-specific device concept for announcing verified payment events. Hardware, connectivity and provider integrations are not included.",
    icon: Speaker, category: "Payments & commerce",
    features: [
      { title: "Verified payment alerts", desc: "Only announce events confirmed by an authenticated provider callback." },
      { title: "Regional language support", desc: "Select supported languages and voice assets for the target market." },
      { title: "Device connectivity", desc: "Choose and test network and offline behavior for the selected hardware." },
      { title: "Device operations", desc: "Provisioning, firmware updates and health monitoring require device services." },
    ],
    stats: [{ value: "India-specific", label: "Regional scope" }, { value: "Hardware-dependent", label: "Connectivity" }, { value: "Backend required", label: "Payment alerts" }],
    useCases: ["Kirana stores", "Street vendors", "Pharmacies", "Petrol pumps"],
  },
  {
    slug: "pos", endpoint: "POST /v1/pos/terminals", faqs: [{ q: "Which payment methods are accepted?", a: "Acceptance depends on the terminal, acquirer, market and configured provider. No terminal or payment integration is included here." }, { q: "Can I run a billing app?", a: "Device and third-party application support must be confirmed with the selected terminal provider." }], image: "https://images.pexels.com/photos/4968635/pexels-photo-4968635.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "PoS", short: "In-person acceptance concept, subject to terminal and acquirer support.",
    tagline: "A model for coordinating in-person card and regional payment acceptance through compatible terminal and acquiring providers.",
    icon: Smartphone, category: "Payments & commerce",
    features: [
      { title: "Terminal capabilities", desc: "Chip, contactless, magnetic-stripe or QR support depends on certified hardware and acquirer." },
      { title: "Regional methods", desc: "Enable UPI or other local methods only through an eligible provider in that market." },
      { title: "Settlement terms", desc: "Timing, currencies and fees are defined by the acquirer and merchant agreement." },
      { title: "Security requirements", desc: "Validate terminal certification, card-data scope and encryption with the provider." },
    ],
    stats: [{ value: "Acquirer-defined", label: "Settlement" }, { value: "Hardware-dependent", label: "Certification" }, { value: "Market-specific", label: "Acceptance modes" }],
    useCases: ["Retail chains", "Restaurants", "Hospitals", "Field collections"],
  },
  {
    slug: "cross-border-payments", endpoint: "POST /v1/international/payments", faqs: [{ q: "Which currencies can I accept?", a: "Currencies, corridors, FX quotes and settlement currencies are determined by each connected provider and merchant agreement." }, { q: "Are cross-border payments currently connected?", a: "No payment or FX provider is integrated in this repository; international processing requires provider and regulatory implementation." }], image: "https://images.pexels.com/photos/7412102/pexels-photo-7412102.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Cross-Border Payments", short: "Coordinate international payment flows across configured providers.",
    tagline: "A market-aware model for international payment routing. Supported currencies, conversion, corridors and settlement must be confirmed for each provider.",
    icon: Globe2, category: "Payments & commerce",
    features: [
      { title: "Currency separation", desc: "Track transaction, presentment and settlement currencies independently using ISO 4217 codes." },
      { title: "Regional methods", desc: "Expose local payment methods only where an enabled provider supports the market." },
      { title: "Provider-supplied FX", desc: "Use quoted rates and conversion records from the selected provider; no FX service is implemented here." },
      { title: "Jurisdiction controls", desc: "Confirm licensing, reporting, data and settlement obligations for each corridor before launch." },
    ],
    stats: [{ value: "Provider-defined", label: "Currencies and corridors" }, { value: "Market-specific", label: "Payment methods" }, { value: "Contract-defined", label: "Settlement timing" }],
    useCases: ["SaaS exports", "D2C brands going global", "Education fees", "Travel"],
  },
  {
    slug: "verification-suite", endpoint: "POST /v1/verify/identity", faqs: [{ q: "Which identity and business checks are available?", a: "Coverage depends on jurisdiction, approved data sources and configured verification providers; none are connected here." }, { q: "Is verification data stored?", a: "No verification data store is implemented. Retention and residency requirements must be designed for each market." }], image: "https://images.pexels.com/photos/45113/pexels-photo-45113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Verification Suite", short: "Market-specific identity and business verification concept.",
    tagline: "A model for identity, business and account checks through providers approved for the relevant jurisdiction.",
    icon: ShieldCheck, category: "Verification & trust",
    features: [
      { title: "Identity checks", desc: "Supported document types and trusted sources vary by country and provider." },
      { title: "Business KYB", desc: "Market-specific registry and business checks through configured verification providers." },
      { title: "Account verification", desc: "Use locally available banking data sources with required consent and controls." },
      { title: "Audit records", desc: "Persist purpose, provider reference, decision and retention data in a secure backend." },
    ],
    stats: [{ value: "Provider-dependent", label: "Verification sources" }, { value: "Market-specific", label: "Document coverage" }, { value: "Backend required", label: "Audit records" }],
    useCases: ["Lending onboarding", "Merchant onboarding", "Gig worker KYC", "Insurance"],
  },
  {
    slug: "video-kyc", endpoint: "POST /v1/verification/video-sessions", faqs: [{ q: "Is a video verification workflow compliant?", a: "This repository implements no such workflow. Requirements vary by jurisdiction and must be confirmed with local counsel and the selected provider." }, { q: "Which devices and documents are supported?", a: "Device, document and browser support depends on the verification provider and market." }], image: "https://images.pexels.com/photos/8090132/pexels-photo-8090132.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Video Verification", short: "Video identity verification concept, subject to local rules and providers.",
    tagline: "A provider-dependent video identity workflow concept; no video, liveness or verification service is implemented here.",
    icon: ScanFace, category: "Verification & trust",
    features: [
      { title: "Liveness checks", desc: "Use liveness capabilities only when supplied and validated by the selected provider." },
      { title: "Document comparison", desc: "Any identity match requires a validated provider and market-approved data source." },
      { title: "Document OCR", desc: "Document formats and extraction coverage depend on the configured provider and market." },
      { title: "Review workflow", desc: "Agent queues, recording, location data and retention require lawful backend implementation." },
    ],
    stats: [{ value: "Provider-dependent", label: "Verification flow" }, { value: "Market-specific", label: "Identity rules" }, { value: "Backend required", label: "Review records" }],
    useCases: ["Bank account opening", "NBFC loans", "Wallet full-KYC", "Broking"],
  },
  {
    slug: "secure-codes", endpoint: "POST /v1/codes", faqs: [{ q: "Can codes be single-use?", a: "Yes. Codes can be single-use, time-bound or limited to a set number of redemptions." }, { q: "How do customers verify a code?", a: "By scanning it with any phone camera or entering it on your branded page." }], image: "https://images.pexels.com/photos/278430/pexels-photo-278430.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Secure Codes", short: "Secure codes and tokens for authenticated transactions.",
    tagline: "A design for secure, dynamic codes and tokens, requiring a backend generator, protected storage and validation service.",
    icon: QrCode, category: "Verification & trust",
    features: [
      { title: "Dynamic codes", desc: "Generate single-use or time-bound codes in a backend with defined expiry and replay controls." },
      { title: "Tokenisation", desc: "Sensitive-value tokenization requires a secure token service and key-management controls." },
      { title: "Product authentication", desc: "Validate codes against a protected backend record." },
      { title: "Redemption records", desc: "Store and monitor redemption events with appropriate privacy and access controls." },
    ],
    stats: [{ value: "Configurable", label: "Code lifecycle" }, { value: "Provider-dependent", label: "Verification" }, { value: "Backend required", label: "Secure token storage" }],
    useCases: ["Voucher redemption", "Product authenticity", "Event ticketing", "Secure payouts"],
  },
  {
    slug: "connected-banking", endpoint: "GET /v1/banking/accounts", faqs: [{ q: "Which banks are supported?", a: "Bank coverage and account services depend on regional banking APIs and configured providers; no connections are included here." }, { q: "Can payouts need more than one approver?", a: "Approval workflows require a backend identity, policy and audit service, none of which is part of this frontend." }], image: "https://images.pexels.com/photos/7109243/pexels-photo-7109243.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Connected Banking", short: "A provider-dependent model for banking and treasury operations.",
    tagline: "Coordinate account and payout workflows across connected banking providers, subject to each market's APIs and settlement rules.",
    icon: Landmark, category: "Banking & operations",
    features: [
      { title: "Multi-provider view", desc: "Normalize balances and statements returned by connected providers." },
      { title: "Local bank payouts", desc: "Available payment rails, account formats and cutoffs vary by country and provider." },
      { title: "Reconciliation", desc: "Match provider settlement records to transaction references in a backend ledger." },
      { title: "Approval workflows", desc: "Apply role-based approvals and auditable limits in a secure backend service." },
    ],
    stats: [{ value: "Provider-defined", label: "Bank coverage" }, { value: "Market-specific", label: "Local payout rails" }, { value: "Backend required", label: "Approvals and ledger" }],
    useCases: ["Vendor payouts", "Payroll", "Treasury management", "Refunds"],
  },
  {
    slug: "escrow", endpoint: "POST /v1/escrow/accounts", faqs: [{ q: "Are escrow funds held by TranzactraAI?", a: "No escrow arrangement or custody service is implemented here. Any deployment needs an eligible regulated provider and legal structure." }, { q: "How would releases be triggered?", a: "Release rules, authorizations and dispute handling require provider contracts and a secure auditable backend." }], image: "https://images.pexels.com/photos/7734651/pexels-photo-7734651.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Escrow", short: "Jurisdiction- and provider-dependent escrow workflow concept.",
    tagline: "A model for coordinating conditional fund-release workflows only where permitted and supported by a regulated provider.",
    icon: Lock, category: "Banking & operations",
    features: [
      { title: "Conditional release", desc: "Release conditions need provider support, authorization and jurisdictional approval." },
      { title: "Dispute workflow", desc: "Define holds, decisions and appeals with the regulated provider and local counsel." },
      { title: "Custody arrangement", desc: "Fund custody and safeguarding must be provided by an eligible regulated institution." },
      { title: "Audit records", desc: "Record decisions and provider references in an auditable backend ledger." },
    ],
    stats: [{ value: "Provider-defined", label: "Holding arrangement" }, { value: "Contract-defined", label: "Release timing" }, { value: "Backend required", label: "Escrow ledger" }],
    useCases: ["Marketplaces", "Real estate", "Freelance platforms", "M&A transactions"],
  },
  {
    slug: "digital-contracts", endpoint: "POST /v1/contracts", faqs: [{ q: "Are electronic signatures valid everywhere?", a: "Signature validity, identity checks and stamping depend on the governing jurisdiction and an approved provider." }, { q: "Can a signed contract trigger payment?", a: "That workflow requires contract, mandate and payment services connected in a backend; they are not implemented here." }], image: "https://images.pexels.com/photos/261621/pexels-photo-261621.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", name: "Digital Contracts", short: "A market-specific model for contracts and payment triggers.",
    tagline: "Coordinate electronic signing, local formalities and payment events through providers approved for the relevant jurisdiction.",
    icon: FileSignature, category: "Business workflows",
    features: [
      { title: "Electronic signatures", desc: "Connect a signature provider that meets the selected jurisdiction's legal requirements." },
      { title: "Local formalities", desc: "Stamping, identity and retention obligations vary by country and contract type." },
      { title: "Templates", desc: "A backend document service would need versioned templates and dynamic fields." },
      { title: "Payment triggers", desc: "Connect signing events to payment services only after authorization, idempotency and jurisdiction rules are implemented." },
    ],
    stats: [{ value: "Jurisdiction-specific", label: "Signature rules" }, { value: "Provider-dependent", label: "Identity checks" }, { value: "Backend required", label: "Payment triggers" }],
    useCases: ["Loan agreements", "Vendor contracts", "Rental agreements", "Employee onboarding"],
  },
];

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug);

export type CategoryTone = "teal" | "pink" | "emerald" | "amber";
export const categoryTone = (c: string): CategoryTone =>
  ({ "Payments & commerce": "teal", "Verification & trust": "pink", "Banking & operations": "emerald", "Business workflows": "amber" } as Record<string, CategoryTone>)[c] ?? "teal";

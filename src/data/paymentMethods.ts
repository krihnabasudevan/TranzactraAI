export const paymentMethods = [
  {
    name: "Credit and debit cards",
    category: "Cards",
    coverage: "International",
    detail: "Card network, acquiring, presentment and settlement support depends on the configured provider.",
  },
  {
    name: "Bank transfers and online banking",
    category: "Bank payments",
    coverage: "Market-specific",
    detail: "Available bank rails, settlement windows and required account details vary by country and provider.",
  },
  {
    name: "Digital wallets",
    category: "Wallets",
    coverage: "Market-specific",
    detail: "Wallet availability and checkout flows depend on the merchant market and connected provider.",
  },
  {
    name: "UPI",
    category: "Bank payments",
    coverage: "India-specific",
    detail: "Retained as a regional method; a compatible provider connection is required.",
  },
  {
    name: "Regional alternative payment methods",
    category: "APMs",
    coverage: "Market-specific",
    detail: "Local methods can be exposed where a gateway or regional payment connector supports them.",
  },
  {
    name: "Cross-border payments",
    category: "International",
    coverage: "Provider-dependent",
    detail: "Supported presentment currencies, FX, settlement currencies and corridors must be confirmed per provider.",
  },
  {
    name: "Cryptocurrency and stablecoins",
    category: "Digital assets",
    coverage: "Third-party integration required",
    detail: "No native crypto connector is implemented here; any use requires a compliant, licensed provider and jurisdiction review.",
  },
] as const;

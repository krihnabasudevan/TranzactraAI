import { siVisa, siGooglepay, siApplepay } from "simple-icons";

const brand = (
  path: string,
  x: number,
  y: number,
  size: number,
  fill: string,
) =>
  `<g transform="translate(${x} ${y}) scale(${size / 24})"><path d="${path}" fill="${fill}"/></g>`;

const tile = (path: string, x: number, bg: string, fg = "#fff") =>
  `<rect x="${x}" y="38" width="44" height="44" rx="12" fill="${bg}"/>${brand(path, x + 10, 48, 24, fg)}`;

const logos: Record<string, string> = {
  "Bank transfers": `<path d="M74 66h72M82 61l36-24 36 24M84 67v29M101 67v29M118 67v29M136 67v29M76 98h84" fill="none" stroke="#1F5F92" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,

  UPI: `<g transform="translate(82 26)">
    <path d="M18 2l22 34-22 34z" fill="#097939"/>
    <path d="M2 2l22 34L2 70z" fill="#ED752E"/></g>`,

  Cards: `<rect x="40" y="38" width="66" height="44" rx="8" fill="#fff" stroke="#e8e8e8" stroke-width="2"/>${brand(siVisa.path, 51, 38, 44, "#1A1F71")}
    <rect x="114" y="38" width="66" height="44" rx="8" fill="#fff" stroke="#e8e8e8" stroke-width="2"/>
    <circle cx="139" cy="60" r="13" fill="#EB001B"/><circle cx="155" cy="60" r="13" fill="#F79E1B"/>
    <path d="M147 49.8a13 13 0 0 1 0 20.4a13 13 0 0 1 0-20.4z" fill="#FF5F00"/>`,

  Wallets: `${tile(siGooglepay.path, 58, "#fff", "#4285F4")}<rect x="118" y="38" width="44" height="44" rx="12" fill="#111"/>${brand(siApplepay.path, 128, 48, 24, "#fff")}`,

  APMs: `<circle cx="78" cy="60" r="19" fill="#E3E9F2"/><circle cx="110" cy="60" r="19" fill="#3B82F6"/><circle cx="142" cy="60" r="19" fill="#D9E7F5"/><path d="M78 52v16M70 60h16M110 51l10 9-10 9-10-9zM142 52h12v16h-12z" fill="none" stroke="#1F5F92" stroke-width="3" stroke-linejoin="round"/>`,

  "Cross-border": `<circle cx="110" cy="60" r="34" fill="none" stroke="#1F5F92" stroke-width="5"/><path d="M76 60h68M110 26c12 11 18 22 18 34s-6 23-18 34c-12-11-18-22-18-34s6-23 18-34zM84 43h52M84 77h52" fill="none" stroke="#1F5F92" stroke-width="3"/>`,

  "Digital assets": `<circle cx="110" cy="60" r="34" fill="#E8EEF5"/><path d="M110 38v44M124 47c-4-7-25-8-27 3-3 14 29 5 28 20-1 13-22 15-30 5" fill="none" stroke="#3B4F6B" stroke-width="5" stroke-linecap="round"/>`,
};

export const paymentRails = [
  { name: "Cards", descriptor: "Credit and debit" },
  { name: "Bank transfers", descriptor: "Online banking" },
  { name: "Wallets", descriptor: "Digital wallets" },
  { name: "UPI", descriptor: "India-specific" },
  { name: "APMs", descriptor: "Regional methods" },
  { name: "Cross-border", descriptor: "Provider-dependent" },
  { name: "Digital assets", descriptor: "Third-party only" },
];

export const paymentRailItems = paymentRails.map((rail) => {
  const artwork = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220"><rect x="2" y="2" width="216" height="216" rx="24" fill="#fff" stroke="#e5e5e5" stroke-width="2"/><g transform="translate(0 20)">${logos[rail.name]}<text x="110" y="128" fill="#111111" font-family="Arial,sans-serif" font-size="27" font-weight="700" text-anchor="middle">${rail.name}</text><text x="110" y="152" fill="#777" font-family="Arial,sans-serif" font-size="10" font-weight="600" letter-spacing="1.2" text-anchor="middle">${rail.descriptor.toUpperCase()}</text></g></svg>`;
  return {
    src: `data:image/svg+xml,${encodeURIComponent(artwork)}`,
    alt: `${rail.name} - ${rail.descriptor}`,
    label: rail.name,
  };
});

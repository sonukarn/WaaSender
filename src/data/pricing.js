// src/data/pricing.js
export const PRICING_TIERS = [
  {
    id: "basic",
    name: "Basic",
    priceMonthly: 9,
    priceYearly: 90,
    bullets: [
      "WhatsApp Web Accounts",
      "1,000 messages / month",
      "Basic Support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    priceMonthly: 29,
    priceYearly: 290,
    bullets: [
      "Unlimited messages",
      "Chatbot included",
      "API Access",
      "Priority Support",
    ],
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceMonthly: 99,
    priceYearly: 990,
    bullets: [
      "Dedicated Account Manager",
      "SLA-backed uptime",
      "Custom onboarding & training",
    ],
  },
];

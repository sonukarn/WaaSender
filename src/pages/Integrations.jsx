// // src/pages/Integrations.jsx
// import React from "react";
// import IntegrationCard from "../components/IntegrationCard";
// import { INTEGRATIONS } from "../data/integrations";

// export default function Integrations() {
//   return (
//     <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
//       <h1 className="text-3xl font-bold mb-8">Integrations</h1>
//       <p className="text-gray-600 mb-12 max-w-2xl">
//         Connect Waasender with your favorite tools to supercharge productivity.
//       </p>
//       <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {INTEGRATIONS.map((i) => (
//           <IntegrationCard key={i.id} name={i.name} />
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import PlanCard from "../components/PlanCard";

const integrations = [
  {
    id: "whmcs",
    title: "WHMCS Integration",
    monthly: 29,
    features: ["Bulk Campaigns", "Webhooks", "API Access", "Message History"],
  },
  {
    id: "wordpress",
    title: "WordPress Plugin",
    monthly: 25,
    features: ["One-click install", "Shortcodes", "Auto Reply"],
  },
  {
    id: "crm",
    title: "CRM Chrome Plugin",
    monthly: 0,
    features: ["Free plugin", "Contact sync", "Quick reply templates"],
  },
];

export default function Integrations() {
  const [months, setMonths] = useState(3);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">
            Integrations — choose your billing period
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            3 / 6 / 12 month plans with increasing discounts for longer
            commitments
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 mb-8">
          {[3, 6, 12].map((m) => (
            <button
              key={m}
              onClick={() => setMonths(m)}
              className={`py-2 px-4 rounded ${
                months === m
                  ? "bg-black text-white"
                  : "bg-white text-gray-800 border"
              }`}
            >
              {m} months
            </button>
          ))}
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
          {integrations.map((it, idx) => (
            <PlanCard
              key={it.id}
              title={it.title}
              monthly={it.monthly}
              months={months}
              features={it.features}
              recommended={idx === 1}
              onSubscribe={(ms) =>
                alert(
                  `Subscribe ${it.title} for ${ms} months — implement checkout flow here`
                )
              }
            />
          ))}
        </div>
      </div>
    </main>
  );
}
